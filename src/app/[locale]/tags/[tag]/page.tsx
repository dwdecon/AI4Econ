import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { ArrowLeft } from "lucide-react";
import PageShell from "@/components/layout/PageShell";
import Reveal from "@/components/shared/Reveal";
import BlogCard from "@/components/blog/BlogCard";
import { getPostsByTag, getAllTags } from "@/lib/blog-data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; tag: string }>;
}): Promise<Metadata> {
  const { locale, tag } = await params;
  const decoded = decodeURIComponent(tag);
  return {
    title: locale === "en" ? `Tag: ${decoded}` : `标签：${decoded}`,
  };
}

const copy = {
  zh: {
    back: "返回标签索引",
    articles: "篇文章",
    empty: "该标签下暂无已发布文章。",
  },
  en: {
    back: "Back to tags",
    articles: "articles",
    empty: "No published articles with this tag yet.",
  },
} as const;

export default async function TagDetailPage({
  params,
}: {
  params: Promise<{ locale: string; tag: string }>;
}) {
  const { locale, tag } = await params;
  const t = locale === "en" ? copy.en : copy.zh;

  const decodedTag = decodeURIComponent(tag);
  const posts = await getPostsByTag(decodedTag, locale);

  const allTags = await getAllTags(locale);
  if (!allTags.includes(decodedTag)) {
    notFound();
  }

  return (
    <PageShell className="pb-20">
      <Link
        href="/tags"
        className="inline-flex items-center gap-2 text-[14px] font-medium text-[var(--muted-foreground)] transition hover:text-[var(--foreground)]"
      >
        <ArrowLeft className="h-4 w-4" />
        {t.back}
      </Link>

      <Reveal threshold={0.12}>
        <header className="mt-10">
          <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">
            Tag
          </p>
          <h1 className="font-heading mt-3 text-[34px] font-bold leading-[1.18] tracking-[-0.02em] text-[var(--foreground)] md:text-[44px]">
            {decodedTag}
          </h1>
          <p className="mt-3 text-[15px] text-[var(--muted-foreground)]">
            {posts.length} {t.articles}
          </p>
        </header>
      </Reveal>

      <section className="mt-12">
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
