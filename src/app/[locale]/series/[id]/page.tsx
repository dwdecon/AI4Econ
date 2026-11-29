import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { ArrowLeft, BookOpen } from "lucide-react";
import PageShell from "@/components/layout/PageShell";
import Reveal from "@/components/shared/Reveal";
import BlogCard from "@/components/blog/BlogCard";
import {
  getSeriesById,
  getPostsBySeries,
} from "@/lib/blog-data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}): Promise<Metadata> {
  const { locale, id } = await params;
  const series = await getSeriesById(id);
  if (!series) {
    return { title: locale === "en" ? "Series Not Found" : "系列未找到" };
  }
  const isEn = locale === "en";
  return {
    title: isEn ? series.nameEn || series.name : series.name,
    description: isEn
      ? series.descriptionEn || series.description
      : series.description,
  };
}

const copy = {
  zh: {
    back: "返回系列首页",
    articles: "文章列表",
    empty: "该系列暂无已发布文章。",
    articleCount: "篇文章",
  },
  en: {
    back: "Back to series",
    articles: "Articles",
    empty: "No published articles in this series yet.",
    articleCount: "articles",
  },
} as const;

export default async function SeriesDetailPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  const t = locale === "en" ? copy.en : copy.zh;
  const isEn = locale === "en";

  const series = await getSeriesById(id);
  if (!series) {
    notFound();
  }

  const posts = await getPostsBySeries(id, locale);
  const name = isEn ? series.nameEn || series.name : series.name;
  const description = isEn
    ? series.descriptionEn || series.description
    : series.description;

  return (
    <PageShell className="pb-20">
      {/* Back */}
      <Link
        href="/series"
        className="inline-flex items-center gap-2 text-[14px] font-medium text-[var(--muted-foreground)] transition hover:text-[var(--foreground)]"
      >
        <ArrowLeft className="h-4 w-4" />
        {t.back}
      </Link>

      {/* Series Header */}
      <Reveal threshold={0.12}>
        <header className="relative mt-10 overflow-hidden rounded-[14px] border border-[var(--border)] bg-[var(--card)] px-8 py-12 shadow-[0_1px_0_rgba(0,0,0,0.04)] md:px-12 md:py-14">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.05]"
            style={{
              background: series.color
                ? `radial-gradient(circle at top right, ${series.color}, transparent 60%)`
                : "transparent",
            }}
          />
          <div className="relative">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[12px] text-[var(--muted-foreground)]">
              <span className="font-medium uppercase tracking-wide">Series</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="h-3.5 w-3.5" />
                {posts.length} {t.articleCount}
              </span>
            </div>
            <h1 className="font-heading mt-5 text-[34px] font-bold leading-[1.18] tracking-[-0.02em] text-[var(--foreground)] md:text-[44px]">
              {name}
            </h1>
            <p className="mt-5 max-w-[680px] text-[16.5px] leading-[1.7] text-[var(--muted-foreground)]">
              {description}
            </p>
          </div>
        </header>
      </Reveal>

      {/* Posts */}
      <section className="mt-14">
        <Reveal threshold={0.12}>
          <p className="mb-7 font-mono text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">
            {t.articles}
          </p>
        </Reveal>

        {posts.length === 0 ? (
          <Reveal threshold={0.12}>
            <p className="rounded-[14px] border border-[var(--border)] bg-[var(--card)] p-8 text-[15px] text-[var(--muted-foreground)]">
              {t.empty}
            </p>
          </Reveal>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, index) => (
              <Reveal
                key={post.frontmatter.slug}
                delay={Math.min(index * 60, 400)}
                threshold={0.12}
              >
                <BlogCard
                  slug={post.frontmatter.slug}
                  title={post.frontmatter.title}
                  excerpt={post.frontmatter.excerpt}
                  cover={post.frontmatter.cover}
                  category={post.frontmatter.category}
                  date={post.frontmatter.date}
                  readTime={post.frontmatter.readTime}
                  author={post.frontmatter.author}
                  locale={locale}
                />
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </PageShell>
  );
}
