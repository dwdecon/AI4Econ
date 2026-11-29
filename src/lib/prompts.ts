import { cache } from "react";
import { unstable_cache } from "next/cache";
import { serverDb } from "@/lib/rdb-server";
import { queryAllPages } from "@/lib/rdb-pagination";
import { extractRowId, normalizeTags } from "@/lib/rdb-utils";
import {
  expandSearchSynonyms,
  mapToResearchStage,
  matchesStageFilter,
  RESEARCH_STAGE_KEYS,
  resolveStageFilter,
  type ResearchStageKey,
} from "@/lib/research-stages";

export interface Prompt {
  id: string;
  title: string;
  description: string | null;
  category: string;
  subcategory?: string | null;
  stage?: ResearchStageKey;
  tags: string[];
  content: string;
  likeCount: number;
  viewCount?: number;
  downloadCount: number;
  authorId: string;
  author?: { id: string | null; name: string; avatar: string | null; hasProfile: boolean };
  createdAt: string;
  updatedAt?: string;
}

export interface PromptDetail extends Prompt {
  viewCount: number;
  updatedAt: string;
  stage: ResearchStageKey;
  author: { id: string | null; name: string; avatar: string | null; hasProfile: boolean };
}

export interface PromptComment {
  id: string;
  content: string;
  created_at: string;
  is_agent_comment: boolean;
  user_id: string;
  author: { id: string; name: string; avatar: string | null };
  replies?: PromptComment[];
}

export interface PromptFacets {
  totalPublished: number;
  featuredCount: number;
  stageCounts: Record<ResearchStageKey, number>;
  topTags: Array<{ tag: string; count: number }>;
}

const PAGE_SIZE = 24;

function cleanPromptText(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.replace(/中转英/g, "中译英");
}

function emptyPromptFacets(): PromptFacets {
  return {
    totalPublished: 0,
    featuredCount: 0,
    stageCounts: Object.fromEntries(RESEARCH_STAGE_KEYS.map((k) => [k, 0])) as Record<
      ResearchStageKey,
      number
    >,
    topTags: [],
  };
}

async function fetchAuthorMapSafe(authorIds: string[]) {
  const unique = Array.from(new Set(authorIds.filter((id) => Boolean(id) && id !== "null")));
  const map: Record<string, { id: string; name: string; avatar: string | null }> = {};
  if (unique.length === 0) return map;

  for (let i = 0; i < unique.length; i += 100) {
    const batch = unique.slice(i, i + 100);
    const { data: profiles } = await serverDb
      .from("user_profile")
      .select("cloudbase_uid, name, avatar")
      .in("cloudbase_uid", batch);
    for (const p of (profiles as any[]) || []) {
      map[p.cloudbase_uid] = {
        id: p.cloudbase_uid,
        name: p.name,
        avatar: p.avatar,
      };
    }
  }
  return map;
}

async function _loadAllPublishedPromptsUncached(): Promise<Prompt[]> {
  const rows = await queryAllPages<any>(
    () =>
      serverDb
        .from("prompt")
        .select("*")
        .eq("status", "PUBLISHED")
        .order("created_at", { ascending: false })
        .order("_id", { ascending: true }),
    { maxRows: 2000 },
  );

  const authorIds = rows.map((r) => String(r.author_id || "")).filter(Boolean);
  const authorMap = await fetchAuthorMapSafe(authorIds);

  return rows
    .map((row) => {
      const id = extractRowId(row);
      if (!id) return null;
      const profile = row.author_id ? authorMap[row.author_id] : undefined;
      const category = String(row.category || "科研");
      const subcategory = row.subcategory ?? null;
      const stage = mapToResearchStage(category, subcategory);

      return {
        id,
        title: cleanPromptText(row.title),
        description: row.description ? cleanPromptText(row.description) : null,
        category,
        subcategory,
        stage,
        tags: normalizeTags(row.tags).map((t) => cleanPromptText(t)),
        content: cleanPromptText(row.content),
        likeCount: row.like_count ?? 0,
        viewCount: row.view_count ?? 0,
        downloadCount: row.download_count ?? 0,
        authorId: row.author_id,
        author: profile
          ? { ...profile, hasProfile: true }
          : {
              id: null,
              name: row.author_name || "EconAgora 编辑部",
              avatar: null,
              hasProfile: false,
            },
        createdAt: row.created_at,
        updatedAt: row.updated_at || row.created_at,
      };
    })
    .filter(Boolean) as Prompt[];
}

const _loadAllPublishedPromptsCached = unstable_cache(
  _loadAllPublishedPromptsUncached,
  ["all-published-prompts-v2"],
  { revalidate: 60 },
);

export const loadAllPublishedPrompts = cache(async (): Promise<Prompt[]> => {
  try {
    return await _loadAllPublishedPromptsCached();
  } catch {
    return await _loadAllPublishedPromptsUncached();
  }
});

function matchesPromptSearch(p: Prompt, query: string): boolean {
  const terms = expandSearchSynonyms(query);
  if (terms.length === 0) return true;
  const hay = [p.title, p.description ?? "", p.category, p.tags.join(" "), p.content]
    .join("\n")
    .toLowerCase();
  return terms.some((t) => hay.includes(t.toLowerCase()));
}

export async function fetchPromptsLibrary(params: {
  page?: number;
  category?: string;
  subcategory?: string;
  tag?: string;
  search?: string;
  sort?: string;
  featured?: boolean;
}): Promise<{
  prompts: Prompt[];
  total: number;
  totalPages: number;
  facets: PromptFacets;
  loadError: string | null;
}> {
  const page = Math.max(1, params.page ?? 1);
  const stageFilter = resolveStageFilter(params.category ?? "");
  const subcategoryFilter = (params.subcategory ?? "").trim();
  const tagFilter = (params.tag ?? "").trim().toLowerCase();
  const searchFilter = (params.search ?? "").trim();
  const featuredOnly = Boolean(params.featured);
  const sortMode =
    params.sort === "newest" || params.sort === "popular" ? params.sort : "featured";

  try {
    const allPrompts = await loadAllPublishedPrompts();
    const facets = emptyPromptFacets();
    const tagCounts: Record<string, number> = {};

    for (const p of allPrompts) {
      const stage = p.stage ?? mapToResearchStage(p.category, p.subcategory);
      facets.stageCounts[stage] = (facets.stageCounts[stage] ?? 0) + 1;
      if ((p.likeCount ?? 0) > 0 || (p.downloadCount ?? 0) > 0) {
        facets.featuredCount += 1;
      }
      for (const t of p.tags) {
        if (t) tagCounts[t] = (tagCounts[t] ?? 0) + 1;
      }
    }
    facets.totalPublished = allPrompts.length;
    facets.topTags = Object.entries(tagCounts)
      .map(([tag, count]) => ({ tag, count }))
      .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag))
      .slice(0, 24);

    const filtered = allPrompts.filter((p) => {
      if (stageFilter && !matchesStageFilter(p.category, p.subcategory, stageFilter)) {
        return false;
      }
      if (featuredOnly && (p.likeCount ?? 0) === 0 && (p.downloadCount ?? 0) === 0) {
        return false;
      }
      if (subcategoryFilter && p.subcategory !== subcategoryFilter) {
        return false;
      }
      if (tagFilter && !p.tags.some((t) => t.toLowerCase() === tagFilter)) {
        return false;
      }
      if (searchFilter && !matchesPromptSearch(p, searchFilter)) {
        return false;
      }
      return true;
    });

    const sorted = [...filtered];
    if (sortMode === "newest") {
      sorted.sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
    } else if (sortMode === "popular") {
      sorted.sort(
        (a, b) =>
          (b.likeCount ?? 0) - (a.likeCount ?? 0) ||
          (b.viewCount ?? 0) - (a.viewCount ?? 0),
      );
    } else {
      sorted.sort(
        (a, b) =>
          (b.likeCount ?? 0) - (a.likeCount ?? 0) ||
          (b.downloadCount ?? 0) - (a.downloadCount ?? 0) ||
          String(b.createdAt).localeCompare(String(a.createdAt)),
      );
    }

    const total = sorted.length;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    const safePage = Math.min(page, totalPages);
    const prompts = sorted.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

    return { prompts, total, totalPages, facets, loadError: null };
  } catch (error) {
    console.error("Failed to fetch prompts library:", error);
    return {
      prompts: [],
      total: 0,
      totalPages: 1,
      facets: emptyPromptFacets(),
      loadError: error instanceof Error ? error.message : "CloudBase request failed.",
    };
  }
}

export async function fetchPromptById(id: string): Promise<PromptDetail | null> {
  try {
    const { data, error } = await serverDb
      .from("prompt")
      .select("*")
      .eq("_id", id)
      .eq("status", "PUBLISHED")
      .single();

    if (error || !data) return null;

    const row = data as any;
    const authorMap = row.author_id ? await fetchAuthorMapSafe([String(row.author_id)]) : {};
    const profile = row.author_id ? authorMap[row.author_id] : undefined;
    const category = String(row.category || "科研");
    const subcategory = row.subcategory ?? null;

    return {
      id: extractRowId(row) ?? id,
      title: cleanPromptText(row.title),
      description: row.description ? cleanPromptText(row.description) : null,
      content: cleanPromptText(row.content),
      category,
      subcategory,
      stage: mapToResearchStage(category, subcategory),
      tags: normalizeTags(row.tags).map((t) => cleanPromptText(t)),
      likeCount: row.like_count ?? 0,
      viewCount: row.view_count ?? 0,
      downloadCount: row.download_count ?? 0,
      authorId: row.author_id,
      createdAt: row.created_at,
      updatedAt: row.updated_at || row.created_at,
      author: profile
        ? { ...profile, hasProfile: true }
        : {
            id: null,
            name: row.author_name || "EconAgora 编辑部",
            avatar: null,
            hasProfile: false,
          },
    };
  } catch (error) {
    console.error("Failed to fetch prompt by id:", error);
    return null;
  }
}

export async function fetchPromptComments(promptId: string): Promise<PromptComment[]> {
  try {
    const commentRows = await queryAllPages<any>(() =>
      serverDb
        .from("comment")
        .select("*")
        .eq("target_type", "PROMPT")
        .eq("target_id", promptId)
        .order("created_at", { ascending: true })
        .order("_id", { ascending: true }),
    );

    const commenterIds = Array.from(
      new Set(
        commentRows
          .map((c) => String(c.author_id || c.user_id || ""))
          .filter((id) => Boolean(id) && id !== "null"),
      ),
    );
    const commenterMap = await fetchAuthorMapSafe(commenterIds);

    const topLevel: PromptComment[] = [];
    const byId: Record<string, PromptComment> = {};
    for (const row of commentRows) {
      const cid = extractRowId(row);
      if (!cid) continue;
      const uid = String(row.author_id || row.user_id || "");
      const item: PromptComment = {
        id: cid,
        content: row.content,
        created_at: row.created_at,
        is_agent_comment: Boolean(row.is_agent_comment),
        user_id: uid,
        author: commenterMap[uid] ?? {
          id: uid || "guest",
          name: "研究者",
          avatar: null,
        },
        replies: [],
      };
      byId[cid] = item;
      if (!row.parent_id) {
        topLevel.push(item);
      } else if (byId[row.parent_id]) {
        byId[row.parent_id].replies!.push(item);
      }
    }
    return topLevel;
  } catch (error) {
    console.error("Failed to fetch prompt comments:", error);
    return [];
  }
}

export async function fetchRelatedPrompts(
  id: string,
  stage: ResearchStageKey,
): Promise<Prompt[]> {
  try {
    const all = await loadAllPublishedPrompts();
    const sameStage = all.filter(
      (p) => p.id !== id && (p.stage ?? mapToResearchStage(p.category, p.subcategory)) === stage,
    );
    if (sameStage.length >= 3) return sameStage.slice(0, 3);
    const others = all.filter((p) => p.id !== id && !sameStage.includes(p));
    return [...sameStage, ...others].slice(0, 3);
  } catch {
    return [];
  }
}

async function _fetchFeaturedPrompts(): Promise<Prompt[]> {
  try {
    const { data, error } = await serverDb
      .from("prompt")
      .select("*")
      .eq("status", "PUBLISHED")
      .order("like_count", { ascending: false })
      .range(0, 5);

    if (error || !data) return [];

    const rows = data as any[];
    return rows
      .map((row) => {
        const id = extractRowId(row);
        if (!id) return null;
        return {
          id,
          title: cleanPromptText(row.title),
          description: row.description ? cleanPromptText(row.description) : null,
          category: row.category,
          tags: normalizeTags(row.tags).map((t) => cleanPromptText(t)),
          content: cleanPromptText(row.content),
          likeCount: row.like_count ?? 0,
          downloadCount: row.download_count ?? 0,
          authorId: row.author_id,
          createdAt: row.created_at,
        };
      })
      .filter(Boolean) as Prompt[];
  } catch (error) {
    console.error("Failed to fetch featured prompts:", error);
    return [];
  }
}

export const fetchFeaturedPrompts = cache(
  unstable_cache(_fetchFeaturedPrompts, ["featured-prompts-v2"], {
    revalidate: 60,
  }),
);
