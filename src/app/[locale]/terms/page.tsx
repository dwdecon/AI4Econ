import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import PageShell from "@/components/layout/PageShell";
import { Badge } from "@/components/ui/badge";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return locale === "en"
    ? { title: "Terms of Service", description: "EconAgora terms of service and acceptable use guidelines." }
    : { title: "用户协议", description: "EconAgora 服务条款与学术使用规范。" };
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === "en";

  return (
    <PageShell width="article" className="pb-20">
      <header className="mb-10 border-b border-[var(--border)] pb-6">
        <Badge className="mb-3">{isEn ? "Legal" : "服务条款"}</Badge>
        <h1 className="font-heading text-[32px] font-black text-[var(--foreground)]">
          {isEn ? "Terms of Service" : "EconAgora 用户协议"}
        </h1>
        <p className="mt-2 font-mono text-xs text-[var(--muted-foreground)]">
          {isEn ? "Effective Date: 2026-11-27" : "生效日期：2026-11-27"}
        </p>
      </header>

      <div className="space-y-6 text-[15.5px] leading-[1.78] text-[var(--muted-foreground)]">
        <section>
          <h2 className="font-heading mb-2 text-lg font-bold text-[var(--foreground)]">
            {isEn ? "1. Platform Positioning & Beta Access" : "一、平台定位与内测说明"}
          </h2>
          <p>
            {isEn
              ? "EconAgora provides curated prompts, agent skill templates, open-source tool indexes, and technical articles for economics research. All platform features are free during the current beta period."
              : "EconAgora 面向经济学与社会科学研究人员提供提示词模板、智能体技能索引、开源科研工具与技术专栏文章。当前内测期间，平台全部核心浏览、复制与收藏功能均免费开放。"}
          </p>
        </section>

        <section>
          <h2 className="font-heading mb-2 text-lg font-bold text-[var(--foreground)]">
            {isEn ? "2. Academic Integrity & Responsibility" : "二、学术规范与责任边界"}
          </h2>
          <p>
            {isEn
              ? "AI outputs generated using prompts or skills from EconAgora remain assistive drafts. Researchers retain sole responsibility for econometric validity, empirical replication accuracy, and journal AI disclosure policies."
              : "使用本站提示词、脚本或智能体技能生成的内容仅作为科研辅助参考。计量结果验证、代码可复现性核查及投稿时的期刊 AI 使用声明义务，均由研究者本人独立承担并核实。"}
          </p>
        </section>

        <section>
          <h2 className="font-heading mb-2 text-lg font-bold text-[var(--foreground)]">
            {isEn ? "3. Contributed Content & Open Licenses" : "三、投稿内容与开源署名"}
          </h2>
          <p>
            {isEn
              ? "Community posts, custom prompts, and indexed external skills must not contain proprietary datasets, confidential referee reports, or infringing material. Indexed open-source projects remain governed by their upstream repository licenses."
              : "用户发布的提示词或社区讨论不得包含受保密协议约束的非公开数据、审稿原文或侵权材料。本站收录的第三方开源技能与工具，其原始代码仍遵循原仓库的开源许可协议。"}
          </p>
        </section>

        <div className="border-t border-[var(--border)] pt-6 text-sm">
          <Link href="/privacy" className="text-[var(--brand)] underline underline-offset-4">
            {isEn ? "Read Privacy Policy →" : "查看隐私政策 →"}
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
