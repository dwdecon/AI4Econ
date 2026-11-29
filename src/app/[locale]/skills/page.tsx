import type { Metadata } from "next";
import { Suspense } from "react";
import PageShell from "@/components/layout/PageShell";
import LibraryShell, {
  type SuiteOverviewMeta,
} from "@/components/library/LibraryShell";
import type { FilterGroup } from "@/components/library/FilterSidebar";
import type { ToolCardItem } from "@/components/tool/ToolCard";
import { resolveSkillPrimaryBrand } from "@/components/skills/SkillBrandIcon";
import { fetchSkills } from "@/lib/skills";
import {
  buildAgentImportPrompt,
  buildSuiteAgentImportPrompt,
  enrichSkillForDisplay,
  extractSkillArtifact,
  getSkillPackInfo,
  getSkillSlug,
  isFlagshipSkill,
  localizeSubcategory,
} from "@/lib/skill-presenters";
import { mapToResearchStage, RESEARCH_STAGES } from "@/lib/research-stages";

const REDUNDANT_STAGE_TAGS = new Set([
  "选题",
  "文献",
  "理论",
  "理论与结构",
  "理论建模",
  "结构模型",
  "数据",
  "分析",
  "实证分析",
  "写作",
  "评审",
  "审稿",
  "投稿",
  "投稿与审稿",
  "展示",
  "综合",
  "其他",
  "科研",
]);

const REDUNDANT_AGENT_TAGS = new Set([
  "claude code",
  "codex",
  "cursor",
  "gemini cli",
  "windsurf",
  "cline",
  "github copilot",
]);

const CJK_RE = /[\u4e00-\u9fff]/;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return locale === "en"
    ? {
        title: "Skills Library",
        description:
          "Executable SKILL.md workflows for Claude Code, Codex, and Cursor across seven economics research stages.",
      }
    : {
        title: "经济学 AI 技能库",
        description:
          "装进 Claude Code、Codex、Cursor 后一键调用的经济学研究工作流，覆盖选题、文献、理论与结构、数据、实证分析、写作与投稿审稿。",
      };
}

interface PageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function SkillsPage({ params, searchParams }: PageProps) {
  const { locale } = await params;
  const resolvedSearchParams = await searchParams;
  const isEn = locale === "en";

  const str = (key: string) =>
    typeof resolvedSearchParams[key] === "string"
      ? (resolvedSearchParams[key] as string)
      : "";

  const page = Math.max(1, parseInt(str("page") || "1", 10) || 1);
  const category = str("category");
  const subcategory = str("subcategory");
  const tag = str("tag");
  const search = str("search");
  const sort = str("sort");
  const repo = str("repo");
  const platform = str("platform");
  const featured = str("featured") === "1" || str("featured") === "true";

  const { skills, totalPages, total, facets, loadError } = await fetchSkills({
    page,
    category,
    subcategory,
    tag,
    search,
    sort,
    repo,
    platform,
    featured,
  });

  const cleanTags = facets.topTags.filter((t) => {
    const trimmed = t.tag.trim();
    return (
      !REDUNDANT_STAGE_TAGS.has(trimmed) &&
      !REDUNDANT_AGENT_TAGS.has(trimmed.toLowerCase()) &&
      (!isEn || !CJK_RE.test(trimmed))
    );
  });

  const filterGroups: FilterGroup[] = [
    ...(facets.featuredCount > 0
      ? [
          {
            id: "featured",
            title: isEn ? "Curated" : "推荐",
            paramKey: "featured",
            options: [
              {
                value: "1",
                label: isEn ? "Editorial Picks" : "编辑精选",
                count: facets.featuredCount,
              },
            ],
          },
        ]
      : []),
    {
      id: "stage",
      title: isEn ? "Research Stage" : "研究阶段",
      paramKey: "category",
      includeAllOption: true,
      allLabel: isEn ? "All Stages" : "全部",
      allCount: facets.totalPublished,
      options: RESEARCH_STAGES.map((stage) => ({
        value: stage.key,
        label: isEn ? stage.labelEn : stage.labelZh,
        badgePrefix: stage.index,
        count: facets.stageCounts[stage.key] ?? 0,
      })),
    },
    ...(facets.repos.length > 0
      ? [
          {
            id: "repo",
            title: isEn ? "Curated Suites" : "精选套件",
            paramKey: "repo",
            collapsibleLimit: 6,
            options: facets.repos.map((r) => ({
              value: r.repo,
              label: isEn ? r.labelEn : r.labelZh,
              count: r.count,
            })),
          },
        ]
      : []),
    ...(cleanTags.length >= 2
      ? [
          {
            id: "tag",
            title: isEn ? "Topics" : "常用标签",
            paramKey: "tag",
            collapsibleLimit: 5,
            options: cleanTags.map((t) => ({
              value: t.tag,
              label: t.tag,
              count: t.count,
            })),
          },
        ]
      : []),
  ];

  const suiteCatalog: Record<string, SuiteOverviewMeta> = {};
  for (const r of facets.repos) {
    const pack = getSkillPackInfo(r.repo);
    const isInternal = r.repo.startsWith("econagora/");
    suiteCatalog[r.repo] = {
      repo: r.repo,
      title: isEn ? r.labelEn : r.labelZh,
      affiliation: pack
        ? isEn
          ? pack.affiliationEn || pack.authorName
          : pack.affiliationZh || pack.authorName
        : null,
      summary: pack ? (isEn ? pack.summaryEn : pack.summaryZh) ?? null : null,
      count: r.count,
      externalUrl: isInternal
        ? pack?.referenceUrl ?? null
        : `https://github.com/${r.repo}`,
      isReferenceUrl: isInternal,
      installPrompt: pack
        ? buildSuiteAgentImportPrompt(r.repo, pack, locale)
        : null,
    };
  }

  const items: ToolCardItem[] = skills.map((skill) => {
    const enriched = enrichSkillForDisplay(skill, skill.packCount ?? 0);
    const artifact = extractSkillArtifact(enriched, locale);
    const slug = getSkillSlug(enriched);
    const agentPrompt = buildAgentImportPrompt(enriched, locale);
    const stage = mapToResearchStage(enriched.category, enriched.subcategory);
    const title = isEn ? enriched.title : enriched.titleZh || enriched.title;
    const englishSubtitle = enriched.commandSlug || slug;
    const description =
      (isEn
        ? enriched.description
        : enriched.descriptionZh || enriched.description) ||
      (isEn
        ? "Reusable academic research workflow skill."
        : "可复用的学术研究工作流技能。");
    const sourceLabel = isEn
      ? enriched.packShortLabel || enriched.packLabelEn
      : enriched.packShortLabel || enriched.packLabelZh;

    return {
      id: enriched.id,
      href: `/skills/${enriched.id}`,
      kind: "skill",
      title,
      englishSubtitle,
      description,
      stage,
      subcategoryLabel: localizeSubcategory(enriched.subcategory, locale),
      sourceLabel,
      featured: isFlagshipSkill(enriched),
      platforms:
        enriched.platforms.length > 0 ? enriched.platforms : enriched.tags,
      primaryBrand: resolveSkillPrimaryBrand({
        id: enriched.id,
        title,
        platforms: enriched.platforms,
        tags: enriched.tags,
        subcategory: enriched.subcategory,
      }),
      curatedArtifact: artifact,
      installCommand: agentPrompt,
    };
  });

  const qsParts: string[] = [];
  if (category) qsParts.push(`category=${encodeURIComponent(category)}`);
  if (subcategory)
    qsParts.push(`subcategory=${encodeURIComponent(subcategory)}`);
  if (tag) qsParts.push(`tag=${encodeURIComponent(tag)}`);
  if (search) qsParts.push(`search=${encodeURIComponent(search)}`);
  if (sort) qsParts.push(`sort=${encodeURIComponent(sort)}`);
  if (repo) qsParts.push(`repo=${encodeURIComponent(repo)}`);
  if (platform) qsParts.push(`platform=${encodeURIComponent(platform)}`);
  if (featured) qsParts.push("featured=1");
  const queryString = qsParts.join("&");

  return (
    <PageShell width="7xl" className="pb-20">
      <Suspense fallback={null}>
        <LibraryShell
          kind="skill"
          basePath="/skills"
          title={isEn ? "Skills Library" : "技能库"}
          subtitle={
            isEn
              ? "Executable SKILL.md workflows ready for Claude Code, Codex, and Cursor across seven research stages."
              : "装进 Claude Code、Codex、Cursor 后，用一句话调用的经济学研究工作流。"
          }
          totalCount={total}
          currentPage={page}
          totalPages={totalPages}
          queryString={queryString}
          filterGroups={filterGroups}
          suiteCatalog={suiteCatalog}
          items={items}
          loadError={loadError}
          emptyTitle={
            isEn ? "No matching skills found" : "没有找到符合条件的技能"
          }
          emptyDescription={
            isEn
              ? "Try switching research stages or broadening your query."
              : "试试更换关键词，或按研究阶段浏览全部技能。"
          }
          locale={locale}
        />
      </Suspense>
    </PageShell>
  );
}
