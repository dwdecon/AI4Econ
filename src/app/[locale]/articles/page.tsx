import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { ArrowLeft } from "lucide-react";
import PageShell from "@/components/layout/PageShell";
import Reveal from "@/components/shared/Reveal";
import BlogCard from "@/components/blog/BlogCard";
import { getBlogPosts } from "@/lib/blog-data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return locale === "en"
    ? {
        title: "All Articles",
        description:
          "Browse all EconAgora technical column articles on economics workflows, causal inference, and agent setups.",
      }
    : {
        title: "全部技术文章",
        description:
          "浏览 EconAgora 所有技术专栏文章，涵盖 AI Agent 科研配置、实证复现与因果推断审计。",
      };
}

const copy = {
  zh: {
    label: "Blog",
    title: "全部文章",
    description: "浏览所有技术专栏文章，从 AI Agent 设置到因果推断审计。",
    backToBlog: "返回 Blog 首页",
    allLabel: "全部文章",
  },
  en: {
    label: "Blog",
    title: "All Articles",
    description:
      "Browse all technical column articles, from AI Agent setup to causal inference auditing.",
    backToBlog: "Back to Blog",
    allLabel: "All Articles",
  },
} as const;

export default async function ArticlesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = locale === "en" ? copy.en : copy.zh;

  const filePosts = await getBlogPosts(locale);

  const allPosts = filePosts
    .map((post) => ({
      slug: post.frontmatter.slug,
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
      viewCount: 0,
      likeCount: 0,
    }))
    .sort((a, b) => (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0));

  return (
    <PageShell className="pb-20">
      {/* Header */}
      <Reveal threshold={0.12}>
        <section className="relative overflow-hidden rounded-[14px] border border-[var(--border)] bg-[var(--card)] px-8 py-14 shadow-[0_1px_0_rgba(0,0,0,0.04)] md:px-12 md:py-16">
          <div className="relative">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--muted-foreground)] transition hover:text-[var(--foreground)]"
            >
              <ArrowLeft className="h-4 w-4" />
              {t.backToBlog}
            </Link>
            <h1 className="font-heading mt-6 text-[36px] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--foreground)] md:text-[48px]">
              {t.title}
            </h1>
            <p className="mt-5 max-w-[560px] text-[16px] leading-[1.75] text-[var(--muted-foreground)]">
              {t.description}
            </p>
          </div>
        </section>
      </Reveal>

      {/* Posts Grid */}
      <section className="mt-14">
        <Reveal threshold={0.12}>
          <div className="mb-8 flex items-end justify-between">
            <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">
              {t.allLabel}
              <span className="ml-2 text-[var(--foreground)]">
                ({allPosts.length})
              </span>
            </p>
          </div>
        </Reveal>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {allPosts.map((post, index) => (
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
