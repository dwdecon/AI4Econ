import { cache } from "react";
import { unstable_cache } from "next/cache";
import { serverDb } from "@/lib/rdb-server";
import { applyFullTextSearch } from "@/lib/fullTextSearch";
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

export interface Tool {
  id: string;
  title: string;
  description: string | null;
  category: string;
  subcategory: string | null;
  stage?: ResearchStageKey;
  tags: string[];
  officialUrl: string | null;
  docsUrl: string | null;
  quickStart: string | null;
  integrationGuide: string | null;
  readmeContent: string | null;
  likeCount: number;
  viewCount: number;
  author: {
    id: string;
    name: string;
    avatar: string | null;
    hasProfile?: boolean;
  };
  createdAt: string;
}

export interface ToolFacets {
  totalPublished: number;
  stageCounts: Record<ResearchStageKey, number>;
  topTags: Array<{ tag: string; count: number }>;
}

const PAGE_SIZE = 24;
const GENERIC_PLACEHOLDER_DESC = "研究工具，提升你的工作效率。";

function cleanToolDescription(
  desc: string | null | undefined,
  title: string,
  subcategory: string | null,
  tags: string[],
): string {
  const trimmed = (desc || "").trim();
  if (trimmed && trimmed !== GENERIC_PLACEHOLDER_DESC) {
    return trimmed;
  }
  const tagHint = tags.slice(0, 3).join(" · ");
  if (subcategory && tagHint) {
    return `${subcategory}方向开源工具（${tagHint}）`;
  }
  if (tagHint) {
    return `${title} — ${tagHint} 科研开源工具`;
  }
  return `${title} 开源研究工具与集成扩展`;
}
const TOOL_RDB_WARMUP_TTL_MS = 60_000;
let toolRdbWarmupAt = 0;

const TOOL_FULL_TEXT_COLUMNS = [
  "title",
  "description",
  "category",
  "tags",
  "quick_start",
  "integration_guide",
  "official_url",
  "docs_url",
];

function getRdbErrorMessage(error: { message: string; raw?: unknown } | null) {
  if (!error) return null;

  const requestId =
    typeof error.raw === "object" && error.raw !== null
      ? ((error.raw as any).request_id ?? (error.raw as any).requestId ?? "")
      : "";

  return requestId
    ? `${error.message} (request: ${requestId})`
    : error.message;
}

function getToolLoadError(error: { message: string; raw?: unknown } | null) {
  if (!error) return null;

  const code =
    typeof error.raw === "object" && error.raw !== null
      ? String((error.raw as any).code ?? "")
      : "";

  if (code === "SYS_ERR" || error.message === "Internal system error.") {
    return "CloudBase relational database may be waking up or temporarily unavailable. Please retry in a few seconds.";
  }

  return getRdbErrorMessage(error);
}

async function warmupToolRdb() {
  const now = Date.now();
  if (now - toolRdbWarmupAt < TOOL_RDB_WARMUP_TTL_MS) {
    return;
  }

  const warmup = await serverDb
    .from("tool")
    .select("_id")
    .eq("status", "PUBLISHED")
    .limit(1)
    .execute();

  if (!warmup.error) {
    toolRdbWarmupAt = now;
  }
}

async function fetchAuthorMap(authorIds: string[]) {
  const authorMap: Record<string, { id: string; name: string; avatar: string | null }> = {};

  if (authorIds.length === 0) return authorMap;

  const { data: profiles } = await serverDb
    .from("user_profile")
    .select("cloudbase_uid, name, avatar")
    .in("cloudbase_uid", authorIds);

  for (const p of (profiles as any[]) || []) {
    authorMap[p.cloudbase_uid] = {
      id: p.cloudbase_uid,
      name: p.name,
      avatar: p.avatar,
    };
  }

  return authorMap;
}

export async function fetchTools(params: {
  page: number;
  category: string;
  subcategory: string;
  tag: string;
  search: string;
}): Promise<{ tools: Tool[]; totalPages: number; loadError: string | null }> {
  const { page, category, subcategory, tag, search } = params;

  try {
    await warmupToolRdb();

    let countQuery = serverDb
      .from("tool")
      .select("_id", { count: "exact" })
      .eq("status", "PUBLISHED");
    let dataQuery = serverDb.from("tool").select("*").eq("status", "PUBLISHED");

    if (category) {
      countQuery = countQuery.eq("category", category);
      dataQuery = dataQuery.eq("category", category);
    }
    if (subcategory) {
      countQuery = countQuery.eq("subcategory", subcategory);
      dataQuery = dataQuery.eq("subcategory", subcategory);
    }
    if (tag) {
      countQuery = countQuery.contains("tags", [tag]);
      dataQuery = dataQuery.contains("tags", [tag]);
    }
    if (search) {
      countQuery = applyFullTextSearch(countQuery, search, TOOL_FULL_TEXT_COLUMNS);
      dataQuery = applyFullTextSearch(dataQuery, search, TOOL_FULL_TEXT_COLUMNS);
    }

    const [countResponse, toolResponse] = await Promise.all([
      countQuery,
      dataQuery
        .order("created_at", { ascending: false })
        .range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1),
    ]);

    if (countResponse.error || toolResponse.error) {
      const loadError =
        getToolLoadError(toolResponse.error) ||
        getToolLoadError(countResponse.error) ||
        "CloudBase request failed.";

      console.error("Failed to fetch tools:", {
        countError: countResponse.error,
        toolError: toolResponse.error,
      });

      return { tools: [], totalPages: 1, loadError };
    }

    const total = countResponse.count ?? 0;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

    const toolRows = (toolResponse.data as any[]) || [];
    const authorIds = Array.from(
      new Set(toolRows.map((tool) => String(tool.author_id))),
    );
    const authorMap = await fetchAuthorMap(authorIds);

    const tools = toolRows
      .map((tool) => {
        const id = extractRowId(tool);
        if (!id) return null;

        return {
          id,
          title: tool.title,
          description: tool.description,
          category: tool.category,
          subcategory: tool.subcategory ?? null,
          tags: normalizeTags(tool.tags),
          officialUrl: tool.official_url,
          docsUrl: tool.docs_url,
          quickStart: tool.quick_start,
          integrationGuide: tool.integration_guide,
          likeCount: tool.like_count ?? 0,
          viewCount: tool.view_count ?? 0,
          author:
            authorMap[tool.author_id] ?? {
              id: tool.author_id,
              name: tool.author_name ?? "Unknown",
              avatar: null,
            },
          createdAt: tool.created_at,
        };
      })
      .filter(Boolean) as Tool[];

    return { tools, totalPages, loadError: null };
  } catch (error) {
    console.error("Failed to fetch tools:", error);
    return {
      tools: [],
      totalPages: 1,
      loadError: error instanceof Error ? error.message : "CloudBase request failed.",
    };
  }
}

async function _fetchFeaturedTools(): Promise<Tool[]> {
  try {
    await warmupToolRdb();

    const { data, error } = await serverDb
      .from("tool")
      .select("*")
      .eq("status", "PUBLISHED")
      .order("like_count", { ascending: false })
      .range(0, 4);

    if (error || !data) return [];

    const rows = data as any[];
    const authorIds = Array.from(new Set(rows.map((r) => String(r.author_id))));
    const authorMap = await fetchAuthorMap(authorIds);

    return rows
      .map((row) => {
        const id = extractRowId(row);
        if (!id) return null;
        return {
          id,
          title: row.title,
          description: row.description,
          category: row.category,
          tags: normalizeTags(row.tags),
          officialUrl: row.official_url,
          docsUrl: row.docs_url,
          quickStart: row.quick_start,
          integrationGuide: row.integration_guide,
          likeCount: row.like_count ?? 0,
          viewCount: row.view_count ?? 0,
          author:
            authorMap[row.author_id] ?? {
              id: row.author_id,
              name: row.author_name ?? "Unknown",
              avatar: null,
            },
          createdAt: row.created_at,
        };
      })
      .filter(Boolean) as Tool[];
  } catch (error) {
    console.error("Failed to fetch featured tools:", error);
    return [];
  }
}

export const fetchFeaturedTools = cache(
  unstable_cache(_fetchFeaturedTools, ["featured-tools"], {
    revalidate: 60,
  })
);

export async function fetchToolById(id: string): Promise<Tool | null> {
  try {
    await warmupToolRdb();

    const { data, error } = await serverDb
      .from("tool")
      .select("*")
      .eq("_id", id)
      .eq("status", "PUBLISHED")
      .single();

    if (error || !data) return null;

    const row = data as any;
    const authorMap = await fetchAuthorMap([row.author_id]);

    return {
      id: extractRowId(row) ?? id,
      title: row.title,
      description: row.description,
      category: row.category,
      subcategory: row.subcategory ?? null,
      tags: normalizeTags(row.tags),
      officialUrl: row.official_url,
      docsUrl: row.docs_url,
      quickStart: row.quick_start,
      integrationGuide: row.integration_guide,
      readmeContent: row.readme_content ?? null,
      likeCount: row.like_count ?? 0,
      viewCount: row.view_count ?? 0,
      author:
        authorMap[row.author_id] ?? {
          id: row.author_id,
          name: row.author_name ?? "Unknown",
          avatar: null,
        },
      createdAt: row.created_at,
    };
  } catch (error) {
    console.error("Failed to fetch tool:", error);
    return null;
  }
}

export async function fetchRelatedTools(
  id: string,
  category: string,
): Promise<Tool[]> {
  try {
    await warmupToolRdb();

    const { data, error } = await serverDb
      .from("tool")
      .select("*")
      .eq("status", "PUBLISHED")
      .eq("category", category)
      .neq("_id", id)
      .order("like_count", { ascending: false })
      .limit(3);

    if (error || !data || data.length < 3) {
      const { data: fallbackData } = await serverDb
        .from("tool")
        .select("*")
        .eq("status", "PUBLISHED")
        .neq("_id", id)
        .order("like_count", { ascending: false })
        .limit(3);

      if (!fallbackData) return [];

      const rows = fallbackData as any[];
      const authorIds = Array.from(new Set(rows.map((r) => String(r.author_id))));
      const authorMap = await fetchAuthorMap(authorIds);

      return rows
        .map((row) => {
          const toolId = extractRowId(row);
          if (!toolId) return null;
          return {
            id: toolId,
            title: row.title,
            description: row.description,
            category: row.category,
            tags: normalizeTags(row.tags),
            officialUrl: row.official_url,
            docsUrl: row.docs_url,
            quickStart: row.quick_start,
            integrationGuide: row.integration_guide,
            likeCount: row.like_count ?? 0,
            viewCount: row.view_count ?? 0,
            author:
              authorMap[row.author_id] ?? {
                id: row.author_id,
                name: row.author_name ?? "Unknown",
                avatar: null,
              },
            createdAt: row.created_at,
          };
        })
        .filter(Boolean) as Tool[];
    }

    const rows = data as any[];
    const authorIds = Array.from(new Set(rows.map((r) => String(r.author_id))));
    const authorMap = await fetchAuthorMap(authorIds);

    return rows
      .map((row) => {
        const toolId = extractRowId(row);
        if (!toolId) return null;
        return {
          id: toolId,
          title: row.title,
          description: row.description,
          category: row.category,
          tags: normalizeTags(row.tags),
          officialUrl: row.official_url,
          docsUrl: row.docs_url,
          quickStart: row.quick_start,
          integrationGuide: row.integration_guide,
          likeCount: row.like_count ?? 0,
          viewCount: row.view_count ?? 0,
          author:
            authorMap[row.author_id] ?? {
              id: row.author_id,
              name: row.author_name ?? "Unknown",
              avatar: null,
            },
          createdAt: row.created_at,
        };
      })
      .filter(Boolean) as Tool[];
  } catch (error) {
    console.error("Failed to fetch related tools:", error);
    return [];
  }
}

export async function fetchToolSubcategories(): Promise<Record<string, string[]>> {
  try {
    await warmupToolRdb();

    const { data, error } = await serverDb
      .from("tool")
      .select("category, subcategory")
      .eq("status", "PUBLISHED")
      .execute();

    if (error || !data) return {};

    const result: Record<string, Set<string>> = {};
    for (const row of data as Array<{ category?: string | null; subcategory?: string | null }>) {
      const cat = row.category?.trim();
      const sub = row.subcategory?.trim();
      if (!cat || !sub) continue;
      if (!result[cat]) result[cat] = new Set();
      result[cat].add(sub);
    }

    const record: Record<string, string[]> = {};
    for (const [cat, subs] of Object.entries(result)) {
      record[cat] = Array.from(subs).sort();
    }
    return record;
  } catch (error) {
    console.error("Failed to fetch tool subcategories:", error);
    return {};
  }
}

export async function fetchToolsLibrary(params: {
  page?: number;
  category?: string;
  subcategory?: string;
  tag?: string;
  search?: string;
  sort?: string;
}): Promise<{
  tools: Tool[];
  total: number;
  totalPages: number;
  facets: ToolFacets;
  loadError: string | null;
}> {
  const page = Math.max(1, params.page ?? 1);
  const stageFilter = resolveStageFilter(params.category ?? "");
  const subcategoryFilter = (params.subcategory ?? "").trim();
  const tagFilter = (params.tag ?? "").trim().toLowerCase();
  const searchFilter = (params.search ?? "").trim();
  const sortMode =
    params.sort === "newest" || params.sort === "popular" ? params.sort : "featured";

  try {
    await warmupToolRdb();

    const toolRows = await queryAllPages<any>(
      () =>
        serverDb
          .from("tool")
          .select("*")
          .eq("status", "PUBLISHED")
          .order("created_at", { ascending: false })
          .order("_id", { ascending: true }),
      { maxRows: 1000 },
    );

    const authorIds = Array.from(
      new Set(toolRows.map((t) => String(t.author_id || "")).filter(Boolean)),
    );
    const authorMap = await fetchAuthorMap(authorIds);

    const allTools: Tool[] = toolRows
      .map((tool) => {
        const id = extractRowId(tool);
        if (!id) return null;
        const tags = normalizeTags(tool.tags);
        const subcategory = tool.subcategory ?? null;
        const profile = tool.author_id ? authorMap[tool.author_id] : undefined;
        return {
          id,
          title: tool.title,
          description: cleanToolDescription(
            tool.description,
            tool.title,
            subcategory,
            tags,
          ),
          category: tool.category,
          subcategory,
          stage: mapToResearchStage(tool.category, subcategory),
          tags,
          officialUrl: tool.official_url,
          docsUrl: tool.docs_url,
          quickStart: tool.quick_start,
          integrationGuide: tool.integration_guide,
          readmeContent: tool.readme_content ?? null,
          likeCount: tool.like_count ?? 0,
          viewCount: tool.view_count ?? 0,
          author: profile
            ? { ...profile, hasProfile: true }
            : {
                id: tool.author_id || "imported",
                name: tool.author_name ?? "Open Source",
                avatar: null,
                hasProfile: false,
              },
          createdAt: tool.created_at,
        };
      })
      .filter(Boolean) as Tool[];

    const stageCounts = Object.fromEntries(
      RESEARCH_STAGE_KEYS.map((k) => [k, 0]),
    ) as Record<ResearchStageKey, number>;
    const tagCounts: Record<string, number> = {};

    for (const t of allTools) {
      const stage = t.stage ?? mapToResearchStage(t.category, t.subcategory);
      stageCounts[stage] = (stageCounts[stage] ?? 0) + 1;
      for (const tag of t.tags) {
        if (tag) tagCounts[tag] = (tagCounts[tag] ?? 0) + 1;
      }
    }

    const facets: ToolFacets = {
      totalPublished: allTools.length,
      stageCounts,
      topTags: Object.entries(tagCounts)
        .map(([tag, count]) => ({ tag, count }))
        .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag))
        .slice(0, 24),
    };

    const searchTerms = expandSearchSynonyms(searchFilter);

    const filtered = allTools.filter((t) => {
      if (stageFilter && !matchesStageFilter(t.category, t.subcategory, stageFilter)) {
        return false;
      }
      if (subcategoryFilter && t.subcategory !== subcategoryFilter) {
        return false;
      }
      if (tagFilter && !t.tags.some((tg) => tg.toLowerCase() === tagFilter)) {
        return false;
      }
      if (searchTerms.length > 0) {
        const hay = [
          t.title,
          t.description ?? "",
          t.category,
          t.subcategory ?? "",
          t.tags.join(" "),
          t.quickStart ?? "",
        ]
          .join("\n")
          .toLowerCase();
        if (!searchTerms.some((term) => hay.includes(term.toLowerCase()))) {
          return false;
        }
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
          (b.readmeContent ? 1 : 0) - (a.readmeContent ? 1 : 0) ||
          (b.likeCount ?? 0) - (a.likeCount ?? 0) ||
          String(b.createdAt).localeCompare(String(a.createdAt)),
      );
    }

    const total = sorted.length;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    const safePage = Math.min(page, totalPages);
    const paged = sorted.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

    return { tools: paged, total, totalPages, facets, loadError: null };
  } catch (error) {
    console.error("Failed to fetch tools library:", error);
    return {
      tools: [],
      total: 0,
      totalPages: 1,
      facets: {
        totalPublished: 0,
        stageCounts: Object.fromEntries(
          RESEARCH_STAGE_KEYS.map((k) => [k, 0]),
        ) as Record<ResearchStageKey, number>,
        topTags: [],
      },
      loadError: error instanceof Error ? error.message : "CloudBase request failed.",
    };
  }
}

export async function fetchToolCategories(locale = "en"): Promise<string[]> {
  try {
    await warmupToolRdb();

    const { data, error } = await serverDb
      .from("tool")
      .select("category")
      .eq("status", "PUBLISHED");

    if (error || !data) return [];

    const categories = Array.from(
      new Set(
        (data as Array<{ category?: string | null }>)
          .map((row) => row.category?.trim())
          .filter((value): value is string => Boolean(value)),
      ),
    );

    return categories.sort((left, right) =>
      left.localeCompare(right, locale === "en" ? "en" : "zh-CN"),
    );
  } catch (error) {
    console.error("Failed to fetch tool categories:", error);
    return [];
  }
}
