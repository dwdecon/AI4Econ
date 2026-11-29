import { ShieldAlert } from "lucide-react";
import type { ResearchStageKey } from "@/lib/research-stages";

export default function DataSafetyNotice({
  stage,
  locale,
}: {
  stage: ResearchStageKey;
  locale: string;
}) {
  const isEn = locale === "en";

  const copyMap: Record<ResearchStageKey, { zh: string; en: string }> = {
    投稿与审稿: {
      zh: "审稿意见与未公开回复信通常受期刊保密约束。使用外部大模型前，请先隐去审稿人识别信息、未公开发表的稳健性附表及编辑部内部信函内容。",
      en: "Peer-review reports and manuscripts are subject to editorial confidentiality. Strip identifying headers and unreleased microdata tables before pasting into external LLMs.",
    },
    数据: {
      zh: "切勿将含个人隐私的微观调查原表、实名行政记录或保密数据库字段直接粘贴至公开 AI 模型，请仅使用字段结构（Schema）或脱敏样本。",
      en: "Never upload confidential administrative microdata or PII to external models. Share only schema definitions or synthetic sample rows.",
    },
    实证分析: {
      zh: "涉密微观样本请先匿名化或抽样脱敏；模型生成的识别策略与安慰剂检验脚本需在本地 Stata / R 环境中独立运行并复核标准误设定。",
      en: "Anonymize restricted datasets locally and verify all generated econometric code, clustering assumptions, and standard errors in Stata or R.",
    },
    选题: {
      zh: "尚未公开发表的识别创意与预注册方案涉及研究优先权，建议先用匿名化变量名替换具体调研机构或地点信息。",
      en: "Anonymize proprietary institutional settings or partner names before drafting pre-analysis plans in external web tools.",
    },
    文献: {
      zh: "所有 AI 辅助整理的文献引用、页码与结论归纳均须对照原文 PDF 与 BibTeX 条目核实，防范幻觉引文。",
      en: "Always verify AI-generated citations, empirical claims, and page numbers against original published PDFs and BibTeX records.",
    },
    理论与结构: {
      zh: "理论推导与结构估计结果须独立核验边界/正则性条件、Blanchard-Kahn 唯一性及反例完备性；请勿仅由单次对话自审确认证明成立，结构反事实前须校验内生均衡存在性与收敛精度。",
      en: "Verify boundary/regularity conditions, Blanchard-Kahn determinacy, and equilibrium uniqueness independently; never rely on single-context self-checks for proofs or structural counterfactual convergence.",
    },
    写作: {
      zh: "定稿前请对照目标期刊最新《AI 使用披露政策》声明辅助环节，并在论文提交前自行核对 LaTeX 三线表数值一致性。",
      en: "Check your target journal's AI disclosure policy before submission and reconcile exported LaTeX tables against regression logs.",
    },
  };

  const text = isEn ? copyMap[stage].en : copyMap[stage].zh;
  const title = isEn ? "Data Safety & Academic Integrity" : "数据保密与科研核查提示";

  return (
    <div className="mt-6 flex items-start gap-2.5 rounded-[10px] border border-[var(--warning)]/25 bg-[var(--warning)]/[0.06] px-4 py-3 text-[12.5px] leading-[1.6] text-[var(--warning-foreground)]">
      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[var(--warning)]" />
      <div>
        <span className="font-semibold">{title}：</span>
        <span>{text}</span>
      </div>
    </div>
  );
}
