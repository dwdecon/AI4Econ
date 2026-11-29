import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { getTranslations } from "next-intl/server";
import PageShell from "@/components/layout/PageShell";
import MarkdownRenderer from "@/components/shared/MarkdownRenderer";
import ToolCard, { type ToolCardItem } from "@/components/tool/ToolCard";
import ToolInteractionBar from "@/components/tools/ToolInteractionBar";
import ReadmeSection from "@/components/tools/ReadmeSection";
import ReadmeToc from "@/components/tools/ReadmeToc";
import ToolMetaCard from "@/components/tools/ToolMetaCard";
import ToolAgentInstallButton from "@/components/tools/ToolAgentInstallButton";
import AuthorCredit from "@/components/detail/AuthorCredit";
import DataSafetyNotice from "@/components/detail/DataSafetyNotice";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { fetchToolById, fetchRelatedTools } from "@/lib/tools";
import { extractToc } from "@/lib/readme";
import {
  getResearchStageLabel,
  mapToResearchStage,
} from "@/lib/research-stages";

interface PageProps {
  params: Promise<{ locale: string; slug: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

const GENERIC_PLACEHOLDER_DESC = "研究工具，提升你的工作效率。";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug: slugParts } = await params;
  const slug = Array.isArray(slugParts) ? slugParts.join("/") : slugParts;
  const tool = await fetchToolById(slug);
  if (!tool) {
    return { title: locale === "en" ? "Tool Not Found" : "开源工具未找到" };
  }
  const cleanDesc =
    tool.description && tool.description !== GENERIC_PLACEHOLDER_DESC
      ? tool.description
      : locale === "en"
        ? "Open-source research utility curated on EconAgora."
        : "EconAgora 收录的经济学研究开源工具与集成扩展。";
  return {
    title: tool.title,
    description: cleanDesc,
  };
}

export default async function ToolDetailPage({ params, searchParams }: PageProps) {
  const { locale, slug: slugParts } = await params;
  const slug = Array.isArray(slugParts) ? slugParts.join("/") : slugParts;
  const isEn = locale === "en";
  const resolvedSearchParams = await searchParams;
  const expandParam = resolvedSearchParams.expand;
  const isExpanded = Array.isArray(expandParam) ? expandParam[0] === "1" : expandParam === "1";

  const expandSp = new URLSearchParams();
  const collapseSp = new URLSearchParams();
  for (const [key, value] of Object.entries(resolvedSearchParams)) {
    if (value !== undefined) {
      if (Array.isArray(value)) {
        value.forEach((v) => expandSp.append(key, v));
        value.forEach((v) => collapseSp.append(key, v));
      } else {
        expandSp.set(key, value);
        collapseSp.set(key, value);
      }
    }
  }
  expandSp.set("expand", "1");
  collapseSp.delete("expand");
  const expandHref = `?${expandSp.toString()}`;
  const collapseHref = collapseSp.toString() ? `?${collapseSp.toString()}` : "";

  const t = await getTranslations("tools.detail");

  const tool = await fetchToolById(slug);
  if (!tool) notFound();

  const relatedTools = await fetchRelatedTools(slug, tool.category);

  const stage = mapToResearchStage(tool.category, tool.subcategory);
  const stageLabel = getResearchStageLabel(stage, locale);
  const cleanDescription =
    tool.description && tool.description.trim() !== GENERIC_PLACEHOLDER_DESC
      ? tool.description
      : null;

  const hasPublicAuthorProfile = Boolean(
    tool.author?.id &&
      tool.author.id !== "null" &&
      tool.author.id !== "undefined" &&
      tool.author.id !== "imported" &&
      tool.author.name !== "Unknown" &&
      tool.author.name !== "Open Source",
  );

  const tocItems = tool.readmeContent ? extractToc(tool.readmeContent) : [];
  const hasReadme = !!tool.readmeContent;
  const hasQuickStart = !!tool.quickStart;
  const hasIntegration = !!tool.integrationGuide;

  const metaLabels = {
    about: t("about"),
    author: t("author"),
    published: t("published"),
    category: t("category"),
    links: t("links"),
    officialWebsite: t("officialWebsite"),
    documentation: t("documentation"),
  };

  const relatedItems: ToolCardItem[] = relatedTools.map((rel) => ({
    id: rel.id,
    href: `/tools/${rel.id}`,
    kind: "tool",
    title: rel.title,
    englishSubtitle: rel.subcategory || rel.category,
    description:
      rel.description && rel.description.trim() !== GENERIC_PLACEHOLDER_DESC
        ? rel.description
        : isEn
          ? "Open-source utility for economics research workflows."
          : "面向经济学研究流程的开源集成工具。",
    stage: mapToResearchStage(rel.category, rel.subcategory),
    featured: (rel.likeCount ?? 0) > 0,
    platforms: rel.tags,
    externalUrl: rel.officialUrl,
  }));

  return (
    <PageShell width="7xl" className="pb-20">
      <div className="mb-6">
        <Breadcrumb
          items={[
            { label: isEn ? "Home" : "首页", href: "/" },
            { label: isEn ? "Open-Source Tools" : "开源工具", href: "/tools" },
            {
              label: stageLabel,
              href: `/tools?category=${encodeURIComponent(stage)}`,
            },
            { label: tool.title },
          ]}
        />
      </div>

      <article>
        <header className="mb-6">
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="inline-flex items-center rounded-full border border-[var(--brand-border)] bg-[var(--brand-soft)] px-3 py-1 text-xs font-semibold text-[var(--brand)]">
              {stageLabel}
            </span>
            <span className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--card)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--muted-foreground)]">
              {isEn ? "Installable" : "需安装"}
            </span>
            {(tool.tags || [])
              .filter((tag) => tag !== tool.category)
              .slice(0, 4)
              .map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[var(--border)] bg-[var(--card)] px-2.5 py-0.5 text-xs font-medium text-[var(--muted-foreground)]"
                >
                  {tag}
                </span>
              ))}
          </div>

          <h1 className="font-heading text-3xl md:text-4xl font-bold tracking-tight text-[var(--color-text-primary)]">
            {tool.title}
          </h1>

          {cleanDescription && (
            <p className="mt-3.5 text-base leading-[1.7] text-[var(--color-text-secondary)]">
              {cleanDescription}
            </p>
          )}

          <div className="mt-5">
            <AuthorCredit
              id={tool.author?.id}
              name={tool.author?.name || "EconAgora"}
              avatar={tool.author?.avatar}
              hasProfile={hasPublicAuthorProfile}
            />
          </div>

          <div className="xl:hidden">
            <ToolInteractionBar
              toolId={tool.id}
              initialLikeCount={tool.likeCount}
              initialViewCount={tool.viewCount}
              locale={locale}
            />
          </div>
        </header>

        <DataSafetyNotice stage={stage} locale={locale} />

        {/* Narrow / medium screen quick install only (About hidden to save space) */}
        <div className="mt-6 xl:hidden">
          <ToolAgentInstallButton
            toolTitle={tool.title}
            officialUrl={tool.officialUrl}
            quickStart={tool.quickStart}
            locale={locale}
          />
        </div>

        <div className="mt-6 flex gap-6 xl:gap-8">
          {tocItems.length > 0 && (
            <aside className="hidden lg:block flex-shrink-0 w-[130px] xl:w-[150px]">
              <div className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto toc-scroll">
                <ReadmeToc items={tocItems} label={t("toc")} />
              </div>
            </aside>
          )}

          <div className="flex-1 min-w-0">
            {hasReadme ? (
              <ReadmeSection
                content={tool.readmeContent!}
                isExpanded={isExpanded}
                readmeLabel={t("readmeLabel")}
                expandLabel={t("expand")}
                collapseLabel={t("collapse")}
                tocItems={tocItems}
                expandHref={expandHref}
                collapseHref={collapseHref}
              />
            ) : hasQuickStart ? (
              <section className="mb-12">
                <h2 className="font-heading text-xl font-bold text-[var(--color-text-primary)] mb-4">
                  {t("quickStart")}
                </h2>
                <div className="rounded-[14px] border border-[var(--border)] bg-[var(--card)] p-6 shadow-[0_1px_0_rgba(0,0,0,0.04)]">
                  <MarkdownRenderer content={tool.quickStart!} />
                </div>
              </section>
            ) : hasIntegration ? (
              <section className="mb-12">
                <h2 className="font-heading text-xl font-bold text-[var(--color-text-primary)] mb-4">
                  {t("integration")}
                </h2>
                <div className="rounded-[14px] border border-[var(--border)] bg-[var(--card)] p-6 shadow-[0_1px_0_rgba(0,0,0,0.04)]">
                  <MarkdownRenderer content={tool.integrationGuide!} />
                </div>
              </section>
            ) : (
              <div className="rounded-[14px] border border-[var(--border)] bg-[var(--card)] p-8 text-center shadow-[0_1px_0_rgba(0,0,0,0.04)]">
                <p className="text-[var(--color-text-secondary)]">{t("noGuide")}</p>
                {tool.officialUrl && (
                  <a
                    href={tool.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-4 rounded-full border border-[var(--border)] bg-[var(--card)] px-5 py-2 text-sm font-medium text-[var(--foreground)] hover:border-black/25 transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" />
                    {metaLabels.officialWebsite}
                  </a>
                )}
              </div>
            )}

          </div>

          <aside className="hidden xl:block flex-shrink-0 w-[240px]">
            <div className="sticky top-24 space-y-4">
              <ToolAgentInstallButton
                toolTitle={tool.title}
                officialUrl={tool.officialUrl}
                quickStart={tool.quickStart}
                locale={locale}
              />
              <ToolMetaCard
                author={tool.author}
                createdAt={tool.createdAt}
                category={stageLabel}
                officialUrl={tool.officialUrl}
                docsUrl={tool.docsUrl}
                locale={locale}
                labels={metaLabels}
              />
              <ToolInteractionBar
                toolId={tool.id}
                initialLikeCount={tool.likeCount}
                initialViewCount={tool.viewCount}
                locale={locale}
              />
            </div>
          </aside>
        </div>

        {relatedItems.length > 0 && (
          <section className="mt-16">
            <h2 className="font-heading text-xl font-bold text-[var(--color-text-primary)] mb-6">
              {t("related")}
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedItems.map((item) => (
                <ToolCard key={item.id} item={item} locale={locale} />
              ))}
            </div>
          </section>
        )}
      </article>
    </PageShell>
  );
}
