import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { Layers } from "lucide-react";
import PageShell from "@/components/layout/PageShell";
import MarkdownRenderer from "@/components/shared/MarkdownRenderer";
import SkillCard, { SkillArtifactStage } from "@/components/skills/SkillCard";
import SkillSidebar from "@/components/skills/SkillSidebar";
import ReadmeToc from "@/components/tools/ReadmeToc";
import AuthorCredit from "@/components/detail/AuthorCredit";
import DataSafetyNotice from "@/components/detail/DataSafetyNotice";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { fetchSkillById, fetchSkillDetailExtras } from "@/lib/skills";
import { extractToc } from "@/lib/readme";
import {
  getResearchStageLabel,
  mapToResearchStage,
} from "@/lib/research-stages";
import {
  enrichSkillForDisplay,
  extractSkillArtifact,
  getCategoryDisplayLabel,
  localizeSubcategory,
  STAGE_SALON_META,
  stripSkillFrontmatter,
} from "@/lib/skill-presenters";

const i18n = {
  zh: {
    backToSkills: "返回技能图谱",
    toc: "文档目录",
    tutorial: "SKILL.md 工作流与实操指令",
    companion: "同套件上下游技能",
    related: "同阶段相关技能",
    views: "浏览",
    likes: "点赞",
    cardAuthor: "作者",
  },
  en: {
    backToSkills: "Back to Skill Archive",
    toc: "Contents",
    tutorial: "SKILL.md Workflow & Instructions",
    companion: "Companion Skills in Suite",
    related: "Related Skills",
    views: "Views",
    likes: "Likes",
    cardAuthor: "Author",
  },
} as const;

interface PageProps {
  params: Promise<{ locale: string; slug: string[] }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug: slugParts } = await params;
  const slug = slugParts.join("/");
  const rawSkill = await fetchSkillById(slug);
  if (!rawSkill) {
    return { title: locale === "en" ? "Skill Not Found" : "技能未找到" };
  }
  const skill = enrichSkillForDisplay(rawSkill, rawSkill.packCount ?? 0);
  const title = locale === "zh" && skill.titleZh ? skill.titleZh : skill.title;
  const description =
    (locale === "zh" && skill.descriptionZh ? skill.descriptionZh : skill.description) ||
    (locale === "en"
      ? "Reusable academic research skill workflow on EconAgora."
      : "EconAgora 可复用的经济学研究技能工作流。");
  return { title, description };
}

export default async function SkillDetailPage({ params }: PageProps) {
  const { locale, slug: slugParts } = await params;
  const slug = slugParts.join("/");
  const t = i18n[locale as keyof typeof i18n] || i18n.zh;

  const rawSkill = await fetchSkillById(slug);
  if (!rawSkill) {
    notFound();
  }

  const skill = enrichSkillForDisplay(rawSkill, rawSkill.packCount ?? 0);
  const { companionSkills, relatedSkills, siblingSlugs } =
    await fetchSkillDetailExtras(skill);

  const rawMarkdown = skill.skillMd ?? skill.tutorial ?? "";
  const cleanMarkdown = rawMarkdown ? stripSkillFrontmatter(rawMarkdown) : "";
  const tocItems = cleanMarkdown ? extractToc(cleanMarkdown) : [];
  const artifact = extractSkillArtifact(skill, locale);
  const stageMeta = STAGE_SALON_META[skill.category] ?? STAGE_SALON_META.分析;

  const stageLabel = getCategoryDisplayLabel(skill.category, locale);
  const subLabel = localizeSubcategory(skill.subcategory, locale);
  const badgeText =
    subLabel && subLabel !== stageLabel
      ? `${stageLabel} · ${subLabel}`
      : stageLabel;
  const packLabel = locale === "en" ? skill.packLabelEn : skill.packLabelZh;
  const primaryTitle =
    locale === "zh" && skill.titleZh ? skill.titleZh : skill.title;
  const secondaryTitle =
    locale === "zh" && skill.titleZh && skill.titleZh !== skill.title
      ? skill.title
      : null;
  const description =
    locale === "zh" && skill.descriptionZh
      ? skill.descriptionZh
      : skill.description;

  const canonicalStage = mapToResearchStage(skill.category, skill.subcategory);
  const canonicalStageLabel = getResearchStageLabel(canonicalStage, locale);
  const hasPublicAuthorProfile = Boolean(
    skill.author.id &&
      skill.author.id !== "null" &&
      skill.author.id !== "undefined" &&
      skill.author.id !== "imported",
  );

  return (
    <PageShell width="7xl" className="pb-20">
      <div className="mb-6">
        <Breadcrumb
          items={[
            { label: locale === "en" ? "Home" : "首页", href: "/" },
            { label: t.backToSkills, href: "/skills" },
            {
              label: canonicalStageLabel,
              href: `/skills?category=${encodeURIComponent(canonicalStage)}`,
            },
            { label: primaryTitle },
          ]}
        />
      </div>

      <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
        {/* ── Left Sticky TOC ── */}
        {tocItems.length >= 2 && (
          <aside className="hidden xl:block w-[176px] shrink-0">
            <div className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto toc-scroll">
              <ReadmeToc items={tocItems} label={t.toc} />
            </div>
          </aside>
        )}

        {/* ── Center Main Workbench ── */}
        <div className="min-w-0 flex-1">
          <header className="mb-6 rounded-[14px] border border-[var(--border)] bg-[var(--card)] p-6 shadow-[0_1px_0_rgba(0,0,0,0.04)] md:p-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1fr)_316px] md:items-center">
              <div>
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--skill-pill-bg)] px-3 py-1 text-xs font-medium text-[var(--color-text-primary)]">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: stageMeta.dotColor }}
                    />
                    <span className="font-mono text-[10.5px] text-[var(--color-text-muted)]">
                      {stageMeta.index}
                    </span>
                    <span>{badgeText}</span>
                  </span>
                  {skill.commandSlug && (
                    <span className="rounded-full border border-[var(--skill-border)] bg-[var(--skill-stage-bg)]/60 px-2.5 py-1 font-mono text-[11px] text-[var(--color-text-secondary)]">
                      {skill.commandSlug}
                    </span>
                  )}
                  {skill.sourceRepo && packLabel && (
                    <Link
                      href={`/skills?repo=${encodeURIComponent(skill.sourceRepo)}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--skill-border)] bg-[var(--card)] px-3 py-1 text-xs font-medium text-[var(--color-text-secondary)] transition hover:border-[var(--skill-border-strong)] hover:text-[var(--color-text-primary)]"
                    >
                      <Layers className="h-3 w-3" />
                      <span>{packLabel}</span>
                    </Link>
                  )}
                </div>

                <h1 className="font-heading text-2xl font-bold tracking-[-0.02em] text-[var(--color-text-primary)] md:text-[2rem] md:leading-[1.18]">
                  {primaryTitle}
                </h1>
                {secondaryTitle && (
                  <p className="mt-1.5 font-mono text-xs text-[var(--color-text-muted)]">
                    {secondaryTitle}
                  </p>
                )}

                {description && (
                  <p className="mt-3.5 text-[15px] leading-[1.7] text-[var(--color-text-secondary)]">
                    {description}
                  </p>
                )}

                <div className="mt-5">
                  <AuthorCredit
                    id={skill.author.id}
                    name={skill.author.name}
                    avatar={skill.author.avatar}
                    hasProfile={hasPublicAuthorProfile}
                  />
                </div>
              </div>

              <div>
                <p className="mb-1.5 font-mono text-[10.5px] uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
                  {locale === "en" ? "Output Preview" : "产出示例"}
                </p>
                <SkillArtifactStage
                  artifact={artifact}
                  category={skill.category}
                  commandSlug={skill.commandSlug}
                  locale={locale}
                  compact
                />
              </div>
            </div>
          </header>

          <DataSafetyNotice stage={canonicalStage} locale={locale} />

          {/* Narrow screen quick import card only (About hidden to save space) */}
          <div className="mt-6 lg:hidden">
            <SkillSidebar
              skill={skill}
              locale={locale}
              trackView={false}
              hideAbout
              className="flex flex-col gap-4"
            />
          </div>

          {/* SKILL.md Document */}
          {cleanMarkdown && (
            <section className="mt-6 mb-12">
              <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                {t.tutorial}
              </h2>
              <div className="rounded-[14px] border border-[var(--border)] bg-[var(--card)] p-6 shadow-[0_1px_0_rgba(0,0,0,0.04)] md:p-9">
                <MarkdownRenderer
                  content={cleanMarkdown}
                  tocItems={tocItems}
                  skillLinkContext={{
                    locale,
                    sourceRepo: skill.sourceRepo,
                    sourceUrl: skill.sourceUrl,
                    siblingSlugs,
                  }}
                />
              </div>
            </section>
          )}

          {/* Companion Skills in Same Suite */}
          {companionSkills.length > 0 && (
            <section className="mt-12">
              <h2 className="font-heading mb-5 text-xl font-bold text-[var(--color-text-primary)]">
                {t.companion}
              </h2>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {companionSkills.map((compSkill) => (
                  <SkillCard
                    key={compSkill.id}
                    skill={compSkill}
                    locale={locale}
                    labels={{
                      author: t.cardAuthor,
                      views: t.views,
                      likes: t.likes,
                    }}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Related Skills */}
          {relatedSkills.length > 0 && (
            <section className="mt-12">
              <h2 className="font-heading mb-5 text-xl font-bold text-[var(--color-text-primary)]">
                {t.related}
              </h2>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {relatedSkills.map((relatedSkill) => (
                  <SkillCard
                    key={relatedSkill.id}
                    skill={relatedSkill}
                    locale={locale}
                    labels={{
                      author: t.cardAuthor,
                      views: t.views,
                      likes: t.likes,
                    }}
                  />
                ))}
              </div>
            </section>
          )}
        </div>

        {/* ── Right sidebar (desktop) ── */}
        <div className="hidden lg:block lg:w-[280px] lg:shrink-0 lg:self-start lg:sticky lg:top-24">
          <SkillSidebar skill={skill} locale={locale} className="flex w-full flex-col gap-4" />
        </div>
      </div>
    </PageShell>
  );
}
