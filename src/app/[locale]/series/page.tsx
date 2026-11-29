import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { ArrowRight } from "lucide-react";
import PageShell from "@/components/layout/PageShell";
import Reveal from "@/components/shared/Reveal";
import { getBlogPosts, getSeriesDefinitions } from "@/lib/blog-data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return locale === "en"
    ? {
        title: "Columns & Series",
        description:
          "Structured EconAgora series covering AI research workflows, paper replication, and empirical engineering.",
      }
    : {
        title: "专栏与系列",
        description:
          "EconAgora 按研究主题组织的技术系列：AI 科研最佳实践、论文复现工程与最新研究动态。",
      };
}

const copy = {
  zh: {
    label: "Series",
    title: "专栏与系列",
    description:
      "EconAgora 的内容按研究主题组织为系统化专栏。每个系列都是可追踪、可复用的经济学 AI 方法论资产。",
    allArticles: "查看系列",
    articleCount: "篇文章",
  },
  en: {
    label: "Series",
    title: "Columns & Series",
    description:
      "EconAgora content is organized into structured research tracks — traceable and reusable assets for empirical workflows.",
    allArticles: "View series",
    articleCount: "articles",
  },
} as const;

export default async function SeriesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = locale === "en" ? copy.en : copy.zh;
  const isEn = locale === "en";

  const [rawSeries, posts] = await Promise.all([
    getSeriesDefinitions(),
    getBlogPosts(locale),
  ]);

  const seriesCounts = new Map<string, number>();
  for (const post of posts) {
    if (post.frontmatter.series) {
      seriesCounts.set(
        post.frontmatter.series,
        (seriesCounts.get(post.frontmatter.series) ?? 0) + 1,
      );
    }
  }

  const series = rawSeries.filter((s) => (seriesCounts.get(s.id) ?? 0) > 0);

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

      {/* Series Grid */}
      <section className="mt-14">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {series.map((s, index) => {
            const count = seriesCounts.get(s.id) ?? 0;
            return (
              <Reveal key={s.id} delay={Math.min(index * 80, 400)} threshold={0.12}>
                <Link
                  href={`/series/${s.id}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[14px] border border-[var(--border)] bg-[var(--card)] shadow-[0_1px_0_rgba(0,0,0,0.04)] transition-all duration-200 hover:border-black/20"
                >
                  <div
                    className="h-40 w-full border-b border-[var(--border)]"
                    style={{
                      background: s.color
                        ? `linear-gradient(135deg, ${s.color}22 0%, ${s.color}08 100%)`
                        : "var(--muted)",
                    }}
                  >
                    {s.cover && (
                      <img
                        src={s.cover}
                        alt={isEn ? s.nameEn || s.name : s.name}
                        className="h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-[1.03]"
                      />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h2 className="font-heading text-[20px] font-bold leading-[1.25] tracking-[-0.01em] text-[var(--foreground)] transition group-hover:text-[var(--brand)]">
                      {isEn ? s.nameEn || s.name : s.name}
                    </h2>
                    <p className="mt-2.5 flex-1 text-[14.5px] leading-[1.65] text-[var(--muted-foreground)]">
                      {isEn ? s.descriptionEn || s.description : s.description}
                    </p>
                    <div className="mt-5 flex items-center justify-between">
                      <span className="font-mono text-[12px] text-[var(--muted-foreground)]">
                        {count} {t.articleCount}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[13.5px] font-medium text-[var(--brand)] transition group-hover:gap-2">
                        {t.allArticles}
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>
    </PageShell>
  );
}
