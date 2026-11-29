"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { useSearchParams } from "next/navigation";
import { useLocale } from "next-intl";
import {
  ArrowUpDown,
  Check,
  ChevronDown,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { useRouter } from "@/i18n/navigation";
import { AccordionSidebar } from "@/components/shared/AccordionSidebar";
import type { SkillFacets } from "@/lib/skills";
import {
  getCategoryDisplayLabel,
  localizeSubcategory,
  resolveCategoryFilterParam,
  STAGE_SALON_META,
  type CanonicalSkillCategory,
  type SkillSortMode,
} from "@/lib/skill-presenters";

const FILTER_PILL_CLASSES =
  "inline-flex items-center gap-1.5 rounded-full border border-[var(--skill-border-strong)] bg-[var(--skill-card-bg)] px-2.5 py-0.5 text-xs text-[var(--color-text-secondary)] transition hover:border-[var(--skill-accent)]/50 hover:text-[var(--color-text-primary)] cursor-pointer";

function useSkillFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const rawCategory = searchParams.get("category") || "";
  const currentCategory =
    resolveCategoryFilterParam(rawCategory) || rawCategory;
  const currentSubcategory = searchParams.get("subcategory") || "";
  const currentSearch = searchParams.get("search") || "";
  const currentTag = searchParams.get("tag") || "";
  const currentRepo = searchParams.get("repo") || "";
  const currentPlatform = searchParams.get("platform") || "";
  const currentInstall =
    searchParams.get("install") === "1" ||
    searchParams.get("install") === "true";
  const rawSort = searchParams.get("sort") || "featured";
  const currentSort: SkillSortMode =
    rawSort === "views" || rawSort === "likes" || rawSort === "newest"
      ? rawSort
      : "featured";

  function navigate(params: URLSearchParams) {
    const query = params.toString();
    const scrollPosition = window.scrollY;
    router.push(query ? `/skills?${query}` : "/skills", { scroll: false });
    requestAnimationFrame(() => {
      window.scrollTo({ top: scrollPosition, behavior: "instant" });
    });
  }

  function updateParam(
    updates: Record<string, string | null>,
    resetPage = true,
  ) {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(updates)) {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    }
    if (resetPage) {
      params.delete("page");
    }
    navigate(params);
  }

  function setSearch(search: string) {
    updateParam({ search: search.trim() || null });
  }

  function clearAll() {
    const params = new URLSearchParams();
    if (currentSort !== "featured") {
      params.set("sort", currentSort);
    }
    navigate(params);
  }

  return {
    searchParams,
    currentCategory,
    currentSubcategory,
    currentSearch,
    currentTag,
    currentRepo,
    currentPlatform,
    currentInstall,
    currentSort,
    navigate,
    updateParam,
    setSearch,
    clearAll,
  };
}

export function SkillSearchBar({ compact = false }: { compact?: boolean }) {
  const { currentSearch, setSearch } = useSkillFilters();
  const [prevSearch, setPrevSearch] = useState(currentSearch);
  const [draftSearch, setDraftSearch] = useState(currentSearch);
  const locale = useLocale();

  if (currentSearch !== prevSearch) {
    setPrevSearch(currentSearch);
    setDraftSearch(currentSearch);
  }

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSearch(draftSearch);
  }

  return (
    <form
      onSubmit={submitSearch}
      className={`flex items-center rounded-full bg-[var(--skill-card-bg)] px-3.5 shadow-[var(--skill-card-shadow)] transition-shadow duration-200 focus-within:shadow-[var(--shadow-focus)] focus-within:ring-1 focus-within:ring-[var(--skill-accent)]/40 ${
        compact ? "h-10" : "mb-6 h-11"
      }`}
    >
      <Search className="h-4 w-4 shrink-0 text-[var(--color-text-muted)]" />
      <input
        type="text"
        value={draftSearch}
        onChange={(event) => setDraftSearch(event.target.value)}
        placeholder={
          locale === "en"
            ? "Search Stata, DiD, LaTeX tables..."
            : "搜索 Stata、DID、三线表、复现..."
        }
        className="h-full flex-1 bg-transparent px-2.5 text-[13.5px] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none"
      />
      {draftSearch && (
        <button
          type="button"
          onClick={() => {
            setDraftSearch("");
            if (currentSearch) setSearch("");
          }}
          aria-label={locale === "en" ? "Clear search" : "清空搜索"}
          className="rounded-full p-1 text-[var(--color-text-muted)] hover:bg-[var(--skill-pill-bg)] hover:text-[var(--color-text-primary)] cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </form>
  );
}

export function SkillSidebar({
  categories,
  availableSubcategories,
}: {
  categories: string[];
  availableSubcategories?: Record<string, string[]>;
}) {
  return (
    <AccordionSidebar
      categories={categories}
      basePath="/skills"
      availableSubcategories={availableSubcategories}
    />
  );
}

export function SkillActiveFilters({
  facets,
  omitStage = false,
}: {
  facets?: SkillFacets;
  omitStage?: boolean;
}) {
  const {
    currentCategory,
    currentSubcategory,
    currentTag,
    currentSearch,
    currentRepo,
    currentPlatform,
    updateParam,
    clearAll,
  } = useSkillFilters();
  const locale = useLocale();

  const showCategoryChip = !omitStage && Boolean(currentCategory);
  const hasVisibleFilters = Boolean(
    showCategoryChip ||
      currentSubcategory ||
      currentSearch ||
      currentTag ||
      currentRepo ||
      currentPlatform,
  );

  if (!hasVisibleFilters) return null;

  const repoInfo = facets?.repos.find((r) => r.repo === currentRepo);
  const repoLabel = repoInfo
    ? locale === "en"
      ? repoInfo.labelEn
      : repoInfo.labelZh
    : currentRepo;

  const platformInfo = facets?.platforms.find(
    (p) =>
      p.key === currentPlatform ||
      p.label.toLowerCase() === currentPlatform.toLowerCase(),
  );
  const platformLabel = platformInfo?.label || currentPlatform;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {showCategoryChip && (
        <button
          type="button"
          onClick={() => updateParam({ category: null, subcategory: null })}
          className={FILTER_PILL_CLASSES}
        >
          {getCategoryDisplayLabel(currentCategory, locale)}
          <X className="h-3 w-3" strokeWidth={1.8} />
        </button>
      )}
      {currentSubcategory && (
        <button
          type="button"
          onClick={() => updateParam({ subcategory: null })}
          className={FILTER_PILL_CLASSES}
        >
          {localizeSubcategory(currentSubcategory, locale)}
          <X className="h-3 w-3" strokeWidth={1.8} />
        </button>
      )}
      {currentRepo && (
        <button
          type="button"
          onClick={() => updateParam({ repo: null })}
          className={FILTER_PILL_CLASSES}
        >
          {repoLabel}
          <X className="h-3 w-3" strokeWidth={1.8} />
        </button>
      )}
      {currentPlatform && (
        <button
          type="button"
          onClick={() => updateParam({ platform: null })}
          className={FILTER_PILL_CLASSES}
        >
          {platformLabel}
          <X className="h-3 w-3" strokeWidth={1.8} />
        </button>
      )}
      {currentTag && (
        <button
          type="button"
          onClick={() => updateParam({ tag: null })}
          className={FILTER_PILL_CLASSES}
        >
          #{currentTag}
          <X className="h-3 w-3" strokeWidth={1.8} />
        </button>
      )}
      {currentSearch && (
        <button
          type="button"
          onClick={() => updateParam({ search: null })}
          className={FILTER_PILL_CLASSES}
        >
          &ldquo;{currentSearch}&rdquo;
          <X className="h-3 w-3" strokeWidth={1.8} />
        </button>
      )}
      <button
        type="button"
        onClick={clearAll}
        className="px-1 py-0.5 text-xs text-[var(--color-text-muted)] transition hover:text-[var(--skill-accent)] cursor-pointer"
      >
        {locale === "en" ? "Reset" : "重置"}
      </button>
    </div>
  );
}

export function SkillDropdownFilters({
  totalResults,
  currentPage,
  totalPages,
}: {
  totalResults: number;
  currentPage: number;
  totalPages: number;
}) {
  const locale = useLocale();
  const { currentSort, updateParam } = useSkillFilters();

  const sortOptions: Array<{ value: SkillSortMode; label: string }> =
    locale === "en"
      ? [
          { value: "featured", label: "Featured" },
          { value: "views", label: "Most Viewed" },
          { value: "likes", label: "Most Liked" },
          { value: "newest", label: "Newest" },
        ]
      : [
          { value: "featured", label: "精选推荐" },
          { value: "views", label: "最多浏览" },
          { value: "likes", label: "最多点赞" },
          { value: "newest", label: "最新收录" },
        ];

  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3 text-sm text-[var(--color-text-muted)]">
        <span className="font-medium text-[var(--color-text-secondary)]">
          {locale === "en"
            ? `${totalResults} skills`
            : `共 ${totalResults} 个技能`}
        </span>
        <span className="text-xs">
          {locale === "en"
            ? `Page ${currentPage} / ${totalPages}`
            : `第 ${currentPage} / ${totalPages} 页`}
        </span>
      </div>

      <div className="inline-flex items-center rounded-xl bg-[var(--skill-pill-bg)] p-0.5">
        {sortOptions.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() =>
              updateParam({ sort: opt.value === "featured" ? null : opt.value })
            }
            className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
              currentSort === opt.value
                ? "bg-[var(--color-text-primary)] text-[var(--color-bg)]"
                : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function SkillDirectoryWorkspace({
  categories,
  availableSubcategories,
  facets,
  totalResults,
  children,
}: {
  categories: string[];
  availableSubcategories: Record<string, string[]>;
  facets: SkillFacets;
  totalResults: number;
  currentPage?: number;
  totalPages?: number;
  children: ReactNode;
}) {
  const locale = useLocale();
  const [filterOpen, setFilterOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const filterPanelRef = useRef<HTMLDivElement>(null);
  const sortMenuRef = useRef<HTMLDivElement>(null);

  const {
    currentCategory,
    currentSubcategory,
    currentSearch,
    currentTag,
    currentRepo,
    currentPlatform,
    currentSort,
    updateParam,
  } = useSkillFilters();

  useEffect(() => {
    if (!filterOpen && !sortOpen) return;
    function handleOutside(event: MouseEvent) {
      const target = event.target as Node;
      if (
        filterOpen &&
        filterPanelRef.current &&
        !filterPanelRef.current.contains(target)
      ) {
        setFilterOpen(false);
      }
      if (
        sortOpen &&
        sortMenuRef.current &&
        !sortMenuRef.current.contains(target)
      ) {
        setSortOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [filterOpen, sortOpen]);

  const secondaryFilterCount =
    (currentSubcategory ? 1 : 0) +
    (currentRepo ? 1 : 0) +
    (currentPlatform ? 1 : 0) +
    (currentTag ? 1 : 0);

  const activeSubs = currentCategory
    ? (availableSubcategories[currentCategory] ?? [])
    : [];

  const sortOptions: Array<{ value: SkillSortMode; label: string }> =
    locale === "en"
      ? [
          { value: "featured", label: "Featured" },
          { value: "views", label: "Most Viewed" },
          { value: "likes", label: "Most Liked" },
          { value: "newest", label: "Newest" },
        ]
      : [
          { value: "featured", label: "精选推荐" },
          { value: "views", label: "最多浏览" },
          { value: "likes", label: "最多点赞" },
          { value: "newest", label: "最新收录" },
        ];

  const activeSortLabel =
    sortOptions.find((o) => o.value === currentSort)?.label ??
    sortOptions[0].label;

  const hasSecondaryChips = Boolean(
    currentSubcategory ||
      currentRepo ||
      currentPlatform ||
      currentTag ||
      currentSearch,
  );

  return (
    <div className="space-y-5">
      {/* ── Single Calm Navigation & Control Bar ── */}
      <div className="flex flex-col gap-3 border-b border-[var(--skill-border)] pb-3.5 lg:flex-row lg:items-center lg:justify-between">
        {/* Left: Quiet 1-Line Research Stage Tabs */}
        <nav
          aria-label={locale === "en" ? "Research stages" : "研究阶段"}
          className="flex items-center gap-1 overflow-x-auto toc-scroll"
        >
          <button
            type="button"
            onClick={() => updateParam({ category: null, subcategory: null })}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] transition-colors cursor-pointer ${
              !currentCategory
                ? "bg-[var(--color-text-primary)] font-medium text-[var(--color-bg)]"
                : "text-[var(--color-text-secondary)] hover:bg-[var(--skill-pill-bg)]/80 hover:text-[var(--color-text-primary)]"
            }`}
          >
            <span>{locale === "en" ? "All" : "全部"}</span>
            <span className="font-mono text-[11px] opacity-65 tabular-nums">
              {facets.totalPublished}
            </span>
          </button>

          {categories.map((cat) => {
            const meta =
              STAGE_SALON_META[cat as CanonicalSkillCategory] ??
              STAGE_SALON_META.分析;
            const isActive = currentCategory === cat;
            const catCount = facets.categoryCounts[cat] ?? 0;

            return (
              <button
                key={cat}
                type="button"
                onClick={() =>
                  updateParam({ category: cat, subcategory: null })
                }
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[var(--color-text-primary)] font-medium text-[var(--color-bg)]"
                    : "text-[var(--color-text-secondary)] hover:bg-[var(--skill-pill-bg)]/80 hover:text-[var(--color-text-primary)]"
                }`}
              >
                <span>{locale === "en" ? meta.shortEn : meta.shortZh}</span>
                <span className="font-mono text-[11px] opacity-60 tabular-nums">
                  {catCount}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Right: Just 2 Quiet Menus (Filter Popover + Sort Dropdown) */}
        <div className="flex shrink-0 items-center justify-between gap-2 sm:justify-end">
          <span className="font-mono text-[11.5px] text-[var(--color-text-muted)] tabular-nums lg:mr-1">
            {locale === "en"
              ? `${totalResults} shown`
              : `${totalResults} 项技能`}
          </span>

          <div className="flex items-center gap-2">
            {/* Compact Filter Popover */}
            <div ref={filterPanelRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setFilterOpen((v) => !v);
                  setSortOpen(false);
                }}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  secondaryFilterCount > 0 || filterOpen
                    ? "border-[var(--color-text-primary)] bg-[var(--color-text-primary)] text-[var(--color-bg)]"
                    : "border-[var(--skill-border-strong)] bg-[var(--skill-card-bg)] text-[var(--color-text-primary)] hover:border-[var(--color-text-primary)]/40"
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>{locale === "en" ? "Filter" : "筛选"}</span>
                {secondaryFilterCount > 0 && (
                  <span className="rounded-full bg-[var(--skill-accent)] px-1.5 font-mono text-[10px] text-white">
                    {secondaryFilterCount}
                  </span>
                )}
              </button>

              {filterOpen && (
                <div className="absolute right-0 z-40 mt-2 w-[320px] max-w-[90vw] rounded-2xl border border-[var(--skill-border-strong)] bg-[var(--skill-card-bg)] p-4 shadow-[0_24px_48px_-12px_rgba(20,20,19,0.24)]">
                  <div className="space-y-4">
                    {/* Subcategories when stage selected */}
                    {currentCategory && activeSubs.length > 0 && (
                      <div>
                        <div className="mb-2 text-[11px] font-medium text-[var(--color-text-muted)]">
                          {locale === "en" ? "Sub-focus" : "当前阶段细分"}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {activeSubs.map((sub) => {
                            const active = currentSubcategory === sub;
                            return (
                              <button
                                key={sub}
                                type="button"
                                onClick={() =>
                                  updateParam({
                                    subcategory: active ? null : sub,
                                  })
                                }
                                className={`rounded-full px-2.5 py-1 text-xs transition-colors cursor-pointer ${
                                  active
                                    ? "bg-[var(--color-text-primary)] font-medium text-[var(--color-bg)]"
                                    : "bg-[var(--skill-pill-bg)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                                }`}
                              >
                                {localizeSubcategory(sub, locale)}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Stack / Tools */}
                    {facets.platforms.length > 0 && (
                      <div>
                        <div className="mb-2 text-[11px] font-medium text-[var(--color-text-muted)]">
                          {locale === "en"
                            ? "Tool & Agent Stack"
                            : "工具栈与适用平台"}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {facets.platforms.map((plat) => {
                            const active =
                              currentPlatform.toLowerCase() === plat.key ||
                              currentPlatform.toLowerCase() ===
                                plat.label.toLowerCase();
                            return (
                              <button
                                key={plat.key}
                                type="button"
                                onClick={() =>
                                  updateParam({
                                    platform: active ? null : plat.key,
                                  })
                                }
                                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                                  active
                                    ? "bg-[var(--color-text-primary)] text-[var(--color-bg)]"
                                    : "bg-[var(--skill-pill-bg)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                                }`}
                              >
                                <span>{plat.label}</span>
                                <span className="opacity-60">{plat.count}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Curated Suites */}
                    {facets.repos.length > 0 && (
                      <div>
                        <div className="mb-2 text-[11px] font-medium text-[var(--color-text-muted)]">
                          {locale === "en" ? "Source Suites" : "精选来源套件"}
                        </div>
                        <div className="max-h-44 space-y-1 overflow-y-auto pr-1">
                          {facets.repos.map((repo) => {
                            const active = currentRepo === repo.repo;
                            return (
                              <button
                                key={repo.repo}
                                type="button"
                                onClick={() =>
                                  updateParam({
                                    repo: active ? null : repo.repo,
                                  })
                                }
                                className={`flex w-full items-center justify-between rounded-xl px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer ${
                                  active
                                    ? "bg-[var(--color-text-primary)] font-medium text-[var(--color-bg)]"
                                    : "text-[var(--color-text-secondary)] hover:bg-[var(--skill-pill-bg)] hover:text-[var(--color-text-primary)]"
                                }`}
                              >
                                <span className="truncate">
                                  {locale === "en"
                                    ? repo.labelEn
                                    : repo.labelZh}
                                </span>
                                <span className="ml-2 font-mono text-[10.5px] opacity-65">
                                  {repo.count}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {secondaryFilterCount > 0 && (
                      <div className="flex justify-end border-t border-[var(--skill-border)] pt-2.5">
                        <button
                          type="button"
                          onClick={() => {
                            updateParam({
                              subcategory: null,
                              repo: null,
                              platform: null,
                              install: null,
                              tag: null,
                            });
                            setFilterOpen(false);
                          }}
                          className="text-xs text-[var(--color-text-muted)] hover:text-[var(--skill-accent)] cursor-pointer"
                        >
                          {locale === "en" ? "Reset filters" : "清空筛选"}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Compact Sort Dropdown */}
            <div ref={sortMenuRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setSortOpen((v) => !v);
                  setFilterOpen(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--skill-border-strong)] bg-[var(--skill-card-bg)] px-3.5 py-1.5 text-xs font-medium text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-text-primary)]/40 cursor-pointer"
              >
                <ArrowUpDown className="h-3 w-3 text-[var(--color-text-muted)]" />
                <span>{activeSortLabel}</span>
                <ChevronDown
                  className={`h-3 w-3 text-[var(--color-text-muted)] transition-transform ${
                    sortOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {sortOpen && (
                <div className="absolute right-0 z-40 mt-2 w-36 rounded-2xl border border-[var(--skill-border-strong)] bg-[var(--skill-card-bg)] p-1 shadow-[0_18px_36px_-10px_rgba(20,20,19,0.22)]">
                  {sortOptions.map((opt) => {
                    const active = currentSort === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          updateParam({
                            sort: opt.value === "featured" ? null : opt.value,
                          });
                          setSortOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-1.5 text-xs transition-colors cursor-pointer ${
                          active
                            ? "bg-[var(--color-text-primary)] font-medium text-[var(--color-bg)]"
                            : "text-[var(--color-text-secondary)] hover:bg-[var(--skill-pill-bg)] hover:text-[var(--color-text-primary)]"
                        }`}
                      >
                        <span>{opt.label}</span>
                        {active && <Check className="h-3 w-3" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Only show quiet active filter chips when secondary filters or search are active */}
      {hasSecondaryChips && <SkillActiveFilters facets={facets} omitStage />}

      <div>{children}</div>
    </div>
  );
}
