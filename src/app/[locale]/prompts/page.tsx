import type { Metadata } from "next";
import { Suspense } from "react";
import PageShell from "@/components/layout/PageShell";
import LibraryShell from "@/components/library/LibraryShell";
import type { FilterGroup } from "@/components/library/FilterSidebar";
import type { ToolCardItem } from "@/components/tool/ToolCard";
import { fetchPromptsLibrary } from "@/lib/prompts";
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
        title: "Prompt Library",
        description:
          "Web-ready research prompt templates for economics literature review, empirical analysis, writing, and peer review.",
      }
    : {
        title: "经济学提示词库",
        description:
          "免安装网页版提示词模板：支持填空直出，一键复制并跳转 DeepSeek、Kimi、Claude。",
      };
}

interface PageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function PromptsPage({ params, searchParams }: PageProps) {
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
  const featured = str("featured") === "1" || str("featured") === "true";

  const { prompts, total, totalPages, facets, loadError } =
    await fetchPromptsLibrary({
      page,
      category,
      subcategory,
      tag,
      search,
      sort,
      featured,
    });

  const cleanTags = facets.topTags.filter(
    (t) =>
      !REDUNDANT_STAGE_TAGS.has(t.tag.trim()) &&
      (!isEn || !CJK_RE.test(t.tag)),
  );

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

  const items: ToolCardItem[] = prompts.map((p) => {
    const rawSub = p.subcategory || null;
    const subtitle =
      rawSub && (!isEn || !CJK_RE.test(rawSub)) ? rawSub : null;

    return {
      id: p.id,
      href: `/prompts/${p.id}`,
      kind: "prompt",
      title: p.title,
      englishSubtitle: subtitle,
      description:
        p.description ||
        p.content.slice(0, 120).replace(/[#*`\n]+/g, " ").trim() ||
        (isEn
          ? "Structured research prompt template ready for direct web use."
          : "结构化科研提示词模板，打开即可填空复制使用。"),
      stage: p.stage ?? mapToResearchStage(p.category, p.subcategory),
      featured: (p.likeCount ?? 0) > 0,
      copyText: p.content,
    };
  });

  const qsParts: string[] = [];
  if (category) qsParts.push(`category=${encodeURIComponent(category)}`);
  if (subcategory)
    qsParts.push(`subcategory=${encodeURIComponent(subcategory)}`);
  if (tag) qsParts.push(`tag=${encodeURIComponent(tag)}`);
  if (search) qsParts.push(`search=${encodeURIComponent(search)}`);
  if (sort) qsParts.push(`sort=${encodeURIComponent(sort)}`);
  if (featured) qsParts.push("featured=1");
  const queryString = qsParts.join("&");

  return (
    <PageShell width="7xl" className="pb-20">
      <Suspense fallback={null}>
        <LibraryShell
          kind="prompt"
          basePath="/prompts"
          title={isEn ? "Prompt Library" : "提示词库"}
          subtitle={
            isEn
              ? "Web-ready interactive prompt templates with variable fill-in — copy and launch straight into DeepSeek, Kimi, or Claude."
              : "打开即用的网页版研究提示词：支持变量填空，复制直投 DeepSeek、Kimi 或 ChatGPT。"
          }
          totalCount={total}
          currentPage={page}
          totalPages={totalPages}
          queryString={queryString}
          filterGroups={filterGroups}
          items={items}
          loadError={loadError}
          emptyTitle={
            isEn ? "No matching prompts found" : "没有找到符合条件的提示词"
          }
          emptyDescription={
            isEn
              ? "Try switching research stages or clearing active tags."
              : "试试清除筛选条件，或按其他研究阶段浏览。"
          }
          locale={locale}
        />
      </Suspense>
    </PageShell>
  );
}
