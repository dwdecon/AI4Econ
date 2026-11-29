export const SHOW_ENGAGEMENT_COUNTS = false;

export const RESEARCH_STAGE_KEYS = [
  "选题",
  "文献",
  "理论与结构",
  "数据",
  "实证分析",
  "写作",
  "投稿与审稿",
] as const;

export type ResearchStageKey = (typeof RESEARCH_STAGE_KEYS)[number];

export interface ResearchStageMeta {
  key: ResearchStageKey;
  index: string;
  labelZh: string;
  labelEn: string;
  shortDescZh: string;
  shortDescEn: string;
  bg: string;
  fg: string;
  isDark: boolean;
}

export const RESEARCH_STAGES: readonly ResearchStageMeta[] = [
  {
    key: "选题",
    index: "01",
    labelZh: "选题",
    labelEn: "Topic & Idea",
    shortDescZh: "找问题、可行性与预注册",
    shortDescEn: "Ideas, feasibility & PAP",
    bg: "#ece4d3",
    fg: "#4a3a1c",
    isDark: false,
  },
  {
    key: "文献",
    index: "02",
    labelZh: "文献",
    labelEn: "Literature",
    shortDescZh: "检索、精读与综述矩阵",
    shortDescEn: "Search, synthesis & citations",
    bg: "#dfe5dc",
    fg: "#2a3b2a",
    isDark: false,
  },
  {
    key: "理论与结构",
    index: "03",
    labelZh: "理论与结构",
    labelEn: "Theory & Structural",
    shortDescZh: "数理推导、博弈均衡与结构估计",
    shortDescEn: "Proofs, equilibrium, DSGE & BLP",
    bg: "#e6e1ee",
    fg: "#362b4d",
    isDark: false,
  },
  {
    key: "数据",
    index: "04",
    labelZh: "数据",
    labelEn: "Data",
    shortDescZh: "获取、面板清洗与变量构造",
    shortDescEn: "APIs, cleaning & panel builds",
    bg: "#dde3ea",
    fg: "#22324a",
    isDark: false,
  },
  {
    key: "实证分析",
    index: "05",
    labelZh: "实证分析",
    labelEn: "Empirical Analysis",
    shortDescZh: "识别策略、估计与稳健性",
    shortDescEn: "Identification, Stata, R & DiD",
    bg: "#1f3a5f",
    fg: "#f4f1ea",
    isDark: true,
  },
  {
    key: "写作",
    index: "06",
    labelZh: "写作",
    labelEn: "Writing & Slides",
    shortDescZh: "论文撰写、三线表与幻灯片",
    shortDescEn: "Drafting, tables, plots & slides",
    bg: "#eadcd8",
    fg: "#4d2420",
    isDark: false,
  },
  {
    key: "投稿与审稿",
    index: "07",
    labelZh: "投稿与审稿",
    labelEn: "Submission & Review",
    shortDescZh: "选刊、复现审计与审稿回复",
    shortDescEn: "Journals, replication & R&R",
    bg: "#2b2b2a",
    fg: "#efece5",
    isDark: true,
  },
] as const;

export const RESEARCH_STAGE_MAP: Record<ResearchStageKey, ResearchStageMeta> =
  Object.fromEntries(
    RESEARCH_STAGES.map((stage) => [stage.key, stage]),
  ) as Record<ResearchStageKey, ResearchStageMeta>;

const RAW_STAGE_KEYWORDS: Array<[string, ResearchStageKey]> = [
  // Submission & Review
  ["投稿与审稿", "投稿与审稿"],
  ["投稿", "投稿与审稿"],
  ["审稿", "投稿与审稿"],
  ["返修", "投稿与审稿"],
  ["复现", "投稿与审稿"],
  ["submission", "投稿与审稿"],
  ["referee", "投稿与审稿"],
  ["review", "投稿与审稿"],
  ["rebuttal", "投稿与审稿"],
  ["replication", "投稿与审稿"],
  ["verification", "投稿与审稿"],
  ["journal", "投稿与审稿"],
  ["综合", "投稿与审稿"],
  // Writing & Presentation (merged)
  ["写作", "写作"],
  ["展示", "写作"],
  ["排版", "写作"],
  ["幻灯片", "写作"],
  ["图表", "写作"],
  ["三线表", "写作"],
  ["润色", "写作"],
  ["writing", "写作"],
  ["presentation", "写作"],
  ["exhibits", "写作"],
  ["slides", "写作"],
  ["beamer", "写作"],
  ["latex", "写作"],
  ["paper", "写作"],
  // Theory & Structural Modeling (matched before Empirical Analysis & Data)
  ["理论与结构", "理论与结构"],
  ["理论建模", "理论与结构"],
  ["理论", "理论与结构"],
  ["结构估计", "理论与结构"],
  ["结构模型", "理论与结构"],
  ["结构计量", "理论与结构"],
  ["博弈", "理论与结构"],
  ["均衡", "理论与结构"],
  ["数理", "理论与结构"],
  ["证明", "理论与结构"],
  ["dsge", "理论与结构"],
  ["dynare", "理论与结构"],
  ["structural", "理论与结构"],
  ["game theory", "理论与结构"],
  ["equilibrium", "理论与结构"],
  ["blp", "理论与结构"],
  ["nfxp", "理论与结构"],
  ["mpec", "理论与结构"],
  ["proof", "理论与结构"],
  ["theorem", "理论与结构"],
  ["bayesian", "理论与结构"],
  ["贝叶斯", "理论与结构"],
  // Empirical Analysis
  ["实证分析", "实证分析"],
  ["分析", "实证分析"],
  ["计量", "实证分析"],
  ["因果", "实证分析"],
  ["stata", "实证分析"],
  ["econometrics", "实证分析"],
  ["causal", "实证分析"],
  ["analysis", "实证分析"],
  ["did", "实证分析"],
  ["coding", "实证分析"],
  ["python", "实证分析"],
  ["program", "实证分析"],
  // Data
  ["数据", "数据"],
  ["清洗", "数据"],
  ["data", "数据"],
  ["api", "数据"],
  ["scrape", "数据"],
  ["fred", "数据"],
  ["macro", "数据"],
  ["finance", "数据"],
  ["database", "数据"],
  // Literature
  ["文献", "文献"],
  ["综述", "文献"],
  ["引用", "文献"],
  ["literature", "文献"],
  ["citation", "文献"],
  ["reading", "文献"],
  ["search", "文献"],
  ["reference", "文献"],
  // Topic & Idea
  ["选题", "选题"],
  ["规划", "选题"],
  ["构思", "选题"],
  ["discovery", "选题"],
  ["idea", "选题"],
  ["proposal", "选题"],
  ["planning", "选题"],
  ["design", "选题"],
];

export function mapToResearchStage(
  rawCategory?: string | null,
  rawSubcategory?: string | null,
): ResearchStageKey {
  const combined = `${rawSubcategory || ""} ${rawCategory || ""}`.trim().toLowerCase();
  if (!combined) return "实证分析";

  // Check exact stage key match on category first
  if (rawCategory) {
    const trimmed = rawCategory.trim();
    if ((RESEARCH_STAGE_KEYS as readonly string[]).includes(trimmed)) {
      return trimmed as ResearchStageKey;
    }
  }

  for (const [kw, stage] of RAW_STAGE_KEYWORDS) {
    if (combined.includes(kw.toLowerCase())) {
      return stage;
    }
  }

  return "实证分析";
}

export function resolveStageFilter(param?: string | null): ResearchStageKey | null {
  if (!param) return null;
  const trimmed = param.trim();
  if (!trimmed) return null;
  if ((RESEARCH_STAGE_KEYS as readonly string[]).includes(trimmed)) {
    return trimmed as ResearchStageKey;
  }
  const lower = trimmed.toLowerCase();
  if (lower === "01" || lower === "topic" || lower === "discovery") return "选题";
  if (lower === "02" || lower === "lit" || lower === "literature" || trimmed === "综述") return "文献";
  if (
    lower === "03" ||
    lower === "theory" ||
    lower === "structural" ||
    trimmed === "理论" ||
    trimmed === "结构" ||
    trimmed === "理论建模" ||
    trimmed === "结构模型" ||
    trimmed === "理论与结构建模"
  ) {
    return "理论与结构";
  }
  if (lower === "04" || lower === "data") return "数据";
  if (lower === "05" || lower === "analysis" || trimmed === "分析" || lower === "stata" || lower === "r") return "实证分析";
  if (lower === "06" || lower === "writing" || lower === "presentation" || trimmed === "展示") return "写作";
  if (lower === "07" || lower === "submission" || lower === "review" || trimmed === "投稿" || trimmed === "综合") return "投稿与审稿";

  for (const [kw, stage] of RAW_STAGE_KEYWORDS) {
    if (lower.includes(kw.toLowerCase())) {
      return stage;
    }
  }
  return null;
}

export function matchesStageFilter(
  itemCategory: string | null | undefined,
  itemSubcategory: string | null | undefined,
  activeStage: ResearchStageKey | null,
): boolean {
  if (!activeStage) return true;
  return mapToResearchStage(itemCategory, itemSubcategory) === activeStage;
}

export function getResearchStageLabel(
  stage: ResearchStageKey,
  locale: string,
): string {
  const meta = RESEARCH_STAGE_MAP[stage] ?? RESEARCH_STAGE_MAP["实证分析"];
  return locale === "en" ? meta.labelEn : meta.labelZh;
}

const MAX_PROMPT_VARIABLES = 12;

/**
 * Extracts unique `{{var}}` and `【var】` placeholders from a prompt template.
 * Ignores numeric LaTeX arguments or overly long blocks.
 */
export function extractPromptVariables(content: string): string[] {
  if (!content) return [];
  const found: string[] = [];
  const seen = new Set<string>();
  const patterns = [/\{\{([^{}\r\n]{1,40})\}\}/g, /【([^【】\r\n]{1,40})】/g];

  for (const pattern of patterns) {
    let match: RegExpExecArray | null;
    while ((match = pattern.exec(content)) !== null) {
      const name = match[1].trim();
      if (!name || /^\d+$/.test(name) || seen.has(name)) continue;
      seen.add(name);
      found.push(name);
      if (found.length >= MAX_PROMPT_VARIABLES) return found;
    }
  }
  return found;
}

/**
 * Replaces `{{var}}` / `【var】` placeholders with user-supplied values.
 * Leaves unfilled placeholders intact so users see what still needs input.
 */
export function interpolatePromptVariables(
  content: string,
  values: Record<string, string>,
): string {
  if (!content) return "";
  return content
    .replace(/\{\{([^{}\r\n]{1,40})\}\}/g, (full, rawName: string) => {
      const val = values[rawName.trim()]?.trim();
      return val ? val : full;
    })
    .replace(/【([^【】\r\n]{1,40})】/g, (full, rawName: string) => {
      const val = values[rawName.trim()]?.trim();
      return val ? val : full;
    });
}

const SYNONYM_GROUPS: string[][] = [
  ["双重差分", "倍差法", "交错did", "did", "event study", "事件研究"],
  ["工具变量", "iv", "2sls", "weak iv"],
  ["断点回归", "rdd", "rd", "rdrobust"],
  ["合成控制", "scm", "synthetic control"],
  ["三线表", "回归表", "booktabs", "esttab", "outreg2", "modelsummary"],
  ["审稿", "返修", "回复审稿意见", "referee", "rebuttal", "r&r", "response"],
  ["文献综述", "文献", "literature", "review", "citation", "bibtex"],
  ["面板", "panel", "xtset", "reghdfe", "固定效应", "fixed effect"],
  ["中译英", "润色", "翻译", "polish", "translate", "proofread"],
  ["摘要", "abstract"],
  ["结构模型", "结构估计", "structural", "blp", "nfxp", "mpec"],
  ["动态随机一般均衡", "dsge", "dynare", "hank", "脉冲响应", "irf"],
  ["理论模型", "数理证明", "博弈论", "纳什均衡", "equilibrium", "proof"],
  ["微观面板", "大数据", "duckdb", "parquet", "out-of-core"],
];

export function expandSearchSynonyms(query: string): string[] {
  const trimmed = query.trim();
  if (!trimmed) return [];
  const lower = trimmed.toLowerCase();
  const terms = new Set<string>([trimmed]);

  for (const group of SYNONYM_GROUPS) {
    if (group.some((item) => lower.includes(item) || item.includes(lower))) {
      for (const item of group) {
        terms.add(item);
      }
    }
  }

  return Array.from(terms).slice(0, 6);
}
