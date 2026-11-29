import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import PageShell from "@/components/layout/PageShell";
import Reveal from "@/components/shared/Reveal";
import { getAllTags, getBlogPosts } from "@/lib/blog-data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return locale === "en"
    ? {
        title: "Tag Index",
        description: "Browse EconAgora technical blog articles by topic, tool, or method.",
      }
    : {
        title: "标签索引",
        description: "按研究主题、计量方法与工具链浏览 EconAgora 技术专栏文章。",
      };
}

const copy = {
  zh: {
    label: "Tags",
    title: "标签索引",
    description:
      "按主题、工具、方法浏览 Blog 文章。点击标签查看所有相关文章。",
  },
  en: {
    label: "Tags",
    title: "Tag Index",
    description:
      "Browse blog articles by topic, tool, or method. Click a tag to see all related articles.",
  },
} as const;

export default async function TagsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = locale === "en" ? copy.en : copy.zh;

  const [tags, posts] = await Promise.all([
    getAllTags(locale),
    getBlogPosts(locale),
  ]);

  const tagCounts = new Map<string, number>();
  for (const tag of tags) {
    tagCounts.set(tag, 0);
  }
  for (const post of posts) {
    for (const tag of post.frontmatter.tags || []) {
      tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
    }
  }

  const sortedTags = Array.from(tagCounts.entries()).sort((a, b) => b[1] - a[1]);

  return (
    <PageShell className="pb-20">
      {/* Hero */}
      <Reveal threshold={0.12}>
        <section className="relative overflow-hidden rounded-[14px] border border-[var(--border)] bg-[var(--card)] px-8 py-14 shadow-[0_1px_0_rgba(0,0,0,0.04)] md:px-12 md:py-16">
          <div className="relative max-w-[720px]">
            <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">
              {t.label}
            </p>
            <h1 className="font-heading mt-4 text-[36px] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--foreground)] md:text-[48px]">
              {t.title}
            </h1>
            <p className="mt-5 max-w-[560px] text-[16px] leading-[1.75] text-[var(--muted-foreground)]">
              {t.description}
            </p>
          </div>
        </section>
      </Reveal>

      {/* Tag Cloud */}
      <section className="mt-14">
        <div className="flex flex-wrap gap-3">
          {sortedTags.map(([tag, count], index) => (
            <Reveal key={tag} delay={Math.min(index * 30, 300)} threshold={0.12}>
              <Link
                href={`/tags/${encodeURIComponent(tag)}`}
                className="group inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-[14px] text-[var(--foreground)] shadow-[0_1px_0_rgba(0,0,0,0.04)] transition-colors duration-150 hover:border-[var(--brand)] hover:bg-[var(--brand)] hover:text-[#f4f1ea]"
              >
                <span className="font-medium">{tag}</span>
                <span className="rounded-full bg-[var(--muted)] px-2 py-0.5 font-mono text-[11px] text-[var(--muted-foreground)] group-hover:bg-white/20 group-hover:text-white">
                  {count}
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
