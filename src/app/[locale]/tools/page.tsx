import type { Metadata } from "next";
import { Suspense } from "react";
import PageShell from "@/components/layout/PageShell";
import LibraryShell from "@/components/library/LibraryShell";
import type { FilterGroup } from "@/components/library/FilterSidebar";
import type { ToolCardItem } from "@/components/tool/ToolCard";
import { fetchToolsLibrary } from "@/lib/tools";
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

const CJK_RE = /[\u4e00-\u9fff]/;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return locale === "en"
    ? {
        title: "Open-Source Tools",
        description:
          "Curated MCP servers, econometric utilities, and replication tools for empirical researchers.",
      }
    : {
        title: "开源工具库",
        description:
          "面向经济学研究的开源软件、数据 API MCP 服务与论文复现配套工具。",
      };
}

interface PageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function ToolsPage({ params, searchParams }: PageProps) {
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

  const { tools, total, totalPages, facets, loadError } =
    await fetchToolsLibrary({
      page,
      category,
      subcategory,
      tag,
      search,
      sort,
    });

  const cleanTags = facets.topTags.filter(
    (t) =>
      !REDUNDANT_STAGE_TAGS.has(t.tag.trim()) &&
      (!isEn || !CJK_RE.test(t.tag)),
  );

  const filterGroups: FilterGroup[] = [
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

  const items: ToolCardItem[] = tools.map((tool) => {
    const rawSub = tool.subcategory || null;
    const subtitle =
      rawSub && (!isEn || !CJK_RE.test(rawSub)) ? rawSub : null;

    return {
      id: tool.id,
      href: `/tools/${tool.id}`,
      kind: "tool",
      title: tool.title,
      englishSubtitle: subtitle,
      description:
        tool.description ||
        (isEn
          ? "Open-source utility for economics research workflows."
          : "面向经济学研究流程的开源集成工具。"),
      stage: tool.stage ?? mapToResearchStage(tool.category, tool.subcategory),
      featured: (tool.likeCount ?? 0) > 0,
      platforms: tool.tags,
      externalUrl: tool.officialUrl,
    };
  });

  const qsParts: string[] = [];
  if (category) qsParts.push(`category=${encodeURIComponent(category)}`);
  if (subcategory)
    qsParts.push(`subcategory=${encodeURIComponent(subcategory)}`);
  if (tag) qsParts.push(`tag=${encodeURIComponent(tag)}`);
  if (search) qsParts.push(`search=${encodeURIComponent(search)}`);
  if (sort) qsParts.push(`sort=${encodeURIComponent(sort)}`);
  const queryString = qsParts.join("&");

  return (
    <PageShell width="7xl" className="pb-20">
      <Suspense fallback={null}>
        <LibraryShell
          kind="tool"
          basePath="/tools"
          title={isEn ? "Open-Source Tools" : "开源工具"}
          subtitle={
            isEn
              ? "MCP servers, data connectors, and replication packages curated for economists."
              : "收录面向经济与社科研究的开源工具、MCP 数据接口与复现环境套件。"
          }
          totalCount={total}
          currentPage={page}
          totalPages={totalPages}
          queryString={queryString}
          filterGroups={filterGroups}
          items={items}
          loadError={loadError}
          emptyTitle={
            isEn ? "No matching tools found" : "没有找到符合条件的开源工具"
          }
          emptyDescription={
            isEn
              ? "Try switching stages or clearing active filters."
              : "试试清除筛选条件，或前往技能库查看更多工作流。"
          }
          locale={locale}
        />
      </Suspense>
    </PageShell>
  );
}
