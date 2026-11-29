"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowUpDown,
  ArrowUpRight,
  Layers,
  ListFilter,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { Link, useRouter } from "@/i18n/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Empty } from "@/components/ui/empty";
import { SegmentedTabs } from "@/components/ui/segmented-tabs";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import Pagination from "@/components/shared/Pagination";
import InstallButton from "@/components/tool/InstallButton";
import ToolCard, { type ToolCardItem } from "@/components/tool/ToolCard";
import { RESEARCH_STAGES } from "@/lib/research-stages";
import { FilterSidebar, type FilterGroup } from "./FilterSidebar";

export type LibrarySortOption = "featured" | "newest" | "popular";

export interface SuiteOverviewMeta {
  repo: string;
  title: string;
  affiliation?: string | null;
  summary?: string | null;
  count: number;
  externalUrl?: string | null;
  isReferenceUrl?: boolean;
  installPrompt?: string | null;
}

interface LibraryShellProps {
  kind: "prompt" | "skill" | "tool";
  basePath: "/prompts" | "/skills" | "/tools";
  title: string;
  subtitle: string;
  totalCount: number;
  currentPage: number;
  totalPages: number;
  queryString: string;
  searchPlaceholder?: string;
  filterGroups: FilterGroup[];
  suiteCatalog?: Record<string, SuiteOverviewMeta>;
  items: ToolCardItem[];
  loadError?: string | null;
  emptyTitle: string;
  emptyDescription?: string;
  locale: string;
}

export default function LibraryShell({
  kind,
  basePath,
  title,
  subtitle,
  totalCount,
  currentPage,
  totalPages,
  queryString,
  filterGroups,
  suiteCatalog,
  items,
  loadError,
  emptyTitle,
  emptyDescription,
  locale,
}: LibraryShellProps) {
  const isEn = locale === "en";
  const router = useRouter();
  const searchParams = useSearchParams();
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);
  const [mobileFilterOpen, setMobileFilterOpen] = React.useState(false);
  const [mobileSortOpen, setMobileSortOpen] = React.useState(false);
  const [isPending, startTransition] = React.useTransition();

  const searchSig = searchParams.toString();
  const [optimistic, setOptimistic] = React.useState<{
    sig: string;
    overrides: Record<string, string | null>;
  } | null>(null);

  const overrides =
    optimistic && optimistic.sig === searchSig ? optimistic.overrides : null;

  function readParam(key: string): string {
    if (overrides && Object.prototype.hasOwnProperty.call(overrides, key)) {
      return overrides[key] || "";
    }
    return searchParams.get(key) || "";
  }

  const currentSearch = readParam("search");
  const rawSort = readParam("sort") || "featured";
  const currentSort: LibrarySortOption =
    rawSort === "newest" ||
    rawSort === "popular" ||
    rawSort === "views" ||
    rawSort === "likes"
      ? rawSort === "views" || rawSort === "likes"
        ? "popular"
        : rawSort
      : "featured";

  const activeValues: Record<string, string> = {};
  for (const group of filterGroups) {
    activeValues[group.paramKey] = readParam(group.paramKey);
  }

  function updateParams(
    updates: Record<string, string | null>,
    resetPage = true,
  ) {
    setOptimistic((prev) => ({
      sig: searchSig,
      overrides: {
        ...(prev && prev.sig === searchSig ? prev.overrides : {}),
        ...updates,
      },
    }));

    const params = new URLSearchParams(searchParams.toString());
    if (overrides) {
      for (const [k, v] of Object.entries(overrides)) {
        if (v) params.set(k, v);
        else params.delete(k);
      }
    }
    for (const [k, v] of Object.entries(updates)) {
      if (v) params.set(k, v);
      else params.delete(k);
    }
    if (resetPage) params.delete("page");
    const q = params.toString();
    const y = window.scrollY;

    startTransition(() => {
      router.push(q ? `${basePath}?${q}` : basePath, { scroll: false });
      requestAnimationFrame(() => {
        window.scrollTo({ top: y, behavior: "instant" });
      });
    });
  }

  function clearAllFilters() {
    const clearMap: Record<string, string | null> = { search: null };
    for (const group of filterGroups) {
      clearMap[group.paramKey] = null;
    }
    setOptimistic({ sig: searchSig, overrides: clearMap });

    const params = new URLSearchParams();
    if (currentSort !== "featured") params.set("sort", currentSort);
    const q = params.toString();

    startTransition(() => {
      router.push(q ? `${basePath}?${q}` : basePath, { scroll: false });
    });
  }

  const activeChips: Array<{ key: string; label: string }> = [];
  if (currentSearch) {
    activeChips.push({
      key: "search",
      label: `${isEn ? "Search" : "关键词"}: ${currentSearch}`,
    });
  }
  for (const group of filterGroups) {
    const val = activeValues[group.paramKey];
    if (!val) continue;
    const matched = group.options.find((o) => o.value === val);
    activeChips.push({
      key: group.paramKey,
      label: matched ? matched.label : val,
    });
  }

  const activeRepo = activeValues.repo || "";
  const activeSuite =
    activeRepo && suiteCatalog ? suiteCatalog[activeRepo] ?? null : null;
  const visibleChips = activeSuite
    ? activeChips.filter((chip) => chip.key !== "repo")
    : activeChips;

  const sortOptions: Array<{ value: LibrarySortOption; label: string }> = isEn
    ? [
        { value: "featured", label: "Recommended" },
        { value: "newest", label: "Newest" },
        { value: "popular", label: "Popular" },
      ]
    : [
        { value: "featured", label: "推荐" },
        { value: "newest", label: "最新" },
        { value: "popular", label: "最热" },
      ];

  const siblingLink =
    kind === "prompt"
      ? { href: "/skills", label: isEn ? "Browse Skills" : "去技能库看看" }
      : kind === "skill"
        ? { href: "/prompts", label: isEn ? "Browse Prompts" : "去提示词库看看" }
        : { href: "/skills", label: isEn ? "Browse Skills" : "去技能库看看" };

  return (
    <div className="mx-auto w-full max-w-[1440px]">
      <div className="flex flex-col lg:flex-row lg:items-start">
        {/* Desktop Left Sidebar — restored original bordered sidebar with smooth collapse */}
        <div
          aria-hidden={sidebarCollapsed}
          className={`hidden shrink-0 overflow-hidden transition-[width,margin-right,opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:block ${
            sidebarCollapsed
              ? "w-0 border-r-0 mr-0 -translate-x-3 opacity-0 pointer-events-none"
              : "w-[228px] border-r border-[var(--border)] mr-8 translate-x-0 opacity-100"
          }`}
        >
          <FilterSidebar
            groups={filterGroups}
            activeValues={activeValues}
            onSelect={(key, val) => updateParams({ [key]: val })}
            onToggleCollapse={() => setSidebarCollapsed(true)}
            locale={locale}
          />
        </div>

        {/* Main Column */}
        <div className="min-w-0 flex-1">
          {/* Editorial Header — smooth inline collapsed filter trigger + sliding segmented control */}
          <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start">
              <div
                className={`hidden shrink-0 items-center transition-[width,margin-right,opacity,transform] duration-320 ease-[cubic-bezier(0.22,1,0.36,1)] lg:flex ${
                  sidebarCollapsed
                    ? "w-10 mr-3.5 scale-100 opacity-100"
                    : "w-0 mr-0 scale-75 opacity-0 pointer-events-none"
                }`}
              >
                <button
                  type="button"
                  tabIndex={sidebarCollapsed ? 0 : -1}
                  onClick={() => setSidebarCollapsed(false)}
                  title={isEn ? "Show filters" : "展开筛选栏"}
                  aria-label={isEn ? "Show filters" : "展开筛选栏"}
                  className="relative mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/[0.08] bg-[#fffefb] text-[var(--foreground)] shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-[border-color,background-color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-black/[0.18] hover:bg-white hover:shadow-[0_6px_16px_-4px_rgba(0,0,0,0.09)] active:scale-92 cursor-pointer"
                >
                  <ListFilter className="h-4 w-4 stroke-[1.8]" />
                  {activeChips.length > 0 && (
                    <span className="absolute top-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-[var(--background)] bg-[var(--brand)]" />
                  )}
                </button>
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="font-heading text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-[var(--foreground)] md:text-[30px]">
                    {title}
                  </h1>
                  <Badge
                    variant="muted"
                    className="rounded-full bg-black/[0.05] px-2.5 py-0.5 font-mono text-[11.5px] font-medium text-[var(--muted-foreground)] tabular-nums"
                  >
                    {totalCount} {isEn ? "items" : "个"}
                  </Badge>
                </div>
                <p className="mt-2 max-w-2xl text-[14px] leading-[1.6] text-[var(--muted-foreground)]">
                  {subtitle}
                </p>
              </div>
            </div>

            {/* Desktop Sliding Segmented Sort Tabs */}
            <div className="hidden sm:block">
              <SegmentedTabs
                options={sortOptions}
                value={currentSort}
                ariaLabel={isEn ? "Sort items" : "排序方式"}
                onChange={(val) =>
                  updateParams(
                    { sort: val === "featured" ? null : val },
                    false,
                  )
                }
              />
            </div>
          </header>

          {/* Mobile Controls (< lg) */}
          <div className="mb-6 flex items-center gap-2.5 lg:hidden">
            <Button
              variant="outline"
              size="sm"
              className="flex-1 justify-center"
              onClick={() => setMobileFilterOpen(true)}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>
                {isEn ? "Filters" : "筛选"}
                {activeChips.length > 0 ? ` · ${activeChips.length}` : ""}
              </span>
            </Button>

            <div className="relative flex-1">
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-center"
                onClick={() => setMobileSortOpen((s) => !s)}
              >
                <ArrowUpDown className="h-3.5 w-3.5" />
                <span>
                  {isEn ? "Sort: " : "排序："}
                  {sortOptions.find((o) => o.value === currentSort)?.label}
                </span>
              </Button>
              {mobileSortOpen && (
                <div className="animate-card-enter absolute right-0 z-30 mt-1.5 w-full rounded-[12px] border border-[var(--border)] bg-[var(--popover)] p-1 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.2)]">
                  {sortOptions.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        setMobileSortOpen(false);
                        updateParams(
                          { sort: opt.value === "featured" ? null : opt.value },
                          false,
                        );
                      }}
                      className={`block w-full rounded-[8px] px-3 py-2 text-left text-xs transition-colors ${
                        currentSort === opt.value
                          ? "bg-[var(--brand-soft)] font-semibold text-[var(--brand)]"
                          : "text-[var(--foreground)] hover:bg-[var(--accent)]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Curated Suite Overview Card — rendered when a suite is selected in left sidebar */}
          {activeSuite && (
            <section
              key={activeSuite.repo}
              aria-label={activeSuite.title}
              className="animate-card-enter mb-6 rounded-[14px] border border-[var(--border)] bg-[var(--card)] px-5 py-4 shadow-[0_1px_0_rgba(0,0,0,0.04)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex min-w-0 flex-wrap items-center gap-2 text-xs">
                  <span className="inline-flex items-center gap-1 rounded-[6px] bg-[var(--brand-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--brand)]">
                    <Layers className="h-3 w-3 shrink-0" />
                    <span>{isEn ? "Curated Suite" : "精选套件"}</span>
                  </span>
                  {activeSuite.affiliation && (
                    <span className="truncate font-medium text-[var(--muted-foreground)]">
                      {activeSuite.affiliation}
                    </span>
                  )}
                  <span className="font-mono text-[11px] text-[#8f8b83] tabular-nums">
                    ·{" "}
                    {isEn
                      ? `${activeSuite.count} ${activeSuite.count === 1 ? "skill" : "skills"}`
                      : `收录 ${activeSuite.count} 个技能`}
                  </span>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  {activeSuite.installPrompt && (
                    <InstallButton
                      copyText={activeSuite.installPrompt}
                      label={isEn ? "Install Suite" : "整套安装"}
                      copiedLabel={
                        isEn
                          ? "Copied, send to your Agent"
                          : "已复制，发给你的Agent"
                      }
                      hideToast
                      size="xs"
                      variant="brand"
                      className="h-[26px] border border-transparent bg-[var(--brand)] px-2.5 text-[11px] font-medium text-[#fafaf8] shadow-[0_2px_8px_-2px_rgba(31,58,95,0.32)] hover:bg-[#162b47]"
                    />
                  )}
                  {activeSuite.externalUrl && (
                    <a
                      href={activeSuite.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-[26px] items-center gap-1 rounded-full border border-black/[0.11] bg-[#fffefb] px-2.5 text-[11px] font-medium text-[var(--foreground)] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-colors hover:border-black/[0.22] hover:bg-white"
                    >
                      <span>
                        {activeSuite.isReferenceUrl
                          ? isEn
                            ? "Lecture Series"
                            : "讲座主页"
                          : isEn
                            ? "GitHub"
                            : "源仓库"}
                      </span>
                      <ArrowUpRight className="h-3 w-3 opacity-70" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => updateParams({ repo: null })}
                    className="inline-flex h-[26px] items-center gap-1 rounded-full border border-black/[0.09] bg-black/[0.025] px-2.5 text-[11px] font-medium text-[var(--muted-foreground)] transition-colors hover:border-black/[0.18] hover:bg-white hover:text-[var(--foreground)] cursor-pointer"
                  >
                    <span>{isEn ? "Exit suite" : "取消筛选"}</span>
                    <X className="h-3 w-3" />
                  </button>
                </div>
              </div>

              <h2 className="mt-2 text-[16px] font-semibold leading-[1.35] tracking-[-0.01em] text-[var(--foreground)]">
                {activeSuite.title}
              </h2>

              {activeSuite.summary && (
                <p className="mt-1 max-w-4xl text-[13.5px] leading-[1.62] text-[#4a4741]">
                  {activeSuite.summary}
                </p>
              )}
            </section>
          )}

          {/* Active Filter Chips — rendered for remaining active filters/search */}
          {visibleChips.length > 0 && (
            <div className="animate-card-enter mb-7 flex flex-wrap items-center gap-2">
              {visibleChips.map((chip) => (
                <button
                  key={`${chip.key}-${chip.label}`}
                  type="button"
                  onClick={() => updateParams({ [chip.key]: null })}
                  className="group/chip inline-flex h-7.5 items-center gap-1.5 rounded-full border border-black/[0.09] bg-[#fffefb] px-3 text-xs font-medium text-[var(--foreground)] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-[border-color,background-color,transform,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[1px] hover:border-black/25 hover:bg-white active:scale-96 cursor-pointer"
                >
                  <span>{chip.label}</span>
                  <X className="h-3 w-3 text-[var(--muted-foreground)] transition-colors group-hover/chip:text-[var(--foreground)]" />
                </button>
              ))}

              <button
                type="button"
                onClick={clearAllFilters}
                className="px-1.5 text-xs font-medium text-[var(--brand)] underline underline-offset-4 transition-opacity hover:opacity-75 cursor-pointer"
              >
                {isEn ? "Clear all" : "清除筛选"}
              </button>
            </div>
          )}

          {/* Grid or Empty / Load Error */}
          <div
            className={`transition-opacity duration-200 ease-out ${
              isPending ? "opacity-65" : "opacity-100"
            }`}
          >
            {loadError ? (
              <Empty
                title={isEn ? "Temporarily Unavailable" : "数据加载暂遇波动"}
                description={
                  isEn
                    ? "Service is momentarily unavailable. Please retry in a few seconds."
                    : "由于网络波动，内容暂未能加载，请稍后刷新页面重试。"
                }
              />
            ) : items.length === 0 ? (
              <Empty
                icon={<Search className="h-5 w-5" />}
                title={emptyTitle}
                description={
                  activeChips.length > 0
                    ? `${activeChips.map((c) => c.label).join(" + ")} ${
                        isEn ? "returned no matches." : "下暂时没有匹配内容。"
                      }`
                    : emptyDescription
                }
                actions={
                  <>
                    {activeChips.length > 0 && (
                      <Button
                        variant="default"
                        size="sm"
                        onClick={clearAllFilters}
                      >
                        {isEn ? "Clear filters" : "清除筛选"}
                      </Button>
                    )}
                    <Link
                      href={siblingLink.href}
                      className="inline-flex h-8 items-center rounded-full border border-[var(--input)] bg-[var(--card)] px-3.5 text-xs font-medium text-[var(--foreground)] transition-colors hover:bg-[#fffefb]"
                    >
                      {siblingLink.label}
                    </Link>
                  </>
                }
                footer={
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <span>
                      {isEn ? "Or browse by stage:" : "或者按研究阶段浏览："}
                    </span>
                    {RESEARCH_STAGES.map((stage) => (
                      <button
                        key={stage.key}
                        type="button"
                        onClick={() =>
                          updateParams({
                            category: stage.key,
                            tag: null,
                            platform: null,
                            repo: null,
                          })
                        }
                        className="text-[var(--brand)] underline-offset-3 hover:underline cursor-pointer"
                      >
                        {isEn ? stage.labelEn : stage.labelZh}
                      </button>
                    ))}
                  </div>
                }
              />
            ) : (
              <div
                className={`grid grid-cols-1 gap-6 sm:grid-cols-2 ${
                  sidebarCollapsed
                    ? "lg:grid-cols-3 xl:grid-cols-4"
                    : "xl:grid-cols-3"
                }`}
              >
                {items.map((item) => (
                  <ToolCard key={item.id} item={item} locale={locale} />
                ))}
              </div>
            )}
          </div>

          <div className="mt-14">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              basePath={basePath}
              queryString={queryString}
              locale={locale}
            />
          </div>
        </div>
      </div>

      {/* Mobile Bottom Sheet Filter Drawer */}
      <Sheet open={mobileFilterOpen} onOpenChange={setMobileFilterOpen}>
        <SheetContent side="bottom">
          <div className="mb-3 flex items-center justify-between pr-8">
            <h2 className="font-heading text-base font-bold text-[var(--foreground)]">
              {isEn ? "Filters" : "筛选"}
            </h2>
          </div>
          <FilterSidebar
            groups={filterGroups}
            activeValues={activeValues}
            onSelect={(key, val) => updateParams({ [key]: val })}
            locale={locale}
            inSheet
          />
          <div className="sticky bottom-0 mt-5 flex gap-2.5 border-t border-[var(--border)] bg-[var(--card)] pt-3">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => {
                clearAllFilters();
                setMobileFilterOpen(false);
              }}
            >
              {isEn ? "Reset" : "清除"}
            </Button>
            <Button
              variant="default"
              className="flex-1"
              onClick={() => setMobileFilterOpen(false)}
            >
              {isEn
                ? `View ${totalCount} results`
                : `查看 ${totalCount} 个结果`}
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
