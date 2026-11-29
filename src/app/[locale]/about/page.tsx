import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import PageShell from "@/components/layout/PageShell";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { RESEARCH_STAGES } from "@/lib/research-stages";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return locale === "en"
    ? {
        title: "About EconAgora",
        description:
          "Why we build research-grade AI prompts, agent skills, and reproducible workflows for economists.",
      }
    : {
        title: "关于我们",
        description:
          "EconAgora 面向经济学研究者的 AI 工作台：围绕六个研究阶段组织经过实测的提示词、智能体技能与开源工具。",
      };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isEn = locale === "en";

  return (
    <PageShell width="4xl" className="pb-20">
      <header className="mb-12 border-b border-[var(--border)] pb-8">
        <Badge variant="brand" className="mb-4">
          {isEn ? "About EconAgora" : "关于 EconAgora"}
        </Badge>
        <h1 className="font-heading text-[34px] font-black leading-[1.18] tracking-tight text-[var(--foreground)] md:text-[42px]">
          {isEn
            ? "An AI Research Workbench Built for Economists"
            : "专为经济学研究者打造的 AI 工作台"}
        </h1>
        <p className="mt-4 max-w-[42em] text-[16px] leading-[1.7] text-[var(--muted-foreground)]">
          {isEn
            ? "Generic chat boxes scatter prompts, scripts, and econometric sanity checks across ephemeral tabs. EconAgora organizes reusable Prompts, Agent Skills, and MCP tools around the real lifecycle of an empirical paper."
            : "通用对话框把研究过程切碎在一次次临时对话里。EconAgora 按一篇经济学论文的真实推进顺序，将可填空的网页提示词、可安装的智能体技能（SKILL.md）与开源工具沉淀为可复核的研究资产。"}
        </p>
      </header>

      <section className="mb-12">
        <h2 className="font-heading mb-4 text-[22px] font-bold text-[var(--foreground)]">
          {isEn ? "Three Asset Layers, Six Research Stages" : "三类研究资产 · 六个研究阶段"}
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="p-5">
            <Badge variant="brand" className="mb-2.5">
              {isEn ? "Web Ready" : "免安装 · 网页版"}
            </Badge>
            <h3 className="font-heading text-base font-bold text-[var(--foreground)]">
              {isEn ? "Structured Prompts" : "提示词库"}
            </h3>
            <p className="mt-1.5 text-[13.5px] leading-[1.65] text-[var(--muted-foreground)]">
              {isEn
                ? "Fill-in variable templates you can paste straight into DeepSeek, Kimi, Claude, or ChatGPT."
                : "自带变量填空表单，填完研究问题与样本设定后一键复制，或直接打开 DeepSeek / Kimi。"}
            </p>
          </Card>

          <Card className="p-5">
            <Badge className="mb-2.5">
              {isEn ? "Agent Native" : "需安装 · 智能体版"}
            </Badge>
            <h3 className="font-heading text-base font-bold text-[var(--foreground)]">
              {isEn ? "Executable Skills" : "技能库"}
            </h3>
            <p className="mt-1.5 text-[13.5px] leading-[1.65] text-[var(--muted-foreground)]">
              {isEn
                ? "Standardized SKILL.md workflows installed locally into Claude Code, Codex, or Cursor."
                : "封装 Stata/R 脚手架与审稿审计规范的 SKILL.md 工作流，一行命令装入 Claude Code 或 Codex。"}
            </p>
          </Card>

          <Card className="p-5">
            <Badge className="mb-2.5">
              {isEn ? "Open Ecosystem" : "开源集成"}
            </Badge>
            <h3 className="font-heading text-base font-bold text-[var(--foreground)]">
              {isEn ? "Open-Source Tools" : "开源工具"}
            </h3>
            <p className="mt-1.5 text-[13.5px] leading-[1.65] text-[var(--muted-foreground)]">
              {isEn
                ? "MCP servers, replication packages, and academic typesetting utilities curated for economics."
                : "面向 FRED/宏观数据抓取、LaTeX 三线表、文献管理与代码复现的 MCP 与命令行工具。"}
            </p>
          </Card>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
          {RESEARCH_STAGES.map((stage) => (
            <Link
              key={stage.key}
              href={`/skills?category=${encodeURIComponent(stage.key)}`}
              className="flex flex-col justify-between rounded-[12px] border border-black/[0.08] p-3.5 transition-opacity duration-150 hover:opacity-90"
              style={{ backgroundColor: stage.bg, color: stage.fg }}
            >
              <span className="font-mono text-[10px] opacity-70">{stage.index}</span>
              <span className="mt-4 font-heading text-[16px] font-black">
                {isEn ? stage.labelEn : stage.labelZh}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mb-12 space-y-4 text-[15.5px] leading-[1.75] text-[var(--muted-foreground)]">
        <h2 className="font-heading text-[22px] font-bold text-[var(--foreground)]">
          {isEn ? "Our Editorial & Scientific Principles" : "内容筛选与学术原则"}
        </h2>
        <p>
          {isEn
            ? "During the current beta period, all features on EconAgora are completely free. We prioritize reproducible commands over hype, keep human researchers in the decision loop for every identification claim, and never encourage uploading confidential datasets or peer-review reports without anonymization."
            : "内测期间 EconAgora 全部功能免费开放。我们在收录每一条工具或提示词时，坚持将研究者的判断保留在关键因果推断决策环路内，并明确提示未发表微观数据与审稿意见的脱敏保密义务。"}
        </p>
        <p>
          {isEn
            ? "Source code, issue tracking, and community feedback are coordinated on our open repository."
            : "项目源码维护与问题反馈托管在 GitHub 开源仓库，欢迎通过社区或仓库提交建议与补充。"}
        </p>
      </section>

      <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-8">
        <Link
          href="/skills"
          className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--primary)] px-4 text-[13px] font-medium text-[var(--primary-foreground)] hover:bg-[#2a2a2a]"
        >
          <span>{isEn ? "Explore Skills" : "浏览技能库"}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <Link
          href="/prompts"
          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--input)] bg-[var(--card)] px-4 text-[13px] font-medium text-[var(--foreground)] hover:bg-[var(--accent)]"
        >
          <span>{isEn ? "Explore Prompts" : "浏览提示词库"}</span>
        </Link>
        <a
          href="https://github.com/dwdecon/EconAgora"
          target="_blank"
          rel="noreferrer"
          className="text-[13px] font-medium text-[var(--brand)] underline underline-offset-4"
        >
          GitHub (dwdecon/EconAgora)
        </a>
      </div>
    </PageShell>
  );
}
