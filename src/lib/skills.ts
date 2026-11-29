import { cache } from "react";
import { unstable_cache } from "next/cache";
import { serverDb } from "@/lib/rdb-server";
import { queryAllPages } from "@/lib/rdb-pagination";
import { extractRowId, normalizeTags } from "@/lib/rdb-utils";
import curatedTheorySkills from "@/data/curated-theory-skills.json";
import {
  CANONICAL_SKILL_CATEGORIES,
  enrichSkillForDisplay,
  getSkillPackInfo,
  getSkillSlug,
  isFlagshipSkill,
  resolveCategoryFilterParam,
  sortSkills,
  type CanonicalSkillCategory,
  type EnrichedSkill,
  type SkillSortMode,
} from "@/lib/skill-presenters";
import {
  expandSearchSynonyms,
  mapToResearchStage,
  matchesStageFilter,
  RESEARCH_STAGE_KEYS,
  resolveStageFilter,
  type ResearchStageKey,
} from "@/lib/research-stages";

export interface Skill {
  id: string;
  title: string;
  titleZh: string | null;
  description: string | null;
  descriptionZh: string | null;
  category: string;
  rawCategory?: string;
  subcategory: string | null;
  tags: string[];
  tutorial: string | null;
  codeExamples: string | null;
  useCases: string | null;
  skillMd: string | null;
  workflowStage: string | null;
  platform: string | null;
  platforms?: string[];
  sourceRepo: string | null;
  sourceSlug: string | null;
  repoFolder: string | null;
  sourceUrl: string | null;
  installCommand: string | null;
  effectiveInstallCommand?: string | null;
  packLabelZh?: string | null;
  packLabelEn?: string | null;
  packShortLabel?: string | null;
  packCount?: number;
  commandSlug?: string | null;
  likeCount: number;
  viewCount: number;
  author: { id: string; name: string; avatar: string | null };
  createdAt: string;
}

export interface SkillFacets {
  totalPublished: number;
  installableCount: number;
  featuredCount: number;
  stageCounts: Record<ResearchStageKey, number>;
  categoryCounts: Record<string, number>;
  subcategoryCounts: Record<string, Record<string, number>>;
  repos: Array<{
    repo: string;
    labelZh: string;
    labelEn: string;
    shortLabel: string;
    count: number;
  }>;
  platforms: Array<{ key: string; label: string; count: number }>;
  topTags: Array<{ tag: string; count: number }>;
}

const PAGE_SIZE = 24;
const SKILL_RDB_WARMUP_TTL_MS = 60_000;
let skillRdbWarmupAt = 0;

function emptyStageCounts(): Record<ResearchStageKey, number> {
  return Object.fromEntries(RESEARCH_STAGE_KEYS.map((k) => [k, 0])) as Record<
    ResearchStageKey,
    number
  >;
}

function emptyFacets(): SkillFacets {
  return {
    totalPublished: 0,
    installableCount: 0,
    featuredCount: 0,
    stageCounts: emptyStageCounts(),
    categoryCounts: {},
    subcategoryCounts: {},
    repos: [],
    platforms: [],
    topTags: [],
  };
}

function getRdbErrorMessage(error: { message: string; raw?: unknown } | null) {
  if (!error) return null;

  const requestId =
    typeof error.raw === "object" && error.raw !== null
      ? ((error.raw as any).request_id ?? (error.raw as any).requestId ?? "")
      : "";

  return requestId ? `${error.message} (request: ${requestId})` : error.message;
}

function getSkillLoadError(error: { message: string; raw?: unknown } | null) {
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

async function warmupSkillRdb() {
  const now = Date.now();
  if (now - skillRdbWarmupAt < SKILL_RDB_WARMUP_TTL_MS) {
    return;
  }

  const warmup = await serverDb
    .from("skill")
    .select("_id")
    .eq("status", "PUBLISHED")
    .limit(1)
    .execute();

  if (!warmup.error) {
    skillRdbWarmupAt = now;
  }
}

async function fetchAuthorMap(authorIds: string[]) {
  const authorMap: Record<
    string,
    { id: string; name: string; avatar: string | null }
  > = {};

  if (authorIds.length === 0) return authorMap;

  const uniqueIds = Array.from(new Set(authorIds.filter(Boolean)));
  for (let i = 0; i < uniqueIds.length; i += 100) {
    const batch = uniqueIds.slice(i, i + 100);
    const { data: profiles } = await serverDb
      .from("user_profile")
      .select("cloudbase_uid, name, avatar")
      .in("cloudbase_uid", batch);

    for (const p of (profiles as any[]) || []) {
      authorMap[p.cloudbase_uid] = {
        id: p.cloudbase_uid,
        name: p.name,
        avatar: p.avatar,
      };
    }
  }

  return authorMap;
}

function mapRawSkillRow(
  row: any,
  authorMap: Record<string, { id: string; name: string; avatar: string | null }>,
): Skill | null {
  const id = extractRowId(row);
  if (!id) return null;

  const isMele = row.source_repo === "meleantonio/awesome-econ-ai-stuff";
  const author = isMele
    ? { id: "meleantonio", name: "meleantonio", avatar: null }
    : authorMap[row.author_id] ?? {
        id: row.author_id ?? "imported",
        name: row.author_name ?? "Unknown",
        avatar: null,
      };

  return {
    id,
    title: row.title,
    titleZh: row.title_zh ?? null,
    description: row.description ?? null,
    descriptionZh: row.description_zh ?? null,
    category: row.category,
    subcategory: row.subcategory ?? null,
    tags: normalizeTags(row.tags),
    tutorial: row.tutorial ?? null,
    codeExamples: row.code_examples ?? null,
    useCases: row.use_cases ?? null,
    skillMd: row.skill_md ?? null,
    workflowStage: row.workflow_stage ?? null,
    platform: row.platform ?? null,
    sourceRepo: row.source_repo ?? null,
    sourceSlug: row.source_slug ?? null,
    repoFolder: row.repo_folder ?? null,
    sourceUrl: row.source_url ?? null,
    installCommand: row.install_command ?? null,
    likeCount: row.like_count ?? 0,
    viewCount: row.view_count ?? 0,
    author,
    createdAt: row.created_at,
  };
}

async function _loadAllEnrichedSkillsUncached(): Promise<EnrichedSkill<Skill>[]> {
  await warmupSkillRdb();

  const skillRows = await queryAllPages<any>(
    () =>
      serverDb
        .from("skill")
        .select("*")
        .eq("status", "PUBLISHED")
        .order("created_at", { ascending: false })
        .order("_id", { ascending: true }),
    { maxRows: 2000 },
  );

  const existingIds = new Set(
    skillRows.map((row) => extractRowId(row)).filter(Boolean),
  );
  const mergedRows = [
    ...skillRows,
    ...(curatedTheorySkills as any[]).filter(
      (row) => row?._id && !existingIds.has(String(row._id)),
    ),
  ];

  const authorIds = Array.from(
    new Set(mergedRows.map((row) => String(row.author_id || ""))),
  ).filter(Boolean);
  const authorMap = await fetchAuthorMap(authorIds);

  const rawSkillsAll = mergedRows
    .map((row) => mapRawSkillRow(row, authorMap))
    .filter(Boolean) as Skill[];

  const canonicalKeys = new Set<string>();
  for (const s of rawSkillsAll) {
    if (s.sourceRepo && s.id.split("/").length >= 3) {
      canonicalKeys.add(`${s.sourceRepo}::${getSkillSlug(s)}`);
    }
  }

  const rawSkills = rawSkillsAll.filter((s) => {
    if (s.sourceRepo && s.id.split("/").length < 3) {
      return !canonicalKeys.has(`${s.sourceRepo}::${getSkillSlug(s)}`);
    }
    return true;
  });

  const repoCounts: Record<string, number> = {};
  for (const s of rawSkills) {
    if (s.sourceRepo) {
      repoCounts[s.sourceRepo] = (repoCounts[s.sourceRepo] ?? 0) + 1;
    }
  }

  return rawSkills.map((s) =>
    enrichSkillForDisplay(s, s.sourceRepo ? repoCounts[s.sourceRepo] ?? 0 : 0),
  );
}

const _loadAllEnrichedSkillsCached = unstable_cache(
  _loadAllEnrichedSkillsUncached,
  ["all-published-skills-v6"],
  { revalidate: 60 },
);

const loadAllEnrichedSkills = cache(async (): Promise<EnrichedSkill<Skill>[]> => {
  try {
    return await _loadAllEnrichedSkillsCached();
  } catch {
    return await _loadAllEnrichedSkillsUncached();
  }
});

function buildFacets(allSkills: EnrichedSkill<Skill>[]): SkillFacets {
  const stageCounts = emptyStageCounts();
  const categoryCounts: Record<string, number> = {};
  const subcategoryCounts: Record<string, Record<string, number>> = {};
  const repoCounts: Record<string, number> = {};
  const platformCounts: Record<string, number> = {};
  const tagCounts: Record<string, number> = {};
  let installableCount = 0;
  let featuredCount = 0;

  for (const s of allSkills) {
    const stage = mapToResearchStage(s.category, s.subcategory);
    stageCounts[stage] = (stageCounts[stage] ?? 0) + 1;
    categoryCounts[s.category] = (categoryCounts[s.category] ?? 0) + 1;
    if (s.subcategory) {
      if (!subcategoryCounts[s.category]) subcategoryCounts[s.category] = {};
      subcategoryCounts[s.category][s.subcategory] =
        (subcategoryCounts[s.category][s.subcategory] ?? 0) + 1;
    }
    if (s.sourceRepo) {
      repoCounts[s.sourceRepo] = (repoCounts[s.sourceRepo] ?? 0) + 1;
    }
    if (s.effectiveInstallCommand) {
      installableCount += 1;
    }
    if (isFlagshipSkill(s)) {
      featuredCount += 1;
    }
    for (const p of s.platforms ?? []) {
      platformCounts[p] = (platformCounts[p] ?? 0) + 1;
    }
    for (const tag of s.tags ?? []) {
      if (tag) tagCounts[tag] = (tagCounts[tag] ?? 0) + 1;
    }
  }

  const repos = Object.entries(repoCounts)
    .map(([repo, count]) => {
      const pack = getSkillPackInfo(repo);
      return {
        repo,
        labelZh: pack?.labelZh ?? repo,
        labelEn: pack?.labelEn ?? repo,
        shortLabel: pack?.shortLabel ?? repo,
        count,
      };
    })
    .sort((a, b) => b.count - a.count || a.repo.localeCompare(b.repo));

  const preferredOrder = [
    "Claude Code",
    "Codex",
    "Cursor",
    "Gemini CLI",
    "Stata",
    "R",
    "Python",
    "LaTeX",
  ];
  const platforms = Object.entries(platformCounts)
    .map(([label, count]) => ({
      key: label.toLowerCase().replace(/\s+/g, "-"),
      label,
      count,
    }))
    .sort((a, b) => {
      const ia = preferredOrder.indexOf(a.label);
      const ib = preferredOrder.indexOf(b.label);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return b.count - a.count;
    });

  const topTags = Object.entries(tagCounts)
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag))
    .slice(0, 24);

  return {
    totalPublished: allSkills.length,
    installableCount,
    featuredCount,
    stageCounts,
    categoryCounts,
    subcategoryCounts,
    repos,
    platforms,
    topTags,
  };
}

function matchesSearch(skill: EnrichedSkill<Skill>, query: string): boolean {
  const terms = expandSearchSynonyms(query);
  if (terms.length === 0) return true;
  const hay = [
    skill.title,
    skill.titleZh ?? "",
    skill.description ?? "",
    skill.descriptionZh ?? "",
    skill.category,
    skill.subcategory ?? "",
    skill.tags.join(" "),
    (skill.platforms ?? []).join(" "),
    skill.sourceRepo ?? "",
    skill.skillMd ?? "",
  ]
    .join("\n")
    .toLowerCase();
  return terms.some((t) => hay.includes(t.toLowerCase()));
}

function normalizeSortMode(rawSort?: string): SkillSortMode {
  if (rawSort === "popular") return "likes";
  if (rawSort === "views" || rawSort === "likes" || rawSort === "newest") {
    return rawSort;
  }
  return "featured";
}

export async function fetchSkills(params: {
  page?: number;
  category?: string;
  subcategory?: string;
  tag?: string;
  search?: string;
  sort?: string;
  repo?: string;
  platform?: string;
  installable?: boolean;
  featured?: boolean;
}): Promise<{
  skills: Skill[];
  totalPages: number;
  total: number;
  facets: SkillFacets;
  loadError: string | null;
}> {
  const page = Math.max(1, params.page ?? 1);
  const stageFilter = resolveStageFilter(params.category ?? "");
  const subcategoryFilter = (params.subcategory ?? "").trim();
  const tagFilter = (params.tag ?? "").trim().toLowerCase();
  const searchFilter = (params.search ?? "").trim();
  const repoFilter = (params.repo ?? "").trim();
  const platformFilter = (params.platform ?? "").trim().toLowerCase();
  const installableOnly = Boolean(params.installable);
  const featuredOnly = Boolean(params.featured);
  const sortMode = normalizeSortMode(params.sort);

  try {
    const allSkills = await loadAllEnrichedSkills();
    const facets = buildFacets(allSkills);

    const filtered = allSkills.filter((skill) => {
      if (stageFilter && !matchesStageFilter(skill.category, skill.subcategory, stageFilter)) {
        return false;
      }
      if (featuredOnly && !isFlagshipSkill(skill)) {
        return false;
      }
      if (subcategoryFilter && skill.subcategory !== subcategoryFilter) {
        return false;
      }
      if (repoFilter && skill.sourceRepo !== repoFilter) {
        return false;
      }
      if (platformFilter) {
        const matchPlatform = (skill.platforms ?? []).some(
          (p) =>
            p.toLowerCase() === platformFilter ||
            p.toLowerCase().replace(/\s+/g, "-") === platformFilter,
        );
        if (!matchPlatform) return false;
      }
      if (installableOnly && !skill.effectiveInstallCommand) {
        return false;
      }
      if (tagFilter) {
        const matchTag =
          skill.tags.some((t) => t.toLowerCase() === tagFilter) ||
          (skill.platforms ?? []).some((p) => p.toLowerCase() === tagFilter);
        if (!matchTag) return false;
      }
      if (searchFilter && !matchesSearch(skill, searchFilter)) {
        return false;
      }
      return true;
    });

    const sorted = sortSkills(filtered, sortMode);
    const total = sorted.length;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    const safePage = Math.min(page, totalPages);
    const paged = sorted.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

    return {
      skills: paged,
      totalPages,
      total,
      facets,
      loadError: null,
    };
  } catch (error) {
    console.error("Failed to fetch skills:", error);
    return {
      skills: [],
      totalPages: 1,
      total: 0,
      facets: emptyFacets(),
      loadError:
        error instanceof Error ? error.message : "CloudBase request failed.",
    };
  }
}

async function _fetchFeaturedSkills(): Promise<Skill[]> {
  try {
    const allSkills = await loadAllEnrichedSkills();
    return sortSkills(allSkills, "featured").slice(0, 4);
  } catch (error) {
    console.error("Failed to fetch featured skills:", error);
    return [];
  }
}

export const fetchFeaturedSkills = cache(
  unstable_cache(_fetchFeaturedSkills, ["featured-skills-v6"], {
    revalidate: 60,
  }),
);

export async function fetchSkillById(id: string): Promise<Skill | null> {
  try {
    await warmupSkillRdb();

    const { data, error } = await serverDb
      .from("skill")
      .select("*")
      .eq("_id", id)
      .eq("status", "PUBLISHED")
      .single();

    const row =
      (data as any) ??
      (curatedTheorySkills as any[]).find(
        (item) => String(item._id) === id,
      ) ??
      null;

    if (!row) {
      if (error) {
        const msg = getSkillLoadError(error);
        if (msg) console.error("Failed to fetch skill:", msg);
      }
      return null;
    }

    const authorMap = await fetchAuthorMap(
      row.author_id ? [String(row.author_id)] : [],
    );
    const mapped = mapRawSkillRow(row, authorMap);
    if (!mapped) return null;

    let packCount = 0;
    if (mapped.sourceRepo) {
      try {
        const allSkills = await loadAllEnrichedSkills();
        packCount = allSkills.filter(
          (s) => s.sourceRepo === mapped.sourceRepo,
        ).length;
      } catch {
        packCount = 0;
      }
    }

    return enrichSkillForDisplay(mapped, packCount);
  } catch (error) {
    console.error("Failed to fetch skill:", error);
    return null;
  }
}

export async function fetchSkillDetailExtras(skill: Skill): Promise<{
  companionSkills: Skill[];
  relatedSkills: Skill[];
  siblingSlugs: string[];
}> {
  try {
    const allSkills = await loadAllEnrichedSkills();
    const canonicalCat = resolveCategoryFilterParam(skill.category) || skill.category;

    const sameRepo = skill.sourceRepo
      ? allSkills.filter((s) => s.sourceRepo === skill.sourceRepo)
      : [];

    const siblingSlugs = Array.from(
      new Set(sameRepo.map((s) => getSkillSlug(s))),
    );

    const companionSkills = sortSkills(
      sameRepo.filter((s) => s.id !== skill.id),
      "featured",
    ).slice(0, 3);

    const companionIds = new Set(companionSkills.map((s) => s.id));
    const sameCategoryCrossRepo = sortSkills(
      allSkills.filter(
        (s) =>
          s.id !== skill.id &&
          !companionIds.has(s.id) &&
          s.category === canonicalCat &&
          s.sourceRepo !== skill.sourceRepo,
      ),
      "featured",
    );

    const fallbackPool = sortSkills(
      allSkills.filter(
        (s) =>
          s.id !== skill.id &&
          !companionIds.has(s.id) &&
          !sameCategoryCrossRepo.some((c) => c.id === s.id),
      ),
      "featured",
    );

    const relatedSkills = [...sameCategoryCrossRepo, ...fallbackPool].slice(0, 3);

    return { companionSkills, relatedSkills, siblingSlugs };
  } catch (error) {
    console.error("Failed to fetch skill detail extras:", error);
    return { companionSkills: [], relatedSkills: [], siblingSlugs: [] };
  }
}

export async function fetchRelatedSkills(
  id: string,
  category: string,
): Promise<Skill[]> {
  try {
    const allSkills = await loadAllEnrichedSkills();
    const canonicalCat = resolveCategoryFilterParam(category) || category;
    const sameCat = sortSkills(
      allSkills.filter((s) => s.id !== id && s.category === canonicalCat),
      "featured",
    );
    if (sameCat.length >= 3) return sameCat.slice(0, 3);

    const rest = sortSkills(
      allSkills.filter((s) => s.id !== id && s.category !== canonicalCat),
      "featured",
    );
    return [...sameCat, ...rest].slice(0, 3);
  } catch (error) {
    console.error("Failed to fetch related skills:", error);
    return [];
  }
}

export async function fetchSkillCategories(locale = "en"): Promise<string[]> {
  void locale;
  try {
    const allSkills = await loadAllEnrichedSkills();
    const present = new Set<CanonicalSkillCategory>(
      allSkills.map((s) => s.category),
    );
    return CANONICAL_SKILL_CATEGORIES.filter((c) => present.has(c));
  } catch (error) {
    console.error("Failed to fetch skill categories:", error);
    return [...CANONICAL_SKILL_CATEGORIES];
  }
}

export async function fetchSkillSubcategories(): Promise<
  Record<string, string[]>
> {
  try {
    const allSkills = await loadAllEnrichedSkills();
    const result: Record<string, Set<string>> = {};

    for (const s of allSkills) {
      if (!s.subcategory) continue;
      if (!result[s.category]) result[s.category] = new Set();
      result[s.category].add(s.subcategory);
    }

    const record: Record<string, string[]> = {};
    for (const [cat, subs] of Object.entries(result)) {
      record[cat] = Array.from(subs).sort();
    }
    return record;
  } catch (error) {
    console.error("Failed to fetch skill subcategories:", error);
    return {};
  }
}

export async function fetchSkillTags(): Promise<string[]> {
  try {
    const allSkills = await loadAllEnrichedSkills();
    const tags = new Set<string>();
    for (const s of allSkills) {
      for (const tag of s.tags) {
        if (tag) tags.add(tag);
      }
    }
    return Array.from(tags).sort();
  } catch (error) {
    console.error("Failed to fetch skill tags:", error);
    return [];
  }
}
