import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import PageShell from "@/components/layout/PageShell";
import Reveal from "@/components/shared/Reveal";
import BlogCard from "@/components/blog/BlogCard";
import BlogFeatured from "@/components/blog/BlogFeatured";
import SeriesCard from "@/components/blog/SeriesCard";
import { getBlogPosts, getSeriesDefinitions } from "@/lib/blog-data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return locale === "en"
    ? {
        title: "Blog & Notes",
        description:
          "Technical notes on economics workflows, replication engineering, causal inference auditing, and research agents.",
      }
    : {
        title: "技术专栏",
        description:
          "面向经济学与社科研究者的 AI 科研工作流、复现工程、因果推断审计与智能体设计专栏。",
      };
}

const copy = {
  zh: {
    label: "Blog",
    title: "经济学与 AI 的技术专栏",
    description:
      "像翻书一样浏览研究工作流、复现工程、因果推断审计和 agent 系统设计。内容按主线系列组织，持续更新实操方法论。",
    seriesLabel: "专栏系列",
    featuredLabel: "精选文章",
    latestLabel: "最新文章",
    allLabel: "全部文章",
    allSeriesLabel: "全部系列",
    readMore: "阅读更多",
  },
  en: {
    label: "Blog",
    title: "Technical Notes on Economics × AI",
    description:
      "Browse research workflows, replication engineering, causal inference auditing, and agent system design organized into structured series.",
    seriesLabel: "Research Series",
    featuredLabel: "Featured",
    latestLabel: "Latest",
    allLabel: "All Articles",
    allSeriesLabel: "All Series",
    readMore: "Read more",
  },
} as const;

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = locale === "en" ? copy.en : copy.zh;

  const [filePosts, rawSeries] = await Promise.all([
    getBlogPosts(locale),
    getSeriesDefinitions(),
  ]);

  const allPosts = filePosts
    .map((post) => ({
      slug: post.frontmatter.slug,
      series: post.frontmatter.series,
      title: post.frontmatter.title,
      excerpt: post.frontmatter.excerpt,
      content: post.content,
      cover: post.frontmatter.cover || post.frontmatter.illustration || "",
      category: post.frontmatter.category,
      date: post.frontmatter.date,
      readTime: post.frontmatter.readTime,
      tags: post.frontmatter.tags,
      author: post.frontmatter.author,
      authorRole: post.frontmatter.authorRole,
      issue: post.frontmatter.issue,
      status: post.frontmatter.status || "published",
      featured: post.frontmatter.featured || false,
      viewCount: 0,
      likeCount: 0,
    }))
    .sort((a, b) => (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0));

  const series = rawSeries.filter((s) => allPosts.some((p) => p.series === s.id));

  const featured =
    allPosts.find((p) => p.status === "published" && p.featured) || allPosts[0];
  const regularPosts = allPosts.filter((p) => p.slug !== featured?.slug);

  return (
    <PageShell className="pb-20">
      {/* Hero Section */}
      <Reveal threshold={0.12}>
        <section className="relative overflow-hidden rounded-[14px] border border-[var(--border)] bg-[var(--card)] px-8 py-14 shadow-[0_1px_0_rgba(0,0,0,0.04)] md:px-12 md:py-16">
          <div className="relative max-w-[720px]">
            <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">
              {t.label}
            </p>
            <h1 className="font-heading mt-4 text-[36px] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--foreground)] md:text-[48px]">
              {t.title}
            </h1>
            <p className="mt-5 max-w-[600px] text-[16px] leading-[1.75] text-[var(--muted-foreground)]">
              {t.description}
            </p>
          </div>
        </section>
      </Reveal>

      {/* Series Grid */}
      {series.length > 0 && (
        <section className="mt-14">
          <Reveal threshold={0.12}>
            <div className="mb-7 flex items-end justify-between">
              <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">
                {t.seriesLabel}
              </p>
              <Link
                href="/series"
                className="inline-flex items-center gap-1 text-[13.5px] font-medium text-[var(--muted-foreground)] transition hover:text-[var(--foreground)]"
              >
                {t.allSeriesLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {series.map((s, index) => (
              <Reveal
                key={s.id}
                delay={Math.min(index * 80, 400)}
                threshold={0.12}
              >
                <SeriesCard
                  id={s.id}
                  name={s.name}
                  nameEn={s.nameEn}
                  description={s.description}
                  descriptionEn={s.descriptionEn}
                  cover={s.cover}
                  color={s.color}
                  locale={locale}
                />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Featured Post */}
      {featured && (
        <section className="mt-16">
          <Reveal threshold={0.12}>
            <p className="mb-6 font-mono text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">
              {t.featuredLabel}
            </p>
          </Reveal>
          <Reveal delay={80} threshold={0.12}>
            <BlogFeatured
              slug={featured.slug}
              title={featured.title}
              excerpt={featured.excerpt}
              cover={featured.cover}
              category={featured.category}
              date={featured.date}
              readTime={featured.readTime}
              author={featured.author}
              locale={locale}
            />
          </Reveal>
        </section>
      )}

      {/* Latest Posts Grid */}
      <section className="mt-16">
        <Reveal threshold={0.12}>
          <div className="mb-7 flex items-end justify-between">
            <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">
              {t.latestLabel}
            </p>
            {regularPosts.length > 6 && (
              <Link
                href="/articles"
                className="inline-flex items-center gap-1 text-[13.5px] font-medium text-[var(--muted-foreground)] transition hover:text-[var(--foreground)]"
              >
                {t.allLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        </Reveal>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {regularPosts.slice(0, 6).map((post, index) => (
            <Reveal
              key={post.slug}
              delay={Math.min(index * 60, 400)}
              threshold={0.12}
            >
              <BlogCard
                slug={post.slug}
                title={post.title}
                excerpt={post.excerpt}
                cover={post.cover}
                category={post.category}
                date={post.date}
                readTime={post.readTime}
                author={post.author}
                locale={locale}
              />
            </Reveal>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
