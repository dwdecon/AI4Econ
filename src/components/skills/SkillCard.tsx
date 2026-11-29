"use client";

import { useMemo } from "react";
import ToolCard, { type ToolCardItem } from "@/components/tool/ToolCard";
import { resolveSkillPrimaryBrand } from "@/components/skills/SkillBrandIcon";
import {
  buildAgentImportPrompt,
  enrichSkillForDisplay,
  extractSkillArtifact,
  getSkillSlug,
  isFlagshipSkill,
  localizeSubcategory,
} from "@/lib/skill-presenters";
import { mapToResearchStage } from "@/lib/research-stages";
import type { Skill } from "@/lib/skills";
export { SkillArtifactStage } from "@/components/tool/plates/SchematicStage";

interface SkillCardProps {
  skill: Skill;
  locale: string;
  labels?: {
    author?: string;
    views?: string;
    likes?: string;
  };
}

export default function SkillCard({ skill, locale }: SkillCardProps) {
  const item = useMemo<ToolCardItem>(() => {
    const enriched = enrichSkillForDisplay(skill, skill.packCount ?? 0);
    const artifact = extractSkillArtifact(enriched, locale);
    const slug = getSkillSlug(enriched);
    const agentPrompt = buildAgentImportPrompt(enriched, locale);
    const stage = mapToResearchStage(enriched.category, enriched.subcategory);
    const title =
      locale === "zh" && enriched.titleZh ? enriched.titleZh : enriched.title;
    const englishSubtitle =
      locale === "zh" && enriched.titleZh && enriched.titleZh !== enriched.title
        ? enriched.title
        : enriched.commandSlug || slug;
    const description =
      (locale === "zh" && enriched.descriptionZh
        ? enriched.descriptionZh
        : enriched.description) ||
      (locale === "en"
        ? "Reusable academic research workflow skill."
        : "可复用的学术研究工作流技能。");
    const sourceLabel =
      locale === "en"
        ? enriched.packShortLabel || enriched.packLabelEn
        : enriched.packShortLabel || enriched.packLabelZh;

    return {
      id: enriched.id,
      href: `/skills/${enriched.id}`,
      kind: "skill",
      title,
      englishSubtitle,
      description,
      stage,
      subcategoryLabel: localizeSubcategory(enriched.subcategory, locale),
      sourceLabel,
      featured: isFlagshipSkill(enriched),
      platforms:
        enriched.platforms.length > 0 ? enriched.platforms : enriched.tags,
      primaryBrand: resolveSkillPrimaryBrand({
        id: enriched.id,
        title,
        platforms: enriched.platforms,
        tags: enriched.tags,
        subcategory: enriched.subcategory,
      }),
      curatedArtifact: artifact,
      installCommand: agentPrompt,
    };
  }, [skill, locale]);

  return <ToolCard item={item} locale={locale} />;
}
