import type { Metadata } from "next";
import { Suspense } from "react";
import Hero from "@/components/landing/Hero";
import ManifestoSection from "@/components/landing/ManifestoSection";
import ModulesShowcaseAsync from "@/components/landing/ModulesShowcaseAsync";
import ModulesSkeleton from "@/components/landing/ModulesSkeleton";
import FeaturesGrid from "@/components/landing/FeaturesGrid";
import FAQAccordion from "@/components/landing/FAQAccordion";
import CTASection from "@/components/landing/CTASection";
import { getLocale } from "next-intl/server";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";

  return {
    title: {
      absolute: isEn
        ? "EconAgora — AI Workbench for Economists"
        : "EconAgora — 面向经济学研究者的 AI 工作台",
    },
    description: isEn
      ? "Prompt templates, research skills, reproducible tools, and empirical workflows built for economists."
      : "集提示词模板、可复用科研技能、开源工具与方法论专栏于一体的经济学 AI 工作台。",
  };
}

export default async function Home() {
  const locale = await getLocale();

  return (
    <div className="relative overflow-x-clip bg-black text-white selection:bg-[#ff1453]/30">
      <Hero />
      <ManifestoSection />
      <Suspense fallback={<ModulesSkeleton />}>
        <ModulesShowcaseAsync locale={locale} />
      </Suspense>
      <FeaturesGrid />
      <FAQAccordion />
      <CTASection />
    </div>
  );
}
