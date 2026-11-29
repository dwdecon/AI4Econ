import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { getShowcaseArticle } from "@/components/landing/content";
import TagBadge from "@/components/shared/TagBadge";
import ArticleLayout from "@/components/shared/ArticleLayout";
import DetailLayout from "@/components/detail/DetailLayout";
import AuthorCredit from "@/components/detail/AuthorCredit";
import DataSafetyNotice from "@/components/detail/DataSafetyNotice";
import PromptVariablePlayground from "@/components/detail/PromptVariablePlayground";
import PromptInteractionClient from "@/components/detail/PromptInteractionClient";
import ToolCard, { type ToolCardItem } from "@/components/tool/ToolCard";
import CopyButton from "@/components/tool/CopyButton";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  fetchPromptById,
  fetchPromptComments,
  fetchRelatedPrompts,
} from "@/lib/prompts";
import {
  getResearchStageLabel,
  mapToResearchStage,
} from "@/lib/research-stages";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const isEn = locale === "en";

  const staticArticle = getShowcaseArticle(slug, locale);
  if (staticArticle) {
    return {
      title: staticArticle.title,
      description: staticArticle.description,
    };
  }

  const prompt = await fetchPromptById(slug);
  if (!prompt) {
    return {
      title: isEn ? "Prompt Not Found" : "提示词未找到",
    };
  }

  return {
    title: prompt.title,
    description:
      prompt.description ||
      prompt.content.slice(0, 140).replace(/\s+/g, " ").trim(),
  };
}

export default async function PromptDetailPage({ params }: PageProps) {
  const { locale, slug } = await params;
  const isEn = locale === "en";

  const staticArticle = getShowcaseArticle(slug, locale);
  if (staticArticle) {
    return (
      <ArticleLayout>
        <div className="mb-4 flex flex-wrap gap-2">
          {staticArticle.tags.map((tag) => (
            <TagBadge key={tag} tag={tag} />
          ))}
        </div>
        <h1 className="font-heading text-3xl font-bold tracking-tight text-[var(--foreground)]">
          {staticArticle.title}
        </h1>
        {staticArticle.description && (
          <p className="mt-3 text-base leading-relaxed text-[var(--muted-foreground)]">
            {staticArticle.description}
          </p>
        )}
        <div
          className="mt-6"
          dangerouslySetInnerHTML={{ __html: staticArticle.articleContent }}
        />
      </ArticleLayout>
    );
  }

  const prompt = await fetchPromptById(slug);
  if (!prompt) {
    notFound();
  }

  const [comments, relatedPrompts] = await Promise.all([
    fetchPromptComments(prompt.id),
    fetchRelatedPrompts(prompt.id, prompt.stage),
  ]);

  const stageLabel = getResearchStageLabel(prompt.stage, locale);
  const formattedDate = prompt.updatedAt
    ? new Date(prompt.updatedAt).toLocaleDateString(isEn ? "en-US" : "zh-CN", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "—";

  const relatedItems: ToolCardItem[] = relatedPrompts.map((item) => ({
    id: item.id,
    href: `/prompts/${item.id}`,
    kind: "prompt",
    title: item.title,
    englishSubtitle: item.subcategory || null,
    description:
      item.description ||
      item.content.slice(0, 110).replace(/[#*`\n]+/g, " ").trim(),
    stage: item.stage ?? mapToResearchStage(item.category, item.subcategory),
    featured: (item.likeCount ?? 0) > 0 || (item.downloadCount ?? 0) > 0,
    copyText: item.content,
  }));

  const breadcrumbs = [
    { label: isEn ? "Home" : "首页", href: "/" },
    { label: isEn ? "Prompts" : "提示词", href: "/prompts" },
    {
      label: stageLabel,
      href: `/prompts?category=${encodeURIComponent(prompt.stage)}`,
    },
    { label: prompt.title },
  ];

  const header = (
    <Card className="p-6 md:p-7">
      <div className="mb-3.5 flex flex-wrap items-center gap-2">
        <Badge variant="brand">{stageLabel}</Badge>
        <Badge
          variant="default"
          className="border-emerald-700/20 bg-emerald-600/10 text-emerald-800"
        >
          {isEn ? "Web Ready" : "免安装"}
        </Badge>
        {prompt.subcategory && (
          <Badge variant="muted">{prompt.subcategory}</Badge>
        )}
      </div>

      <h1 className="font-heading text-2xl font-bold leading-[1.22] tracking-[-0.02em] text-[var(--foreground)] md:text-[2rem]">
        {prompt.title}
      </h1>

      {prompt.description && (
        <p className="mt-3 text-[15px] leading-[1.7] text-[var(--muted-foreground)]">
          {prompt.description}
        </p>
      )}

      <div className="mt-5">
        <AuthorCredit
          id={prompt.author.id}
          name={prompt.author.name}
          avatar={prompt.author.avatar}
          hasProfile={prompt.author.hasProfile}
        />
      </div>
    </Card>
  );

  const sidebar = (
    <div className="space-y-4">
      <Card className="p-4">
        <p className="mb-2.5 text-xs font-semibold text-[var(--foreground)]">
          {isEn ? "Quick Copy" : "一键复制完整提示词"}
        </p>
        <CopyButton
          text={prompt.content}
          label={isEn ? "Copy Full Prompt" : "复制完整模板"}
          copiedLabel={isEn ? "Copied ✓" : "已复制 ✓"}
          variant="default"
          className="w-full justify-center"
        />
      </Card>

      <Card className="p-4">
        <h3 className="mb-3 text-sm font-semibold text-[var(--foreground)]">
          {isEn ? "Template Details" : "模板信息"}
        </h3>
        <dl className="space-y-3 text-xs">
          <div>
            <dt className="mb-1 text-[var(--muted-foreground)]">
              {isEn ? "Research Stage" : "研究阶段"}
            </dt>
            <dd>
              <Link
                href={`/prompts?category=${encodeURIComponent(prompt.stage)}`}
                className="font-medium text-[var(--brand)] hover:underline"
              >
                {stageLabel}
              </Link>
            </dd>
          </div>

          {prompt.tags.length > 0 && (
            <div>
              <dt className="mb-1.5 text-[var(--muted-foreground)]">
                {isEn ? "Tags" : "标签"}
              </dt>
              <dd className="flex flex-wrap gap-1.5">
                {prompt.tags.slice(0, 8).map((tag) => (
                  <Link
                    key={tag}
                    href={`/prompts?tag=${encodeURIComponent(tag)}`}
                    className="rounded-full border border-[var(--border)] bg-[var(--background)] px-2.5 py-0.5 text-[11px] text-[var(--muted-foreground)] transition-colors hover:border-[var(--brand-border)] hover:text-[var(--brand)]"
                  >
                    {tag}
                  </Link>
                ))}
              </dd>
            </div>
          )}

          <div>
            <dt className="mb-1 text-[var(--muted-foreground)]">
              {isEn ? "Last Updated" : "最近更新"}
            </dt>
            <dd className="text-[var(--foreground)]">{formattedDate}</dd>
          </div>
        </dl>
      </Card>
    </div>
  );

  return (
    <DetailLayout breadcrumbs={breadcrumbs} header={header} sidebar={sidebar}>
      <PromptVariablePlayground
        promptId={prompt.id}
        content={prompt.content}
        locale={locale}
      />

      <DataSafetyNotice stage={prompt.stage} locale={locale} />

      {relatedItems.length > 0 && (
        <section className="pt-2">
          <h2 className="font-heading mb-4 text-lg font-bold text-[var(--foreground)]">
            {isEn ? "Related Prompts" : "同阶段相关提示词"}
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedItems.map((item) => (
              <ToolCard key={item.id} item={item} locale={locale} />
            ))}
          </div>
        </section>
      )}

      <PromptInteractionClient
        promptId={prompt.id}
        comments={comments}
        initialLikeCount={prompt.likeCount}
        locale={locale}
      />
    </DetailLayout>
  );
}
