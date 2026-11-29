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
    ? { title: "Privacy Policy", description: "How EconAgora handles account sessions and research confidentiality." }
    : { title: "隐私政策", description: "EconAgora 账号信息处理与研究数据保密原则。" };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === "en";

  return (
    <PageShell width="article" className="pb-20">
      <header className="mb-10 border-b border-[var(--border)] pb-6">
        <Badge className="mb-3">{isEn ? "Privacy" : "隐私保护"}</Badge>
        <h1 className="font-heading text-[32px] font-black text-[var(--foreground)]">
          {isEn ? "Privacy Policy" : "EconAgora 隐私政策"}
        </h1>
        <p className="mt-2 font-mono text-xs text-[var(--muted-foreground)]">
          {isEn ? "Last Updated: 2026-11-27" : "最近更新：2026-11-27"}
        </p>
      </header>

      <div className="space-y-6 text-[15.5px] leading-[1.78] text-[var(--muted-foreground)]">
        <section>
          <h2 className="font-heading mb-2 text-lg font-bold text-[var(--foreground)]">
            {isEn ? "1. Account & Session Information" : "一、我们收集的信息"}
          </h2>
          <p>
            {isEn
              ? "When you create an account, we store your display name, email address, and optional academic affiliation solely to maintain your saved content and HttpOnly authentication cookies. We never sell personal data."
              : "当您注册并登录 EconAgora 时，我们仅收集您的显示名称、电子邮箱以及选填的学术机构简介，用于账户认证与个人内容管理。登录会话通过 HttpOnly Cookie 保护，我们绝不向任何第三方出售用户个人信息。"}
          </p>
        </section>

        <section>
          <h2 className="font-heading mb-2 text-lg font-bold text-[var(--foreground)]">
            {isEn ? "2. Prompt Fill-in & Local Skill Execution" : "二、提示词填空与本地技能执行"}
          </h2>
          <p>
            {isEn
              ? "Variables entered in our interactive Prompt playground are interpolated exclusively inside your browser and are never logged to our servers. Local agent skills run directly within your own terminal environment."
              : "您在提示词详情页输入框中填写的研究变量（如研究问题、期刊名、模型设定）仅在浏览器本地实时拼接，不会上传或留存至本站服务器；可安装技能（SKILL.md）全部在您的本地编程环境中运行。"}
          </p>
        </section>

        <section>
          <h2 className="font-heading mb-2 text-lg font-bold text-[var(--foreground)]">
            {isEn ? "3. Academic Data Safety Reminder" : "三、研究数据脱敏提醒"}
          </h2>
          <p>
            {isEn
              ? "Please avoid pasting identifiable microdata, unreleased census tables, or confidential manuscript peer-review letters into external AI chat windows."
              : "使用任何第三方大语言模型网页版时，请勿直接粘贴包含个人隐私的微观原始数据、涉密调查问卷或未授权公开的审稿函件。"}
          </p>
        </section>

        <div className="border-t border-[var(--border)] pt-6 text-sm">
          <Link href="/terms" className="text-[var(--brand)] underline underline-offset-4">
            {isEn ? "Read Terms of Service →" : "查看用户协议 →"}
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
