import {
  BESPOKE_SKILL_SCHEMATICS,
  type SkillArtifactCellTone,
  type SkillArtifactPreview,
  type SkillChartVariant,
} from "./skill-schematics";

export type { SkillArtifactCellTone, SkillArtifactPreview, SkillChartVariant };

export const CANONICAL_SKILL_CATEGORIES = [
  "选题",
  "文献",
  "理论",
  "数据",
  "分析",
  "写作",
  "展示",
  "投稿",
] as const;

export type CanonicalSkillCategory = (typeof CANONICAL_SKILL_CATEGORIES)[number];

export type SkillSortMode = "featured" | "views" | "likes" | "newest";

export interface SkillPackInfo {
  packKey: string;
  labelZh: string;
  labelEn: string;
  shortLabel: string;
  authorName: string;
  affiliationZh?: string;
  affiliationEn?: string;
  summaryZh?: string;
  summaryEn?: string;
  referenceUrl?: string;
  defaultPlatforms: string[];
  defaultInstallCommand?: string;
}

export interface SkillPresenterInput {
  id: string;
  title: string;
  titleZh?: string | null;
  description?: string | null;
  descriptionZh?: string | null;
  category: string;
  subcategory?: string | null;
  tags?: string[];
  tutorial?: string | null;
  codeExamples?: string | null;
  useCases?: string | null;
  skillMd?: string | null;
  workflowStage?: string | null;
  platform?: string | null;
  sourceRepo?: string | null;
  sourceSlug?: string | null;
  repoFolder?: string | null;
  sourceUrl?: string | null;
  installCommand?: string | null;
  likeCount?: number;
  viewCount?: number;
  author?: { id: string; name: string; avatar: string | null };
  createdAt?: string;
}

export interface NormalizedSkillTaxonomy {
  category: CanonicalSkillCategory;
  subcategory: string;
}

export interface SkillLinkContext {
  locale: string;
  sourceRepo: string | null;
  sourceUrl: string | null;
  siblingSlugs: string[];
}

export const CATEGORY_LABELS: Record<
  CanonicalSkillCategory,
  { zh: string; en: string }
> = {
  选题: { zh: "选题与规划", en: "Discovery" },
  文献: { zh: "文献与综述", en: "Literature" },
  理论: { zh: "理论与结构", en: "Theory & Structural" },
  数据: { zh: "数据与清洗", en: "Data" },
  分析: { zh: "计量与分析", en: "Analysis" },
  写作: { zh: "论文写作", en: "Writing" },
  展示: { zh: "图表与展示", en: "Presentation" },
  投稿: { zh: "审稿与投稿", en: "Submission" },
};

export interface StageSalonMeta {
  index: string;
  shortZh: string;
  shortEn: string;
  domainHintZh: string;
  domainHintEn: string;
  dotColor: string;
  radialTint: string;
}

export const STAGE_SALON_META: Record<CanonicalSkillCategory, StageSalonMeta> = {
  选题: {
    index: "01",
    shortZh: "选题构思",
    shortEn: "Discovery",
    domainHintZh: "假说 · 预注册",
    domainHintEn: "Ideas · PAP",
    dotColor: "#7c5cbf",
    radialTint: "rgba(124, 92, 191, 0.13)",
  },
  文献: {
    index: "02",
    shortZh: "文献综述",
    shortEn: "Literature",
    domainHintZh: "检索 · 矩阵",
    domainHintEn: "Search · Cite",
    dotColor: "#2d7d9a",
    radialTint: "rgba(45, 125, 154, 0.13)",
  },
  理论: {
    index: "03",
    shortZh: "理论与结构",
    shortEn: "Theory",
    domainHintZh: "证明 · 均衡 · DSGE",
    domainHintEn: "Proof · Equilibrium · BLP",
    dotColor: "#5b4b8a",
    radialTint: "rgba(91, 75, 138, 0.13)",
  },
  数据: {
    index: "04",
    shortZh: "数据清洗",
    shortEn: "Data",
    domainHintZh: "API · 校验",
    domainHintEn: "API · Clean",
    dotColor: "#2f7a5b",
    radialTint: "rgba(47, 122, 91, 0.13)",
  },
  分析: {
    index: "05",
    shortZh: "计量识别",
    shortEn: "Analysis",
    domainHintZh: "Stata · R · DiD",
    domainHintEn: "Stata · R · DiD",
    dotColor: "#c96442",
    radialTint: "rgba(201, 100, 66, 0.14)",
  },
  写作: {
    index: "06",
    shortZh: "论文写作",
    shortEn: "Writing",
    domainHintZh: "IMRAD · 叙事",
    domainHintEn: "IMRAD · Prose",
    dotColor: "#b84a62",
    radialTint: "rgba(184, 74, 98, 0.12)",
  },
  展示: {
    index: "06",
    shortZh: "图表排版",
    shortEn: "Exhibits",
    domainHintZh: "LaTeX · Slides",
    domainHintEn: "LaTeX · Slides",
    dotColor: "#6d59a8",
    radialTint: "rgba(109, 89, 168, 0.12)",
  },
  投稿: {
    index: "07",
    shortZh: "审稿复现",
    shortEn: "Submission",
    domainHintZh: "审计 · R&R",
    domainHintEn: "Audit · R&R",
    dotColor: "#2a7b76",
    radialTint: "rgba(42, 123, 118, 0.13)",
  },
};

const SUBCATEGORY_EN_MAP: Record<string, string> = {
  选题评估: "Topic Eval",
  研究规划: "Research Plan",
  趋势分析: "Trend Analysis",
  检索: "Search",
  综述: "Synthesis",
  文献综述: "Lit Review",
  引用管理: "Citations",
  清洗: "Data Cleaning",
  获取: "Data Fetch",
  计量: "Econometrics",
  因果推断: "Causal Inference",
  编程: "Research Code",
  建模: "Modeling",
  理论建模: "Theory Model",
  数理证明: "Proofs",
  结构估计: "Structural",
  博弈均衡: "Game Theory",
  识别证明: "ID Proofs",
  贝叶斯估计: "Bayesian",
  宏观DSGE: "Macro DSGE",
  大数据面板: "Big Data Panel",
  图表: "Figures",
  三线表: "Tables",
  Stata: "Stata",
  R: "R",
  Python: "Python",
  起草: "Drafting",
  结构: "Structure",
  润色: "Polishing",
  排版: "LaTeX Layout",
  幻灯片: "Slides",
  投稿指南: "Submission",
  审稿回复: "Rebuttal",
  复现审计: "Audit",
  复现包: "Repro Package",
  期刊定制: "Journal Packs",
};

const SUBCATEGORY_ZH_NORMALIZE: Record<string, string> = {
  "literature-review": "文献综述",
  ideation: "选题评估",
  "data-collection": "获取",
  "data-management": "清洗",
  econometrics: "计量",
  "academic-writing": "起草",
  visualization: "三线表",
  verification: "复现审计",
};

export const SKILL_PACK_REGISTRY: Record<string, SkillPackInfo> = {
  "pedrohcgs/claude-code-my-workflow": {
    packKey: "pedrohcgs",
    labelZh: "Sant'Anna 实证复现套件",
    labelEn: "Sant'Anna Workflow Suite",
    shortLabel: "Sant'Anna 套件",
    authorName: "Pedro H. C. Sant'Anna",
    affiliationZh: "Pedro H. C. Sant'Anna · Emory University",
    affiliationEn: "Pedro H. C. Sant'Anna · Emory University",
    summaryZh:
      "计量经济学家 Sant'Anna 自用的实证科研体系：以可复现性与质量门禁为主线，串联预注册（PAP）、统计功效与蒙特卡洛模拟、编号 R/Stata 脚本管线、手稿数值逐项核对及 AEA 复现包封装。",
    summaryEn:
      "Econometrician Pedro Sant'Anna's reproducibility-first workflow—linking preregistration, power & Monte Carlo studies, numbered R/Stata pipelines, manuscript numeric audits, and AEA replication packages.",
    defaultPlatforms: ["Claude Code"],
  },
  "brycewang-stanford/Awesome-Journal-Skills": {
    packKey: "ajs",
    labelZh: "Stanford REAP 期刊套件",
    labelEn: "Stanford REAP Journal Packs",
    shortLabel: "Stanford REAP",
    authorName: "Stanford REAP × CoPaper.AI",
    affiliationZh: "Stanford REAP × CoPaper.AI",
    affiliationEn: "Stanford REAP × CoPaper.AI",
    summaryZh:
      "按目标期刊定制的论文写作与自检技能索引（覆盖 AER、QJE、Econometrica、《经济研究》《管理世界》等 744 本刊会）：用单刊专属路由对照编委偏好、识别门槛与审稿文化逐环把关。",
    summaryEn:
      "Venue-specific skill packs encoding editorial preferences, identification bars, and reviewer culture across 744 journals including Top-5 economics and leading Chinese venues.",
    defaultPlatforms: ["Claude Code", "Codex"],
    defaultInstallCommand:
      "/plugin marketplace add https://github.com/brycewang-stanford/awesome-journal-skills\n/plugin install qje-skills",
  },
  "hanlulong/econ-writing-skill": {
    packKey: "hanlulong",
    labelZh: "经济学写作指南",
    labelEn: "Econ Writing Guide",
    shortLabel: "Econ Writing",
    authorName: "Hanlu Long",
    affiliationZh: "Hanlu Long · OpenEcon",
    affiliationEn: "Hanlu Long · OpenEcon",
    summaryZh:
      "浓缩 Cochrane、McCloskey、Shapiro、Head 等 50 余位经济学家的经典写作规范，围绕引言漏斗构建、识别策略精确因果表述与图表叙事进行章节级打磨。",
    summaryEn:
      "Synthesizes 50+ classic economics writing guides (Cochrane, McCloskey, Shapiro, Head) into actionable rules for introduction funnels, causal voice, and clear prose.",
    defaultPlatforms: ["Claude Code", "Codex"],
  },
  "dylantmoore/stata-skill": {
    packKey: "stata-skill",
    labelZh: "Stata 计量插件",
    labelEn: "Stata Skill Suite",
    shortLabel: "Stata Skill",
    authorName: "Dylan T. Moore",
    affiliationZh: "Dylan T. Moore · University of Hawaii",
    affiliationEn: "Dylan T. Moore · University of Hawaii",
    summaryZh:
      "专为消除大模型编写 Stata 代码的高频陷阱（如缺失值大于无穷大、局部宏作用域、交叠 DiD 旧语法误用）而构建，覆盖 reghdfe、因果推断、财会金融面板与 C 插件开发。",
    summaryEn:
      "Eliminates common LLM Stata pitfalls (missing-value inequalities, macro scoping, modern DiD syntax) across panel cleaning, reghdfe, accounting research, and C plugins.",
    defaultPlatforms: ["Claude Code"],
  },
  "meleantonio/awesome-econ-ai-stuff": {
    packKey: "meleantonio",
    labelZh: "Awesome Econ AI",
    labelEn: "Awesome Econ AI",
    shortLabel: "Awesome Econ AI",
    authorName: "Antonio Mele",
    affiliationZh: "Antonio Mele · London School of Economics (LSE)",
    affiliationEn: "Antonio Mele · London School of Economics (LSE)",
    summaryZh:
      "LSE 经济学家维护的经济学标准技能集：按研究全链路划分，横向覆盖选题生成、宏观 API 拉取、Stata/R/Python 面板与因果计量、LaTeX 数理与一般均衡建模及三线表写作。",
    summaryEn:
      "LSE-curated collection organized across the economics workflow: ideation, macro APIs, Stata/R/Python econometrics, LaTeX & Walrasian GE theory modeling, and booktabs writing.",
    defaultPlatforms: ["Claude Code", "Cursor", "Codex"],
  },
  "fcakyon/phd-skills": {
    packKey: "phd-skills",
    labelZh: "PhD 科研套件",
    labelEn: "PhD Skills Suite",
    shortLabel: "PhD Skills",
    authorName: "Fatih C. Akyon",
    affiliationZh: "Fatih C. Akyon · 计算与实验科研工作流",
    affiliationEn: "Fatih C. Akyon · Computational PhD Workflow",
    summaryZh:
      "面向计算与实证博士生的工程化套件：贯彻“先取证后排障、先预检后长跑”准则，串联数据集泄漏审计、消融实验设计、arXiv 论文从零复现、文码四维核验与代码合规开源。",
    summaryEn:
      "Engineering-rigorous PhD suite enforcing evidence-first debugging, job pre-flight checks, dataset leakage audits, from-scratch arXiv reproduction, and clean code release.",
    defaultPlatforms: ["Claude Code"],
  },
  "lingzhi227/agent-research-skills": {
    packKey: "agent-research",
    labelZh: "Agent 科研套件",
    labelEn: "Agent Research Skills",
    shortLabel: "Agent Research",
    authorName: "lingzhi227",
    affiliationZh: "lingzhi227 · 模块化全流程科研套件",
    affiliationEn: "lingzhi227 · Modular End-to-End Research Suite",
    summaryZh:
      "覆盖科研全生命周期的 31 项原子化技能：从选题构思、多库文献检索与 STORM 综述、数理推导、统计与出版级图表，到 LaTeX 编译排错、模拟同行评审与 Rebuttal 撰写均可按需拼装。",
    summaryEn:
      "31 modular skills spanning the entire research lifecycle—from ideation, multi-database search, and math proofs to publication figures/tables, LaTeX builds, and rebuttal writing.",
    defaultPlatforms: ["Claude Code", "Codex"],
  },
  "jusi-aalto/strategic-revision": {
    packKey: "strategic-revision",
    labelZh: "审稿返修策略",
    labelEn: "Strategic Revision",
    shortLabel: "Strategic Revision",
    authorName: "Jusi Aalto",
    affiliationZh: "Jusi Aalto · Aalto University",
    affiliationEn: "Jusi Aalto · Aalto University",
    summaryZh:
      "聚焦 R&R（修改再审）决策博弈：先将多位审稿人意见拆分为“决定录用的结构性大改”与“低成本战术修补”，再制定不破坏论文主线的优先级返修路线图。",
    summaryEn:
      "Treats R&R rounds strategically—separating make-or-break structural referee demands from tactical edits to build a coherent revision execution plan.",
    defaultPlatforms: ["Claude Code"],
  },
  "James-Traina/compound-science": {
    packKey: "compound-science",
    labelZh: "Compound Science 结构计量套件",
    labelEn: "Compound Science Suite",
    shortLabel: "Compound Science",
    authorName: "James Traina",
    affiliationZh: "James Traina · Structural Econometrics & IO",
    affiliationEn: "James Traina · Structural Econometrics & IO",
    summaryZh:
      "遵循 Plan → Work → Review → Compound 复利科研闭环：专攻结构计量（BLP / NFXP / MPEC）、经验产业组织博弈均衡、七步形式化识别证明与贝叶斯 MCMC 诊断，将每次排障沉淀为可复用知识。",
    summaryEn:
      "Built on a Plan → Work → Review → Compound loop for structural econometrics (BLP, NFXP/MPEC), empirical IO games, formal 7-step identification proofs, and Bayesian MCMC.",
    defaultPlatforms: ["Claude Code", "Codex"],
    defaultInstallCommand:
      "/plugin marketplace add James-Traina/science-plugins\n/plugin install compound-science@science-plugins",
  },
  "EconSolider/dynare-copilot": {
    packKey: "dynare-copilot",
    labelZh: "Dynare 宏观 DSGE 插件",
    labelEn: "Dynare Macro Copilot",
    shortLabel: "Dynare Copilot",
    authorName: "EconSolider",
    affiliationZh: "EconSolider · 基于 149 个 MMB 宏观模型库",
    affiliationEn: "EconSolider · Grounded in 149 MMB Macro Models",
    summaryZh:
      "针对宏观 DSGE / NK / HANK 模型最隐蔽的“时序约定错位”与“稳态不一致”设立三道前置闸门：强制先定结构选择、先写稳态推导再动 .mod，自动核验 Blanchard-Kahn 条件并导出顶刊级 IRF 图。",
    summaryEn:
      "Gate-enforced DSGE/NK/HANK workflow drawing on 149 MMB models—locking structural choices and steady-state derivations before coding .mod files to prevent timing and Blanchard-Kahn bugs.",
    defaultPlatforms: ["Claude Code", "Codex"],
    defaultInstallCommand:
      "/plugin marketplace add https://github.com/EconSolider/dynare-copilot\n/plugin install dynare-copilot",
  },
  "econagora/econ-frontier-workflows": {
    packKey: "econ-frontier",
    labelZh: "前沿方法论精粹（Markus' Academy · Yale）",
    labelEn: "Frontier Econ AI Workflows",
    shortLabel: "前沿讲座精粹",
    authorName: "EconAgora Editorial",
    affiliationZh: "提炼自 Ortoleva & Sandomirskiy (Princeton) · Goldsmith-Pinkham (Yale) · Golub (Northwestern)",
    affiliationEn: "Distilled from Ortoleva & Sandomirskiy · Goldsmith-Pinkham · Golub Lectures",
    referenceUrl: "https://bcf.princeton.edu/markus-academy/",
    summaryZh:
      "将普林斯顿 Markus' Academy 与耶鲁方法论讲座中未单独开源成包的四套高价值范式固化为可执行 SOP：极简 2×2 理论不动点建模、Prover–Verifier–Judge 隔离证明核验、DuckDB 亿级面板管线与跨文稿总审校。",
    summaryEn:
      "Executable SOPs distilled from flagship Princeton Markus' Academy and Yale lectures: minimal 2×2 theory sketching, isolated Prover-Verifier-Judge proof checks, DuckDB microdata panels, and repo-wide audits.",
    defaultPlatforms: ["Claude Code", "Codex", "Cursor"],
  },
  "scunning1975/MixtapeTools": {
    packKey: "mixtape-tools",
    labelZh: "Mixtape 因果与审稿套件",
    labelEn: "Cunningham MixtapeTools",
    shortLabel: "MixtapeTools",
    authorName: "Scott Cunningham",
    affiliationZh: "Scott Cunningham · Baylor University（《Causal Inference: The Mixtape》作者）",
    affiliationEn: "Scott Cunningham · Baylor University (Causal Inference: The Mixtape)",
    summaryZh:
      "围绕准实验因果推断与学术表达打磨的工具集：以 Referee 2 执行跨 R/Stata/Python 独立复现审计，以 Blindspot 挖掘识别隐患与被忽略亮点，配合多智能体 BibTeX 核查与修辞学 Beamer 讲稿设计。",
    summaryEn:
      "Toolkit from the author of Causal Inference: The Mixtape—combining Referee 2 cross-language code audits, peripheral blindspot checks, multi-agent BibTeX verification, and rhetoric-driven Beamer decks.",
    defaultPlatforms: ["Claude Code", "Codex"],
  },
  "claesbackman/AI-research-feedback": {
    packKey: "ai-research-feedback",
    labelZh: "Bäckman 多智能体审稿套件",
    labelEn: "AI Research Feedback Suite",
    shortLabel: "AI Research Feedback",
    authorName: "Claes Bäckman",
    affiliationZh: "Claes Bäckman · SAFE Frankfurt / Aarhus University",
    affiliationEn: "Claes Bäckman · SAFE Frankfurt / Aarhus University",
    summaryZh:
      "采用“多专职审稿人并行盲审 + 独立核实过滤误报”两阶段架构：覆盖立项期预分析计划（PAP）与基金本子评审，以及定稿期针对目标期刊的 7 智能体预审稿与文码一致性核查。",
    summaryEn:
      "Two-stage multi-agent review architecture—parallel specialist critics followed by a verification pass—covering target-journal referee reports, PAPs, grant proposals, and empirical code.",
    defaultPlatforms: ["Claude Code", "Codex"],
    defaultInstallCommand:
      "git clone --depth 1 https://github.com/claesbackman/AI-research-feedback.git /tmp/airf && mkdir -p ~/.claude/skills && cp -R /tmp/airf/Skills/. ~/.claude/skills/ && rm -rf /tmp/airf",
  },
  "chrisblattman/claudeblattman": {
    packKey: "claude-blattman",
    labelZh: "Blattman 芝大科研工作流",
    labelEn: "Blattman Workflow Suite",
    shortLabel: "Claude Blattman",
    authorName: "Chris Blattman",
    affiliationZh: "Chris Blattman · University of Chicago",
    affiliationEn: "Chris Blattman · University of Chicago",
    summaryZh:
      "芝加哥大学经济学家 Blattman 面向社科学者设计的协作体系：核心通过“多模型调研委员会”将同一问题独立派发给 Claude、Codex 与 Gemini 交叉质询分歧，并辅助课题立项与资助申请书撰写。",
    summaryEn:
      "UChicago economist Chris Blattman's research workflow—dispatching questions independently to Claude, Codex, and Gemini for cross-examined synthesis alongside structured grant proposal writing.",
    defaultPlatforms: ["Claude Code", "Codex"],
  },
  "worldbank/wb-reproducible-research-repository": {
    packKey: "worldbank-repro",
    labelZh: "世界银行官方可复现套件",
    labelEn: "World Bank Reproducibility",
    shortLabel: "World Bank DIME",
    authorName: "World Bank Reproducibility Team",
    affiliationZh: "World Bank · DIME / Development Data Group",
    affiliationEn: "World Bank · DIME / Development Data Group",
    summaryZh:
      "世界银行官方可复现研究库标准技能：严格执行“个人隐私锁（PII Lock）优先”，先扫描微观数据隐私泄漏，再对照 14 项复现红线核查 Stata/R/Python/Julia/MATLAB 路径、种子与外部数据源许可。",
    summaryEn:
      "Official World Bank reproducibility standard enforcing a strict PII privacy lock first, then auditing 14 failure flags across scripts, random seeds, and external data redistribution licenses.",
    defaultPlatforms: ["Claude Code", "Codex", "Cursor"],
    defaultInstallCommand:
      "npx skills add worldbank/wb-reproducible-research-repository --skill wb-reproducibility-package",
  },
  "hanlulong/econ-paper-review-skill": {
    packKey: "econ-review",
    labelZh: "经济学审稿报告技能",
    labelEn: "Econ Paper Review Skill",
    shortLabel: "Econ Review",
    authorName: "Hanlu Long",
    affiliationZh: "Hanlu Long · OpenEcon",
    affiliationEn: "Hanlu Long · OpenEcon",
    summaryZh:
      "参照经济学顶刊匿名审稿标准，对工作论文给出逐条经原文核实的主次审稿意见，并同步生成可直接交由编码 Agent 分步执行的修改行动路线。",
    summaryEn:
      "Delivers referee-grade economics paper reviews with source-verified critiques and a prioritized, step-by-step revision plan ready for coding agents to implement.",
    defaultPlatforms: ["Claude Code", "Codex"],
  },
  "hanlulong/econ-slides-skill": {
    packKey: "econ-slides",
    labelZh: "经济学学术报告幻灯片",
    labelEn: "Econ Beamer Slides Skill",
    shortLabel: "Econ Slides",
    authorName: "Hanlu Long",
    affiliationZh: "Hanlu Long · OpenEcon",
    affiliationEn: "Hanlu Long · OpenEcon",
    summaryZh:
      "针对经济学 Seminar、短会发言、Job Market Talk 与评论人（Discussant）四类场景，将论文转化为经编译与版面自检的 LaTeX Beamer 讲稿及逐页计时演讲词。",
    summaryEn:
      "Converts economics papers into compiled, visually inspected LaTeX Beamer talks with timed speaker scripts for seminars, conferences, job talks, or discussant remarks.",
    defaultPlatforms: ["Claude Code", "Codex"],
  },
};

interface CuratedSkillCopy {
  titleZh?: string;
  titleEn?: string;
  description?: string;
  descriptionZh?: string;
  specZh?: [string, string, string];
  specEn?: [string, string, string];
}

// Keyed by exact skill `id` first, then unique `slug` fallback.
const CURATED_SKILL_COPY: Record<string, CuratedSkillCopy> = {
  // ── pedrohcgs/claude-code-my-workflow (16) ──
  "pedrohcgs/claude-code-my-workflow/audit-reproducibility": {
    titleZh: "手稿数值复现审计",
    titleEn: "Manuscript Numeric Audit",
    description:
      "Cross-check numeric claims in a manuscript (point estimates, standard errors, p-values, and sample sizes) against actual R, Stata, or Python outputs and report PASS/FAIL per claim.",
    descriptionZh:
      "输入论文手稿与代码输出目录，逐条核对点估计、标准误、p 值与样本量，生成 PASS/FAIL 数值一致性报告。",
  },
  "pedrohcgs/claude-code-my-workflow/stata-replication": {
    titleZh: "Stata 复现管线",
    descriptionZh:
      "按 AEA 规范生成编号 .do 脚本并通过 stata-mcp 运行，归档日志、esttab 三线表与 99_run_all.do。",
  },
  "pedrohcgs/claude-code-my-workflow/replication-package": {
    titleZh: "复现包组装",
    descriptionZh:
      "输入文稿与输出目录，按 AEA DCAS / openICPSR 标准组装 data/code/output 复现包、表图行号映射与脱敏说明。",
  },
  "pedrohcgs/claude-code-my-workflow/power-analysis": {
    titleZh: "统计功效分析",
    descriptionZh:
      "输入实验设计与预期效应量，运行解析与模拟功效计算，输出最小可检测效应（MDE）与样本量曲线。",
  },
  "pedrohcgs/claude-code-my-workflow/simulation-study": {
    titleZh: "蒙特卡洛模拟研究",
    descriptionZh:
      "输入估计量与 DGP 设定，搭建可并行复现的 R 蒙特卡洛模拟，输出偏差、覆盖率与均方误差对比表。",
  },
  "pedrohcgs/claude-code-my-workflow/differential-audit": {
    titleZh: "实现差异审计",
    descriptionZh:
      "对照同一算法的两套实现（如 R 与 Stata 或重构前后版本），逐项校验数值等价性与边界行为。",
  },
  "pedrohcgs/claude-code-my-workflow/preregister": {
    titleZh: "研究预注册",
    titleEn: "Pre-Analysis Plan & Preregistration",
    descriptionZh:
      "输入研究问题与识别策略，生成符合 OSF、AsPredicted 或 AEA RCT 注册标准的预分析计划书。",
    specZh: ["研究问题、样本范围与主要变量", "OSF / AEA RCT 预分析标准模板", "可提交的预注册计划书（PAP）"],
    specEn: ["Research question, sample & outcomes", "OSF / AEA RCT preregistration rubric", "Submission-ready pre-analysis plan"],
  },
  "pedrohcgs/claude-code-my-workflow/research-ideation": {
    titleZh: "实证选题与假说生成",
    titleEn: "Empirical Research Ideation",
    description:
      "Generate structured empirical research questions, testable hypotheses, and candidate identification strategies from a topic, phenomenon, or dataset description.",
    descriptionZh:
      "输入研究主题、现实谜题或可用数据集，生成结构化实证研究问题、可检验假说与候选因果识别策略。",
    specZh: ["研究主题、制度背景或潜在数据源", "识别策略匹配 + 可行性打分", "候选研究问题与检验假设清单"],
    specEn: ["Topic, policy shock, or data source", "Identification & feasibility scoring", "Ranked research questions & hypotheses"],
  },
  "pedrohcgs/claude-code-my-workflow/interview-me": {
    titleZh: "研究设计访谈定型",
    titleEn: "Interactive Research Design Interview",
    descriptionZh:
      "通过结构化追问把模糊想法收敛为清晰的研究设计说明书，锁定因果识别假设与估计方程。",
    specZh: ["初步研究想法或零散笔记", "苏格拉底式识别与数据追问", "结构化研究设计文档（Spec）"],
    specEn: ["Early research idea or rough notes", "Structured identification interview", "Formal empirical design specification"],
  },
  "pedrohcgs/claude-code-my-workflow/challenge": {
    titleZh: "稳健性压力测试",
    titleEn: "Specification & Robustness Stress-Test",
    descriptionZh:
      "针对既有实证结论枚举未做的替代设定与敏感性检验，定位脆弱环节并排出稳健性检验清单。",
  },
  "pedrohcgs/claude-code-my-workflow/deep-audit": {
    titleZh: "深度对抗审计",
    titleEn: "Adversarial Proof & Code Audit",
    descriptionZh:
      "对理论证明、计量推导或代码逻辑执行多视角对抗审阅，排查隐含假设、反例与边界漏洞。",
    specZh: ["理论推导稿、证明或核心代码", "对抗式反例构造与假设检验", "按严重度分级的漏洞审计报告"],
    specEn: ["Theory proof, derivation, or core code", "Adversarial counterexample & stress check", "Severity-ranked audit report"],
  },
  "pedrohcgs/claude-code-my-workflow/diagnose": {
    titleZh: "实证异常诊断",
    titleEn: "Empirical Pipeline Root-Cause Diagnosis",
    descriptionZh:
      "针对异常回归或报错管线执行系统排障：先最小化复现样例，再二分定位引入偏差的代码步骤。",
    specZh: ["报错日志或异常回归系数输出", "最小样例复现 + 管线二分定位", "根因诊断书与最小修复补丁"],
    specEn: ["Failing log or anomalous estimate", "Minimal reproducer + pipeline bisect", "Root-cause report & minimal fix"],
  },
  "pedrohcgs/claude-code-my-workflow/capture-environment": {
    titleZh: "计算环境快照",
    descriptionZh:
      "锁定 R / Python / Stata 版本、依赖锁文件与随机种子，确保审稿人与合作者一键复现。",
  },
  "pedrohcgs/claude-code-my-workflow/respond-to-referees": {
    titleZh: "审稿回复与漏回核查",
    titleEn: "Referee Response & Coverage Crosswalk",
    description:
      "Cross-reference referee reports against the revised manuscript, classify each comment's coverage status, flag unaddressed items, and draft courteous point-by-point responses.",
    descriptionZh:
      "对照审稿意见与修改稿正文逐条核查落实状态、标记未覆盖遗漏项，并生成“意见引用 → 修改定位”结构化回复信。",
  },
  "pedrohcgs/claude-code-my-workflow/data-analysis": {
    titleZh: "R 数据分析全流程",
    titleEn: "R Data Analysis Pipeline",
    description:
      "Run an end-to-end R empirical pipeline from raw dataset exploration and cleaning to fixest regressions and publication-ready tables and figures in numbered scripts.",
    descriptionZh:
      "输入原始数据集与分析目标，按规范生成数据探索、清洗、fixest 回归与表图导出的编号 R 脚本全流程。",
  },
  "pedrohcgs/claude-code-my-workflow/lit-review": {
    titleZh: "结构化文献综述",
    titleEn: "Structured Literature Review",
    description:
      "Search recent and foundational literature on a topic or anchor paper, cluster findings by theme, identify open research gaps, and output a review memo with BibTeX citations.",
    descriptionZh:
      "输入研究主题、问题或锚点论文，联网检索前沿文献并按主题流派综合，输出含 BibTeX 引用的综述报告与研究缺口。",
  },

  // ── Standalone / Curated Suites ──
  "brycewang-stanford/Awesome-Journal-Skills": {
    titleZh: "Awesome Journal Skills：按期刊定制技能包",
    descriptionZh:
      "覆盖 744 本顶刊与会议（AER、QJE、《经济研究》《管理世界》），编码审稿偏好、选刊阶梯与全流程自检。",
  },
  "hanlulong/econ-writing-skill/econ-write": {
    titleZh: "经济学论文写作全流程",
    titleEn: "Economics Paper Writing Guide",
    descriptionZh:
      "整合 Cochrane、McCloskey、Shapiro 等 50 余位经济学家写作规范，覆盖引言漏斗、识别表述与返修。",
    specZh: ["论文初稿、提纲或审稿意见", "50+ 经济学顶刊写作规范对照", "润色后章节文本与修改建议"],
    specEn: ["Draft section, outline, or referee note", "50+ top econ style & clarity rules", "Polished manuscript prose & edits"],
  },
  "jusi-aalto/strategic-revision/strategic-revision": {
    titleZh: "R&R 战略性返修规划",
    description:
      "Diagnose referee reports, separate major structural revisions from tactical edits, and build a cohesive R&R execution plan.",
    descriptionZh:
      "从审稿意见中识别决定录用的关键关切，区分结构性大改与细节修补，制定 R&R 修改路线图。",
    specZh: ["审稿意见全文与现有手稿", "核心关切分层与返修权重评估", "可执行的 R&R 返修优先级路线图"],
    specEn: ["Referee report & current manuscript", "Structural vs tactical triage", "Prioritized R&R execution roadmap"],
  },

  // ── dylantmoore/stata-skill ──
  "dylantmoore/stata-skill/stata": {
    titleZh: "Stata 计量与因果推断",
    titleEn: "Stata Econometrics & Causal Inference",
    description:
      "Write idiomatic Stata code for panel data cleaning, reghdfe fixed effects, DiD/event studies, RDD, and publication-ready esttab LaTeX tables.",
    descriptionZh:
      "编写地道 Stata 代码，覆盖面板清洗、reghdfe 高维固定效应、交叠 DiD 事件研究与 esttab 三线表。",
  },
  stata: {
    titleZh: "Stata 计量与因果推断",
    titleEn: "Stata Econometrics & Causal Inference",
    description:
      "Write idiomatic Stata code for panel data cleaning, reghdfe fixed effects, DiD/event studies, RDD, and publication-ready esttab LaTeX tables.",
    descriptionZh:
      "编写地道 Stata 代码，覆盖面板清洗、reghdfe 高维固定效应、交叠 DiD 事件研究与 esttab 三线表。",
  },
  "dylantmoore/stata-skill/stata-c-plugins": {
    titleZh: "Stata C 插件开发",
    description:
      "Build, compile, and wrap high-performance Stata C plugins with the Stata Plugin Interface SDK, safe data-flow guards, and .ado wrappers.",
    descriptionZh:
      "指导使用 Stata Plugin Interface SDK 编写高性能 C 插件与 .ado 封装，覆盖内存安全与跨平台编译。",
  },
  "dylantmoore/stata-skill/stata-skill-contributor": {
    titleZh: "Stata 技能测试与贡献",
    description:
      "Scaffold, validate, and test new Stata skills, gotcha benchmarks, and verification harnesses for the stata-skill plugin suite.",
    descriptionZh:
      "为 stata-skill 插件套件编写规范化技能文档、常见语法陷阱测试用例与自动化校验脚本。",
    specZh: ["新增 Stata 命令规范或陷阱案例", "插件目录结构 + 回归测试校验", "可直接提 PR 的规范化技能模块"],
    specEn: ["New Stata topic or gotcha benchmark", "Plugin layout + validation harness", "PR-ready stata-skill module"],
  },

  // ── meleantonio/awesome-econ-ai-stuff ──
  "literature/lit-review-assistant": {
    titleZh: "经济学文献综述助手",
    descriptionZh:
      "帮助经济学研究者进行文献检索、摘要梳理与综合，输出跨文献识别策略矩阵与研究缺口。",
  },
  "ideation/research-ideation": {
    titleZh: "经济学研究选题生成",
    descriptionZh:
      "基于谜题、政策冲击、数据连接与扩展四维框架，协助生成可检验的经济学研究问题与实证设计。",
  },
  "data/api-data-fetcher": {
    titleZh: "经济学 API 数据获取",
    descriptionZh:
      "自动生成从 FRED、世界银行、IMF 与 OECD 公开 API 拉取宏观面板指标并对齐频率的 Python 脚本。",
  },
  "data/stata-data-cleaning": {
    titleZh: "数据清洗与可复现流程",
    descriptionZh:
      "构建含缺失值解码、缩尾处理、变量标签与 assert 校验的可复现数据清洗脚本与数据字典。",
  },
  "analysis/r-econometrics": {
    titleZh: "R 因果推断与计量分析",
    descriptionZh:
      "使用 fixest、did 与 modelsummary 运行 IV、交叠 DiD、RDD 与事件研究，并导出出版级表格与图表。",
  },
  "analysis/python-panel-data": {
    titleZh: "Python 面板数据计量",
    descriptionZh:
      "使用 pandas 与 linearmodels 估计双向固定效应、随机效应与聚簇标准误面板模型并导出回归表。",
  },
  "writing/academic-paper-writer": {
    titleZh: "经济学实证论文写作",
    titleEn: "Empirical Economics Paper Writing",
    descriptionZh:
      "依据 IMRAD 结构与经济学顶刊因果表述规范，起草并润色实证论文的引言、识别设计与结果章节。",
    specZh: ["研究设计与实证结果表", "IMRAD 结构化框架 + 因果措辞规范", "符合顶刊规范的 LaTeX 论文章节"],
    specEn: ["Research design & main result tables", "IMRAD structure + causal voice guide", "Journal-ready LaTeX paper sections"],
  },
  "writing/latex-tables": {
    titleZh: "LaTeX 经济学三线表与图表",
    descriptionZh:
      "使用 booktabs 与 threeparttable 生成出版级回归三线表、描述统计表与事件研究图代码。",
  },

  // ── fcakyon/phd-skills (12) ──
  "fcakyon/phd-skills/compare": {
    titleZh: "模型训练同轮次指标对比",
    titleEn: "Same-Epoch Training Run Comparison",
    description:
      "Compare ML training runs across W&B, TensorBoard, Neptune, or MLflow at the exact same training step, separating proxy metrics from downstream evaluation targets.",
    descriptionZh:
      "跨 W&B、TensorBoard 与 MLflow 按相同训练步对齐多组模型实验曲线，剥离代理指标与下游真实效果。",
  },
  "fcakyon/phd-skills/dataset-curation": {
    titleZh: "研究数据集构建与质检",
    description:
      "Curate, validate, and document structured research datasets with schema checks, leakage audits, and reproducible build scripts.",
    descriptionZh:
      "规范化构建与清洗研究数据集，输出字段字典、数据泄漏审计报告与可复现构建脚本。",
    specZh: ["原始多源数据或采样规则", "Schema 校验 + 泄漏与分布核查", "带数据字典的清洗后数据集"],
    specEn: ["Raw data sources & sampling rules", "Schema checks & leakage audit", "Documented analysis-ready dataset"],
  },
  "fcakyon/phd-skills/debug": {
    titleZh: "GPU 训练故障取证诊断",
    titleEn: "Evidence-First GPU Run Debugging",
    description:
      "Diagnose failing, OOM, or diverging ML training runs by probing GPU stats, system logs, and checkpoints first, then validating root-cause hypotheses via short smoke runs.",
    descriptionZh:
      "针对模型训练崩溃、OOM 或指标发散，先采集 GPU 状态、系统日志与检查点取证，再通过短程烟雾测试定位根因。",
    specZh: ["异常指标、崩溃日志或训练状态", "日志/显存/检查点取证 + 烟雾测试", "可验证的故障根因定位报告"],
    specEn: ["Crash logs or diverging metrics", "System probes + smoke hypothesis test", "Evidence-backed root-cause diagnosis"],
  },
  "fcakyon/phd-skills/experiment-design": {
    titleZh: "对照与消融实验设计",
    titleEn: "Controlled & Ablation Experiment Design",
    description:
      "Design staged empirical and computational experiments with clear baselines, ablations, control specifications, and success criteria.",
    descriptionZh:
      "设计分阶段对照与消融实验方案，明确基准模型、单变量控制维度与可量化判定指标。",
    specZh: ["研究假设与待验证方法", "单变量控制 + 消融对照矩阵", "可执行实验清单与成功阈值"],
    specEn: ["Hypothesis & candidate method", "Single-variable control & ablation grid", "Executable experiment matrix"],
  },
  "fcakyon/phd-skills/latex-setup": {
    titleZh: "LaTeX 论文模板环境配置",
    description:
      "Configure clean LaTeX manuscript templates, bibliography styles, macro hygiene, and reproducible PDF build pipelines.",
    descriptionZh:
      "快速配置学术 LaTeX 模板、文献引用样式、宏包规范与零警告编译流程。",
    specZh: ["目标期刊样式或现有零散文档", "宏包清理 + 参考文献模板配置", "开箱可编译的 LaTeX 工程骨架"],
    specEn: ["Target journal style or draft files", "Macro hygiene + BibTeX setup", "Clean compiling LaTeX project"],
  },
  "fcakyon/phd-skills/launch": {
    titleZh: "长时训练任务启动前核查",
    titleEn: "Long-Run Job Pre-Flight Check",
    description:
      "Run a five-point pre-flight check before launching multi-hour GPU or cluster jobs: config diff against baseline, unique run naming, dataset path check, and monitor setup.",
    descriptionZh:
      "启动多小时 GPU 训练或集群长任务前，自动执行配置比对、防覆盖命名、数据路径与断点监控五项预检。",
    specZh: ["训练/模拟配置与启动脚本", "路径/配置 diff/监控预检清单", "零低级错误的启动与续跑指令"],
    specEn: ["Job config & launch command", "Config diff, path & monitor pre-flight", "Verified launch & restart command"],
  },
  "fcakyon/phd-skills/literature-research": {
    titleZh: "系统性文献调研",
    description:
      "Conduct structured literature discovery, relevance triage, and thematic synthesis with verified citations and research gap mapping.",
    descriptionZh:
      "执行主题检索、相关度筛选与脉络综合，产出可核验引文清单与研究边界地图。",
  },
  "fcakyon/phd-skills/paper-verification": {
    titleZh: "论文数值与公式代码核验",
    titleEn: "Paper-to-Code Four-Way Verification",
    description:
      "Verify manuscript accuracy across four dimensions: numerical results, terminology consistency, code-to-paper alignment, and mathematical formula implementation.",
    descriptionZh:
      "从正文数值、数学公式、术语一致性与代码实现四个维度，将论文手稿与底层脚本及日志逐项交叉核验。",
  },
  "paper-verification": {
    titleZh: "论文数值与公式代码核验",
    titleEn: "Paper-to-Code Four-Way Verification",
    description:
      "Verify manuscript accuracy across four dimensions: numerical results, terminology consistency, code-to-paper alignment, and mathematical formula implementation.",
    descriptionZh:
      "从正文数值、数学公式、术语一致性与代码实现四个维度，将论文手稿与底层脚本及日志逐项交叉核验。",
  },
  "fcakyon/phd-skills/paper-writing": {
    titleZh: "学术论文结构化写作",
    description:
      "Draft and polish academic manuscript sections with clear structure, claim-evidence alignment, and publication-ready LaTeX phrasing.",
    descriptionZh:
      "围绕核心论点组织学术论文章节草稿，确保论证逻辑、实证证据链与 LaTeX 表达一致。",
    specZh: ["实验结果表图与核心论点", "论点—证据对齐 + 学术修辞规范", "结构清晰的 LaTeX 论文章节"],
    specEn: ["Exhibits & core research claims", "Claim-evidence alignment & style", "Publication-ready LaTeX sections"],
  },
  "fcakyon/phd-skills/reproduce": {
    titleZh: "arXiv 论文从零代码复现",
    titleEn: "Paper Reproduction from Scratch",
    description:
      "Reproduce an arXiv paper end-to-end from PDF or URL: reconstruct unshipped scripts and hyperparameters, substitute public datasets when needed, and verify metrics via smoke runs.",
    descriptionZh:
      "从 arXiv 论文链接出发，补全未开源实现细节与超参设定，通过小样本烟雾验证完成端到端实验复现。",
  },
  "fcakyon/phd-skills/research-publishing": {
    titleZh: "论文代码开源发布整理",
    titleEn: "Research Code Release Prep",
    description:
      "Audit and package research code repositories for public release alongside a paper: scan leaked secrets and hardcoded paths, pin dependencies, and structure README and licenses.",
    descriptionZh:
      "开源发布论文配套代码前，自动扫描密钥与硬编码路径泄漏，补齐开源许可证、依赖锁与一键复现 README。",
    specZh: ["待开源的研究代码与实验脚本目录", "敏感密钥/路径扫描 + 依赖与许可证规范化", "符合发表标准的公开代码仓库与复现说明"],
    specEn: ["Research codebase & scripts", "Secret/path scan + license & dep pinning", "Release-ready public repository & README"],
  },
  "fcakyon/phd-skills/reviewer-defense": {
    titleZh: "审稿人视角预审与答辩",
    description:
      "Audit drafts from an adversarial referee perspective to surface weak identification claims, missing baselines, and rebuttal responses.",
    descriptionZh:
      "以苛刻审稿人视角预先排查论文识别漏洞与缺失稳健性检验，并准备针对性答辩要点。",
    specZh: ["论文完稿或拟投稿初稿", "对抗式审稿提问 + 证据可行性评估", "潜在拒稿点清单与预先补强方案"],
    specEn: ["Complete manuscript draft", "Adversarial referee Q&A triage", "Weakness audit & defense strategy"],
  },

  // ── lingzhi227/agent-research-skills (31) ──
  "lingzhi227/agent-research-skills/deep-research": {
    titleZh: "六阶段深度文献研究",
    descriptionZh:
      "从领域边界界定、多库检索到跨论文证据综合与缺口提炼，产出结构化综述与主题矩阵。",
  },
  "lingzhi227/agent-research-skills/literature-search": {
    titleZh: "多库学术文献检索",
    titleEn: "Multi-Database Literature Search",
    description:
      "Query Semantic Scholar, arXiv, and OpenAlex APIs in parallel to build a deduplicated paper dataset with titles, abstracts, citation counts, and verified BibTeX.",
    descriptionZh:
      "联合检索 Semantic Scholar、arXiv 与 OpenAlex 三大文献库，输出去重论文元数据清单与核验 BibTeX。",
    specZh: ["研究关键词、时间跨度与种子论文", "Semantic Scholar / arXiv 引文检索", "去重论文元数据表与 BibTeX 库"],
    specEn: ["Keywords, year window & seed papers", "Semantic Scholar / arXiv citation search", "Deduplicated paper list & BibTeX"],
  },
  "lingzhi227/agent-research-skills/research-planning": {
    titleZh: "研究计划与论文架构",
    descriptionZh:
      "根据研究问题拆解阶段里程碑、验证路径与论文章节骨架，输出可执行推进路线图。",
    specZh: ["研究目标与现有数据/算力约束", "里程碑拆解 + 论文 IMRAD 骨架", "分阶段研究推进路线图"],
    specEn: ["Research goal & resource constraints", "Milestone & paper architecture design", "Phased execution roadmap"],
  },
  "lingzhi227/agent-research-skills/atomic-decomposition": {
    titleZh: "概念—公式—代码原子拆解",
    descriptionZh:
      "将复杂研究方法拆解为自洽的原子概念，建立论文数学公式与代码实现之间的双向映射。",
    specZh: ["复杂方法论文或系统设计构想", "数学定义与代码实现双向对齐", "原子概念卡与公式—代码索引表"],
    specEn: ["Complex method paper or system idea", "Bidirectional math-to-code mapping", "Atomic concept & formula-code index"],
  },
  "lingzhi227/agent-research-skills/backward-traceability": {
    titleZh: "正文数值代码级溯源",
    descriptionZh:
      "为论文 PDF 中的每个关键数值建立回溯锚点，精确关联至生成该数值的脚本与输出行。",
    specZh: ["论文 LaTeX 手稿与实验脚本", "hypertarget / num 数值溯源标记", "全指标代码行级可追溯论文"],
    specEn: ["LaTeX draft & experiment scripts", "hypertarget / num provenance hooks", "End-to-end traceable manuscript PDF"],
  },
  "lingzhi227/agent-research-skills/citation-management": {
    titleZh: "BibTeX 引文核验与管理",
    descriptionZh:
      "自动核对 CrossRef / DBLP 官方元数据，补全缺失字段并规范化论文 BibTeX 引用条目。",
    specZh: ["论文草稿与待核验 .bib 文件", "CrossRef / DBLP 官方元数据核查", "零错漏、格式统一的 references.bib"],
    specEn: ["Draft .tex & unverified .bib file", "CrossRef / DBLP metadata verification", "Verified, normalized references.bib"],
  },
  "lingzhi227/agent-research-skills/excalidraw-skill": {
    titleZh: "科研架构图画布生成",
    titleEn: "Excalidraw Architecture Diagramming",
    descriptionZh:
      "以程序化方式创建、布局并美化科研方法流程图与系统架构图，导出矢量示意图。",
    specZh: ["方法流程或模块关系描述", "Excalidraw 节点排版与连线脚本", "可编辑矢量机制/架构示意图"],
    specEn: ["Pipeline or mechanism description", "Programmatic Excalidraw layout", "Editable vector diagram & PNG"],
  },
  "lingzhi227/agent-research-skills/experiment-design": {
    titleZh: "渐进式实验方案设计",
    titleEn: "Progressive 4-Stage Experiment Plan",
    descriptionZh:
      "按基线验证、消融对照到完整评估分阶段规划实验流程，确保每步产出可对比证据。",
    specZh: ["待验证想法与评估基准数据集", "基线 → 消融 → 稳健性分阶段规划", "分步实验配置与对比指标表"],
    specEn: ["Hypothesis & evaluation benchmarks", "Baseline → ablation staged planning", "Structured experiment protocol"],
  },
  "lingzhi227/agent-research-skills/algorithm-design": {
    titleZh: "算法伪代码与结构图",
    descriptionZh:
      "为论文方法设计规范 LaTeX 算法伪代码与 Mermaid 时序/类图，保持伪代码与代码一致。",
    specZh: ["算法逻辑与输入输出定义", "LaTeX algorithmic + UML 映射", "出版级算法伪代码与流程图"],
    specEn: ["Method logic & I/O specification", "LaTeX algorithmic + UML alignment", "Publication pseudocode & diagrams"],
  },
  "lingzhi227/agent-research-skills/code-debugging": {
    titleZh: "科研代码结构化排障",
    descriptionZh:
      "按错误归类、根因定位到最小修复的结构化流程诊断科研脚本报错并补充回归检查。",
    specZh: ["异常堆栈、错误日志与源码", "错误分类 + 上下文定位修复", "修复后可运行脚本与校验结果"],
    specEn: ["Traceback, logs & experiment code", "Error triage & root-cause repair", "Fixed script + regression check"],
  },
  "lingzhi227/agent-research-skills/experiment-code": {
    titleZh: "可复现实验代码生成",
    descriptionZh:
      "依据实验设计生成带随机种子控制、日志记录与消融开关的模块化科研实验代码。",
  },
  "lingzhi227/agent-research-skills/data-analysis": {
    titleZh: "统计分析与四轮审阅",
    titleEn: "Statistical Testing & 4-Round Review",
    descriptionZh:
      "生成统计分析与显著性检验脚本，并经过假设检查、边界验证与代码一致性的四轮审查。",
  },
  "lingzhi227/agent-research-skills/figure-generation": {
    titleZh: "科研出版级图表生成",
    descriptionZh:
      "生成符合顶刊视觉规范的矢量统计图与系数变化图，统一配色、字号与误差线标注。",
  },
  "lingzhi227/agent-research-skills/github-research": {
    titleZh: "开源代码库调研与评估",
    descriptionZh:
      "检索并评估与研究主题相关的 GitHub 仓库，拆解核心依赖、复现完整度与可复用模块。",
    specZh: ["研究主题或目标基准仓库", "源码结构审计 + 可复现性打分", "相关开源基线对比评估报告"],
    specEn: ["Research topic or target repository", "Codebase structure & repro scoring", "Evaluated baseline repo shortlist"],
  },
  "lingzhi227/agent-research-skills/latex-formatting": {
    titleZh: "期刊会议 LaTeX 版式合规",
    descriptionZh:
      "配置期刊与学术会议标准 LaTeX 模板，自动修正宏包冲突、页边距与参考文献格式。",
    specZh: ["手稿文本与目标期刊模板", "版式/引用样式/宏包合规检查", "排版规范的投稿 LaTeX 源文件"],
    specEn: ["Manuscript & venue style guide", "Package, margin & bib compliance", "Submission-compliant LaTeX source"],
  },
  "lingzhi227/agent-research-skills/math-reasoning": {
    titleZh: "数理推导与定理证明",
    descriptionZh:
      "严谨推导理论模型一阶条件与定理证明，输出符号定义表与逐步推导 LaTeX 文档。",
    specZh: ["经济模型设定或待证命题", "逐步推导 + 边界条件与符号核查", "排版完整的定理证明与符号表"],
    specEn: ["Model setup or target proposition", "Step-by-step proof & boundary checks", "Typeset LaTeX proof & notation"],
  },
  "lingzhi227/agent-research-skills/novelty-assessment": {
    titleZh: "研究创新性检索评估",
    descriptionZh:
      "通过系统化相似文献比对评估选题新颖度，识别与既有工作的实质性差异与贡献点。",
    specZh: ["初步研究问题或方法摘要", "多轮相关文献检索与重叠度比对", "创新性评分与差异化定位建议"],
    specEn: ["Research idea or method abstract", "Multi-round prior art comparison", "Novelty verdict & positioning"],
  },
  "lingzhi227/agent-research-skills/paper-assembly": {
    titleZh: "论文全流程组装编排",
    descriptionZh:
      "端到端衔接文献、实验表图、各章节手稿与编译校验，组装完整可提交论文工程。",
    specZh: ["分章节草稿、表图文件与 .bib", "跨章节交叉引用与全管线编排", "完整编译通过的论文 PDF 工程"],
    specEn: ["Sections, exhibits & bibliography", "Cross-ref & pipeline orchestration", "Complete compiled paper PDF"],
  },
  "lingzhi227/agent-research-skills/literature-review": {
    titleZh: "多视角对话式文献综述",
    titleEn: "Multi-Perspective STORM Lit Review",
    description:
      "Conduct deep literature reviews via STORM multi-persona expert Q&A simulation, synthesizing cross-disciplinary debates and structured thematic findings.",
    descriptionZh:
      "基于多专家角色问答模拟（STORM）深挖研究问题，从多元学术视角梳理争议焦点并生成结构化综述。",
    specZh: ["目标研究问题与核心文献集", "多视角归纳 + 研究分歧提炼", "主题结构化文献综述文稿"],
    specEn: ["Research question & paper corpus", "Multi-perspective synthesis & gaps", "Thematic literature review draft"],
  },
  "lingzhi227/agent-research-skills/idea-generation": {
    titleZh: "研究灵感生成与迭代",
    descriptionZh:
      "围绕领域痛点与前沿文献迭代发散选题构想，输出含动机、方法与预期贡献的候选方案。",
    specZh: ["目标子领域与现有研究痛点", "多轮启发式选题生成与收敛打分", "结构化候选研究构想清单"],
    specEn: ["Subfield focus & open puzzles", "Iterative ideation & rubric scoring", "Ranked research idea proposals"],
  },
  "lingzhi227/agent-research-skills/paper-compilation": {
    titleZh: "LaTeX 自动编译与排错",
    descriptionZh:
      "自动执行 pdflatex + bibtex 编译流程并解析告警与报错，快速定位修复缺失引用或宏包冲突。",
    specZh: ["LaTeX 工程目录与 main.tex", "pdflatex/bibtex 日志诊断与修复", "零报错编译生成的论文 PDF"],
    specEn: ["LaTeX project & main.tex", "Build log triage & error fixing", "Clean compiled paper PDF"],
  },
  "lingzhi227/agent-research-skills/paper-revision": {
    titleZh: "审稿意见映射与返修",
    descriptionZh:
      "将每条审稿意见精准映射至论文对应段落与表图，执行修改并跟踪修订覆盖率。",
    specZh: ["审稿意见清单与论文 .tex 源文件", "意见→段落定位映射与改写", "修订后手稿与改动对照表"],
    specEn: ["Reviewer comments & paper .tex", "Point-to-section mapping & edits", "Revised manuscript & change log"],
  },
  "lingzhi227/agent-research-skills/paper-writing-section": {
    titleZh: "论文分章节精准起草",
    descriptionZh:
      "针对摘要、引言、方法或讨论等单章节起草高质量学术文本，对齐全篇术语与叙事节奏。",
    specZh: ["章节目标、大纲与支撑数据", "学术结构模板 + 术语一致性校验", "可直接并入主稿的章节 LaTeX"],
    specEn: ["Section brief, outline & exhibits", "Section rubric + notation consistency", "Drop-in LaTeX manuscript section"],
  },
  "lingzhi227/agent-research-skills/rebuttal-writing": {
    titleZh: "逐条审稿回复信撰写",
    descriptionZh:
      "拆解审稿人核心质疑与补充实验要求，生成礼貌专业、证据充分的逐条回复信草稿。",
    specZh: ["审稿人提问与补充检验结果", "关切拆解 + 证据引用结构化回应", "可直接提交的 Rebuttal 回复信"],
    specEn: ["Reviewer concerns & new evidence", "Structured point-by-point rebuttal", "Submission-ready response letter"],
  },
  "lingzhi227/agent-research-skills/related-work-writing": {
    titleZh: "相关工作对比综述撰写",
    descriptionZh:
      "撰写有批判性对比与定位深度的 Related Work 章节，清晰凸显本文与现有文献的边际贡献。",
    specZh: ["本文贡献点与相关文献列表", "按脉络分组对比（非简单罗列）", "定位清晰的 Related Work 章节"],
    specEn: ["Paper contributions & related cites", "Thematic contrast (non-laundry-list)", "Well-positioned Related Work draft"],
  },
  "lingzhi227/agent-research-skills/paper-to-code": {
    titleZh: "论文方法转可运行代码",
    descriptionZh:
      "将学术论文中的模型公式与算法步骤拆解并实现为结构清晰、可端到端运行的工程代码。",
    specZh: ["论文方法章节与关键公式", "模块划分 + 核心算子与训练管线", "完整可运行的复现代码工程"],
    specEn: ["Paper method section & equations", "Modular architecture & training loop", "Clean runnable implementation repo"],
  },
  "lingzhi227/agent-research-skills/self-review": {
    titleZh: "投稿前模拟同行评审",
    titleEn: "Simulated Multi-Reviewer Pre-Check",
    description:
      "Extract text from a manuscript PDF and simulate three independent peer reviewers using structured conference/journal review rubrics to surface weaknesses before submission.",
    descriptionZh:
      "解析论文 PDF 并模拟三位独立审稿人按结构化评审维度打分，在投稿前提前暴露方法局限与实验短板。",
  },
  "lingzhi227/agent-research-skills/slide-generation": {
    titleZh: "学术汇报幻灯片与海报",
    titleEn: "Academic Slides & Poster Generator",
    description:
      "Convert a completed LaTeX paper into Beamer presentation slides or an academic conference poster by extracting key figures, tables, equations, and narrative structure.",
    descriptionZh:
      "从完整论文 LaTeX 源码提取核心图表、公式与结论，自动编排生成 Beamer 学术汇报讲稿或会议海报。",
  },
  "lingzhi227/agent-research-skills/survey-generation": {
    titleZh: "综述论文自动构建",
    descriptionZh:
      "面向选定学科主题完成文献分类体系搭建、跨研究对比分析与长篇综述文稿生成。",
    specZh: ["目标主题范围与检索文献库", "分类树构建 + 跨论文实证对比", "章节完备的学术综述初稿"],
    specEn: ["Target topic & curated corpus", "Taxonomy design + cross-paper synthesis", "Full structured survey paper draft"],
  },
  "lingzhi227/agent-research-skills/symbolic-equation": {
    titleZh: "数据驱动符号方程发现",
    descriptionZh:
      "结合大语言模型与演化搜索从观测数据中发现可解释的显式符号方程，并评估拟合误差。",
  },
  "lingzhi227/agent-research-skills/table-generation": {
    titleZh: "出版级 LaTeX 三线表",
    descriptionZh:
      "将实验或实证统计结果整理为 booktabs 三线表，规范显著性标注、最优加粗与表注。",
  },

  // ── Structural Modeling, Theory Economics & Frontier Suites ──
  "James-Traina/compound-science/structural-modeling": {
    titleZh: "结构计量建模（BLP / NFXP / MPEC）",
    titleEn: "Structural Econometric Modeling",
    descriptionZh:
      "覆盖 BLP 随机系数需求估计、动态离散选择（NFXP / MPEC / CCP）与拍卖模型，串联均衡求解、矩条件构建与数值收敛诊断。",
  },
  "James-Traina/compound-science/game-theory": {
    titleZh: "博弈论与产业组织均衡",
    titleEn: "Game Theory & Empirical IO Equilibrium",
    descriptionZh:
      "面向进入博弈、企业行为检验与动态博弈，提供纳什/贝叶斯纳什均衡求解、多重均衡筛选与部分识别工具链。",
  },
  "James-Traina/compound-science/identification-proofs": {
    titleZh: "形式化参数识别证明",
    titleEn: "Formal Identification Proofs",
    descriptionZh:
      "遵循七步规范撰写结构与因果计量识别定理：严密核查正则性条件、秩/阶条件、完备性与观测非等价性。",
    specZh: ["待识别参数 θ₀ 与观测变量原语", "秩条件 / 完备性 / 正则性七步推导", "可写入理论附录的识别证明 LaTeX"],
    specEn: ["Target parameter θ₀ & model primitives", "7-step rank & completeness derivation", "Appendix-ready identification proof"],
  },
  "James-Traina/compound-science/bayesian-estimation": {
    titleZh: "贝叶斯结构与层级估计",
    titleEn: "Bayesian Structural & Hierarchical MCMC",
    descriptionZh:
      "指导先验 elicitation、Stan / PyMC NUTS 采样、R-hat / ESS 收敛诊断及反事实后验不确定性区间传递。",
  },
  "EconSolider/dynare-copilot/dynare-copilot": {
    titleZh: "Dynare 宏观 DSGE 建模与排错",
    titleEn: "Dynare DSGE / NK / HANK Modeling",
    descriptionZh:
      "前置锁定宏观模型结构选择，先推导稳态方程再编写 .mod，严防时序约定与 Blanchard-Kahn 静默报错并输出规范 IRF 图。",
  },
  "econagora/econ-frontier-workflows/theory-model-sketching": {
    titleZh: "经济理论极简建模与均衡不动点",
    titleEn: "Minimal Economic Model Sketching",
    descriptionZh:
      "源于 Ortoleva & Sandomirskiy 讲座精粹：把理论建模视作“假设—机制—均衡”不动点搜索，先解极简 2×2 原型再推广。",
  },
  "econagora/econ-frontier-workflows/prover-verifier-judge": {
    titleZh: "数理证明三角色对抗核验",
    titleEn: "Adversarial Proof Attack & Repair",
    descriptionZh:
      "遵循 Prover—Verifier—Judge 上下文隔离协议，主动构造边界反例打击隐含假设，并给出最弱充分修补方案。",
  },
  "econagora/econ-frontier-workflows/duckdb-microdata-panel": {
    titleZh: "亿级微观面板 DuckDB 内存外管线",
    titleEn: "Out-of-Core DuckDB + Parquet Microdata",
    descriptionZh:
      "源自 Paul Goldsmith-Pinkham 实证方案：用 DuckDB + 分区 Parquet 在笔记本上流式处理亿级面板，全程 Schema 脱敏并输出损耗表。",
  },
  "econagora/econ-frontier-workflows/cross-artifact-referee-audit": {
    titleZh: "跨文稿—公式—代码投稿前总审校",
    titleEn: "Cross-Artifact Math, Code & BibTeX Audit",
    descriptionZh:
      "融合 Ben Golub 与 Refine.ink 审校范式：全局排查正文/附录符号冲突、.tex 与脚本同构性、顶刊拒稿隐患及过时工作论文引用。",
  },

  // ── Renowned Economist & Institutional GitHub Suites ──
  "meleantonio/awesome-econ-ai-stuff/latex-econ-model": {
    titleZh: "LaTeX 经济理论模型排版与推导",
    titleEn: "LaTeX Economic Model Specification",
    description:
      "Write and typeset microeconomic, macroeconomic, and game-theoretic models in LaTeX with consistent notation tables, optimization environments, and proposition-proof blocks.",
    descriptionZh:
      "在 LaTeX 中规范排版微观、宏观与博弈论数理模型，自动对齐符号定义表、最优化问题与定理—证明环境。",
  },
  "meleantonio/awesome-econ-ai-stuff/general-equilibrium-model-builder": {
    titleZh: "瓦尔拉斯一般均衡建模与求解",
    titleEn: "Walrasian General Equilibrium Builder",
    description:
      "Derive household and firm optimality conditions, verify Walras' Law and market clearing, and solve quantitative Walrasian general equilibrium models with counterfactual welfare analysis.",
    descriptionZh:
      "推导家庭与厂商一阶条件、核验瓦尔拉斯定律与市场出清，并数值求解一般均衡价格体系与政策反事实福利变化。",
  },
  "scunning1975/MixtapeTools/referee2": {
    titleZh: "Referee 2 跨语言复现与计量审计",
    titleEn: "Referee 2 Code & Deck Audit",
    description:
      "Perform systematic Referee 2 econometric code audits via independent cross-language replication (R, Stata, Python) and rhetorical/visual audits of Beamer research decks.",
    descriptionZh:
      "以苛刻审稿人视角对实证代码执行跨语言（R / Stata / Python）独立复现与计量设定审计，并审校学术汇报讲稿逻辑。",
  },
  "scunning1975/MixtapeTools/blindspot": {
    titleZh: "实证盲点与遗漏机会诊断",
    titleEn: "Empirical Blindspot & Peripheral Audit",
    description:
      "Run a peripheral-vision audit on empirical papers and output to uncover hidden threats in plain sight (vices) and overlooked analytical opportunities (virtues).",
    descriptionZh:
      "基于陌生化视角审视实证结果与论文初稿，挖掘作者习焉不察的识别隐患（Vices）与被忽略的机制/异质性亮点（Virtues）。",
  },
  "scunning1975/MixtapeTools/bibcheck": {
    titleZh: "多智能体 BibTeX 引文逐条核验",
    titleEn: "Multi-Agent BibTeX Citation Audit",
    description:
      "Spawn focused verification agents per .bib entry to confirm DOIs/URLs and catch chimera citations where author, year, title, or journal fields belong to different papers.",
    descriptionZh:
      "按条目并发核验 .bib 文献库中的 DOI 与出版信息，精准捕获张冠李戴的拼接引文、年份错位与失效链接。",
  },
  "scunning1975/MixtapeTools/beautiful_deck": {
    titleZh: "经济学修辞学 Beamer 演示定制",
    titleEn: "Rhetoric-Driven Beamer Deck Studio",
    description:
      "Design custom audience-tailored LaTeX Beamer themes, restructure talks around ethos/pathos/logos rhetoric, and compile collision-free academic presentation decks.",
    descriptionZh:
      "结合学术修辞框架（Ethos / Pathos / Logos）重构研究叙事，定制专属 LaTeX Beamer 主题并输出零排版溢出的高质量讲稿。",
  },
  "claesbackman/AI-research-feedback/review-paper": {
    titleZh: "七智能体目标期刊预审稿与核实",
    titleEn: "7-Agent Verified Journal Referee Report",
    description:
      "Run a 7-agent pre-submission referee report tailored to a target economics journal, followed by a verification pass that filters out false or marginal critiques.",
    descriptionZh:
      "针对目标经济学期刊并行运行 7 个专职审稿智能体，并通过独立核实环节剔除误报与琐碎意见，输出高信噪比预审报告。",
  },
  "claesbackman/AI-research-feedback/review-pap": {
    titleZh: "六智能体预分析计划（PAP）预审",
    titleEn: "6-Agent Pre-Analysis Plan Review",
    description:
      "Audit a pre-analysis plan (PAP) across 6 specialist agents before AEA/OSF registration to catch ambiguous estimands, underpowered splits, and missing attrition rules.",
    descriptionZh:
      "在提交 AEA / OSF 预注册前，从识别估计量、多重假设校正、样本流失规则与功效假设六个维度对预分析计划做系统体检。",
  },
  "claesbackman/AI-research-feedback/review-grant": {
    titleZh: "六智能体科研基金申请书评审",
    titleEn: "6-Agent Grant Proposal Panel Review",
    description:
      "Simulate a 6-member funding panel review for academic grant proposals targeting NSF, ERC, or foundations, scoring feasibility, novelty, budget fit, and fatal risks.",
    descriptionZh:
      "模拟由 6 位评审专家组成的基金立项评审会（适配国家自科、NSF、ERC 等），评估创新贡献、可行性风险与预算合理性。",
  },
  "claesbackman/AI-research-feedback/review-paper-code": {
    titleZh: "社科论文实证声称与代码对照审查",
    titleEn: "Empirical Claims-to-Code Review",
    description:
      "Extract main empirical claims from an economics paper, audit Stata/R/Python scripts for reproducibility and coding bugs, and verify paper-to-code alignment.",
    descriptionZh:
      "自动提取经济学论文核心实证结论，逐项比对 Stata / R / Python 代码中的样本筛选、固定效应与标准误实现是否与正文一致。",
  },
  "chrisblattman/claudeblattman/research-council": {
    titleZh: "多模型独立调研与证据综合委员会",
    titleEn: "Multi-Model Research Council",
    description:
      "Dispatch an economics or policy research question to Claude, Codex, and Gemini independently, cross-examine disagreements, and synthesize a decision-grade memo.",
    descriptionZh:
      "将研究问题并行派发给 Claude、Codex 与 Gemini 独立检索推理，交叉质询各模型分歧点并整合为有据可查的研究备忘录。",
  },
  "chrisblattman/claudeblattman/proposal-write": {
    titleZh: "研究资助申请书与立项书起草",
    titleEn: "Research Grant & LOI Proposal Writer",
    description:
      "Draft structured research funding proposals, letters of intent (LOIs), and project summaries aligned with funder priorities, empirical design, and policy impact.",
    descriptionZh:
      "基于项目背景与识别设计起草结构清晰的课题申请书、立项意向书（LOI）与项目摘要，精准对齐资助方关切与学术贡献。",
  },
  "worldbank/wb-reproducible-research-repository/wb-reproducibility-package": {
    titleZh: "世界银行官方复现包与隐私脱敏核查",
    titleEn: "World Bank Reproducibility & PII Audit",
    description:
      "Official World Bank skill that scans research data for PII leaks, audits 14 common failure flags across Stata/R/Python/Julia/MATLAB, and assembles a compliant replication package.",
    descriptionZh:
      "世界银行官方出品：先执行微观数据个人隐私（PII）安全扫描，再按 14 项复现红线核查脚本路径、随机种子与外部数据源，组装合规复现包。",
  },
  "hanlulong/econ-paper-review-skill/econ-review": {
    titleZh: "经济学顶刊级审稿报告与返修路线",
    titleEn: "Referee-Grade Economics Paper Review",
    description:
      "Write referee-grade reports on economics working papers with verified comments, inline editing notes, and a prioritized step-by-step revision plan for agents to execute.",
    descriptionZh:
      "对经济学工作论文出具顶刊审稿人标准的深度审稿报告，每条批评均经原文核实，并附带可直接交由 Agent 执行的分步修改计划。",
  },
  "hanlulong/econ-slides-skill/econ-slides": {
    titleZh: "经济学 Seminar / Job Talk 幻灯片与讲稿",
    titleEn: "Economics Seminar & Job-Talk Beamer Slides",
    description:
      "Turn an economics paper into a compiled, visually inspected LaTeX Beamer deck for seminars, conferences, job-market talks, or discussant remarks with a timed speaker script.",
    descriptionZh:
      "将经济学论文转化为 Seminar、学术会议、Job Market Talk 或评论人（Discussant）专用的 LaTeX Beamer 幻灯片，附带逐页计时讲稿与编译版面自检。",
  },
};

export function stripSkillFrontmatter(markdown: string): string {
  const normalized = markdown.replace(/\r\n?/g, "\n").replace(/\\n/g, "\n");
  return normalized.replace(/^---\s*\n[\s\S]*?\n---\s*\n?/, "").trim();
}

export function getSkillSlug(
  skill: Pick<SkillPresenterInput, "id" | "sourceSlug" | "title">,
): string {
  if (skill.sourceSlug) {
    const parts = skill.sourceSlug.split("/").filter(Boolean);
    if (parts.length > 0) return parts[parts.length - 1];
  }
  const idParts = skill.id.split("/").filter(Boolean);
  if (idParts.length > 0) return idParts[idParts.length - 1];
  return skill.title.toLowerCase().replace(/\s+/g, "-");
}

function getCuratedCopy(skill: SkillPresenterInput): CuratedSkillCopy | undefined {
  if (CURATED_SKILL_COPY[skill.id]) return CURATED_SKILL_COPY[skill.id];
  const slug = getSkillSlug(skill);
  return CURATED_SKILL_COPY[slug];
}

const CURATED_TAXONOMY_OVERRIDES: Record<string, NormalizedSkillTaxonomy> = {
  "pedrohcgs/claude-code-my-workflow/diagnose": {
    category: "分析",
    subcategory: "编程",
  },
  "fcakyon/phd-skills/launch": { category: "分析", subcategory: "编程" },
  "fcakyon/phd-skills/reproduce": { category: "分析", subcategory: "编程" },
  "lingzhi227/agent-research-skills/backward-traceability": {
    category: "投稿",
    subcategory: "复现审计",
  },
  "fcakyon/phd-skills/paper-verification": {
    category: "投稿",
    subcategory: "复现审计",
  },
  "paper-verification": { category: "投稿", subcategory: "复现审计" },
  "pedrohcgs/claude-code-my-workflow/replication-package": {
    category: "投稿",
    subcategory: "复现包",
  },
  "fcakyon/phd-skills/research-publishing": {
    category: "投稿",
    subcategory: "复现包",
  },
  "lingzhi227/agent-research-skills/atomic-decomposition": {
    category: "理论",
    subcategory: "理论建模",
  },
  "lingzhi227/agent-research-skills/math-reasoning": {
    category: "理论",
    subcategory: "数理证明",
  },
  "lingzhi227/agent-research-skills/symbolic-equation": {
    category: "理论",
    subcategory: "理论建模",
  },
  "pedrohcgs/claude-code-my-workflow/deep-audit": {
    category: "理论",
    subcategory: "数理证明",
  },
  "lingzhi227/agent-research-skills/table-generation": {
    category: "展示",
    subcategory: "三线表",
  },
};

export function normalizeSkillTaxonomy(input: {
  id?: string;
  category?: string | null;
  subcategory?: string | null;
  workflowStage?: string | null;
  title?: string | null;
}): NormalizedSkillTaxonomy {
  if (input.id && CURATED_TAXONOMY_OVERRIDES[input.id]) {
    return CURATED_TAXONOMY_OVERRIDES[input.id];
  }
  const rawCat = (input.category || "").trim();
  const rawSub = (input.subcategory || "").trim();
  const normalizedSub = SUBCATEGORY_ZH_NORMALIZE[rawSub] ?? rawSub;
  const slug = (input.id || input.title || "").toLowerCase();

  if (rawCat === "选题" || rawCat === "Discovery") {
    return { category: "选题", subcategory: normalizedSub || "选题评估" };
  }
  if (rawCat === "文献" || rawCat === "Literature" || rawCat === "综述") {
    return { category: "文献", subcategory: normalizedSub || "文献综述" };
  }
  if (
    rawCat === "理论" ||
    rawCat === "Theory" ||
    rawCat === "理论与结构" ||
    rawCat === "Theory & Structural"
  ) {
    return { category: "理论", subcategory: normalizedSub || "理论建模" };
  }
  if (rawCat === "数据" || rawCat === "Data") {
    return { category: "数据", subcategory: normalizedSub || "清洗" };
  }
  if (rawCat === "分析" || rawCat === "Analysis") {
    return { category: "分析", subcategory: normalizedSub || "计量" };
  }
  if (rawCat === "写作" || rawCat === "Writing") {
    return { category: "写作", subcategory: normalizedSub || "起草" };
  }
  if (rawCat === "展示" || rawCat === "Presentation") {
    return { category: "展示", subcategory: normalizedSub || "排版" };
  }
  if (rawCat === "投稿" || rawCat === "Submission") {
    return { category: "投稿", subcategory: normalizedSub || "投稿指南" };
  }

  if (rawCat === "Stata") {
    return { category: "分析", subcategory: "Stata" };
  }
  if (rawCat === "R") {
    return { category: "分析", subcategory: "R" };
  }

  if (rawCat === "research") {
    if (rawSub === "ideation") return { category: "选题", subcategory: "选题评估" };
    if (rawSub === "literature-review")
      return { category: "文献", subcategory: "文献综述" };
    if (rawSub === "data-collection") return { category: "数据", subcategory: "获取" };
    if (rawSub === "data-management") return { category: "数据", subcategory: "清洗" };
    if (rawSub === "econometrics") return { category: "分析", subcategory: "计量" };
    if (rawSub === "academic-writing")
      return { category: "写作", subcategory: "起草" };
    if (rawSub === "visualization") return { category: "展示", subcategory: "三线表" };
    if (rawSub === "verification")
      return { category: "投稿", subcategory: "复现审计" };
    return { category: "分析", subcategory: normalizedSub || "计量" };
  }

  if (rawCat === "literature") {
    if (rawSub === "审稿回复") return { category: "投稿", subcategory: "审稿回复" };
    if (rawSub === "研究规划") return { category: "选题", subcategory: "研究规划" };
    return { category: "文献", subcategory: normalizedSub || "检索" };
  }

  if (rawCat === "writing") {
    if (rawSub === "审稿回复") return { category: "投稿", subcategory: "审稿回复" };
    return { category: "写作", subcategory: normalizedSub || "起草" };
  }

  if (rawCat === "research-tools") {
    if (rawSub === "引用管理") return { category: "文献", subcategory: "引用管理" };
    if (rawSub === "因果推断") return { category: "分析", subcategory: "因果推断" };
    if (rawSub === "选题评估") return { category: "选题", subcategory: "选题评估" };
    return { category: "选题", subcategory: normalizedSub || "选题评估" };
  }

  if (rawCat === "coding") {
    if (rawSub === "研究规划") return { category: "选题", subcategory: "研究规划" };
    return { category: "分析", subcategory: normalizedSub || "编程" };
  }

  if (rawCat === "综合") {
    if (slug.includes("awesome-journal-skills")) {
      return { category: "投稿", subcategory: "期刊定制" };
    }
    if (slug.includes("capture-environment")) {
      return { category: "投稿", subcategory: "复现包" };
    }
    return { category: "投稿", subcategory: "复现审计" };
  }

  const stage = (input.workflowStage || "").toLowerCase();
  if (stage === "planning")
    return { category: "选题", subcategory: normalizedSub || "研究规划" };
  if (stage === "literature")
    return { category: "文献", subcategory: normalizedSub || "文献综述" };
  if (stage === "theory" || stage === "structural")
    return { category: "理论", subcategory: normalizedSub || "理论建模" };
  if (stage === "data") return { category: "数据", subcategory: normalizedSub || "清洗" };
  if (stage === "writing")
    return { category: "写作", subcategory: normalizedSub || "起草" };
  if (stage === "revision")
    return { category: "投稿", subcategory: normalizedSub || "审稿回复" };

  return { category: "分析", subcategory: normalizedSub || "计量" };
}

export function resolveCategoryFilterParam(
  rawParam: string,
): CanonicalSkillCategory | "" {
  const value = rawParam.trim();
  if (!value) return "";
  if ((CANONICAL_SKILL_CATEGORIES as readonly string[]).includes(value)) {
    return value as CanonicalSkillCategory;
  }

  const lower = value.toLowerCase();
  if (lower === "discovery" || lower === "ideation") return "选题";
  if (lower === "literature" || value === "综述") return "文献";
  if (
    value === "理论" ||
    value === "理论与结构" ||
    value === "理论与结构建模" ||
    lower === "theory" ||
    lower === "structural"
  ) {
    return "理论";
  }
  if (lower === "data") return "数据";
  if (
    lower === "analysis" ||
    lower === "stata" ||
    lower === "r" ||
    lower === "data-analysis" ||
    lower === "coding"
  ) {
    return "分析";
  }
  if (lower === "writing") return "写作";
  if (lower === "presentation") return "展示";
  if (lower === "submission" || value === "综合") return "投稿";

  return "";
}

export function getCategoryDisplayLabel(category: string, locale: string): string {
  const canonical = resolveCategoryFilterParam(category);
  if (!canonical) return category;
  return locale === "en" ? CATEGORY_LABELS[canonical].en : CATEGORY_LABELS[canonical].zh;
}

export function localizeSubcategory(
  subcategory: string | null | undefined,
  locale: string,
): string {
  if (!subcategory) return "";
  const zhSub = SUBCATEGORY_ZH_NORMALIZE[subcategory] ?? subcategory;
  if (locale === "en") {
    return SUBCATEGORY_EN_MAP[zhSub] ?? zhSub;
  }
  return zhSub;
}

export function humanizeSkillTitle(title: string): string {
  const trimmed = title.trim();
  if (!trimmed) return title;
  if (/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(trimmed)) {
    return trimmed
      .split("-")
      .map((part) => {
        if (part === "c") return "C";
        if (part === "r") return "R";
        if (part === "ai") return "AI";
        if (part === "ml") return "ML";
        if (part === "did") return "DiD";
        if (part === "latex") return "LaTeX";
        if (part === "github") return "GitHub";
        return part.charAt(0).toUpperCase() + part.slice(1);
      })
      .join(" ");
  }
  return trimmed;
}

export function isBrokenDescription(value: string | null | undefined): boolean {
  const trimmed = (value || "").trim();
  return trimmed === "" || /^[>|]-?$/.test(trimmed);
}

export function isBoilerplateDescriptionZh(value: string | null | undefined): boolean {
  const trimmed = (value || "").trim();
  if (!trimmed) return true;
  return /——来自\s+\S+\s*的学术工作流技能。?$/.test(trimmed);
}

export function extractFirstProseFromSkillMd(
  skillMd: string | null | undefined,
): string {
  if (!skillMd) return "";
  const body = stripSkillFrontmatter(skillMd);
  const lines = body.split("\n");
  let inFence = false;
  const proseLines: string[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    if (/^(`{3,}|~{3,})/.test(trimmed)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    if (!trimmed) {
      if (proseLines.length > 0) break;
      continue;
    }
    if (/^#{1,6}\s|^[-*+]\s|^\d+\.\s|^\|.*\|$|^>|^---+$/.test(trimmed)) {
      if (proseLines.length > 0) break;
      continue;
    }
    const clean = trimmed
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/`([^`]+)`/g, "$1")
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/\*([^*]+)\*/g, "$1")
      .trim();
    if (clean.length >= 12) {
      proseLines.push(clean);
      if (proseLines.join(" ").length >= 160) break;
    }
  }

  const joined = proseLines.join(" ").trim();
  if (joined.length <= 180) return joined;
  return `${joined.slice(0, 177).trimEnd()}...`;
}

export function getSkillPackInfo(
  sourceRepo: string | null | undefined,
): SkillPackInfo | null {
  if (!sourceRepo) return null;
  if (SKILL_PACK_REGISTRY[sourceRepo]) {
    return SKILL_PACK_REGISTRY[sourceRepo];
  }
  const owner = sourceRepo.split("/")[0] || sourceRepo;
  const repoName = sourceRepo.split("/")[1] || sourceRepo;
  return {
    packKey: owner.toLowerCase(),
    labelZh: repoName,
    labelEn: repoName,
    shortLabel: owner,
    authorName: owner,
    defaultPlatforms: ["Claude Code"],
  };
}

export function resolveSkillAuthor(skill: {
  author?: { id: string; name: string; avatar: string | null };
  sourceRepo?: string | null;
}): { id: string; name: string; avatar: string | null } {
  const pack = getSkillPackInfo(skill.sourceRepo);
  const rawName = (skill.author?.name || "").trim();
  const isGeneric =
    !rawName ||
    rawName === "Unknown" ||
    rawName === "imported" ||
    rawName === "system";

  if (!isGeneric && skill.author) {
    if (pack && rawName.includes(`(${pack.packKey})`)) {
      return { ...skill.author, name: pack.authorName };
    }
    return skill.author;
  }

  if (pack) {
    return {
      id: skill.author?.id || pack.packKey,
      name: pack.authorName,
      avatar: skill.author?.avatar ?? null,
    };
  }

  return skill.author ?? { id: "community", name: "EconAgora", avatar: null };
}

const PLATFORM_CANONICAL: Record<string, string> = {
  "claude-code": "Claude Code",
  "claude code": "Claude Code",
  codex: "Codex",
  cursor: "Cursor",
  "gemini-cli": "Gemini CLI",
  "gemini cli": "Gemini CLI",
  windsurf: "Windsurf",
};

export function extractSkillPlatforms(skill: SkillPresenterInput): string[] {
  const result: string[] = [];
  const add = (value: string) => {
    if (!result.includes(value)) result.push(value);
  };

  if (skill.platform) {
    for (const part of skill.platform.split(",")) {
      const key = part.trim().toLowerCase();
      if (!key) continue;
      add(PLATFORM_CANONICAL[key] ?? part.trim());
    }
  }

  const pack = getSkillPackInfo(skill.sourceRepo);
  if (result.length === 0 && pack) {
    for (const p of pack.defaultPlatforms) add(p);
  }

  const hay =
    `${skill.id} ${skill.title} ${skill.category} ${skill.subcategory ?? ""} ${(skill.tags ?? []).join(" ")}`.toLowerCase();
  if (/\bstata\b|\.do\b|reghdfe|esttab/.test(hay)) add("Stata");
  if (/\br\b|fixest|modelsummary|ggplot|tidyverse|r-econometrics/.test(hay))
    add("R");
  if (/python|pandas|linearmodels/.test(hay)) add("Python");
  if (/latex|beamer|booktabs|bibtex/.test(hay)) add("LaTeX");

  return result;
}

export function getEffectiveInstallCommand(
  skill: SkillPresenterInput,
): string | null {
  if (skill.installCommand && skill.installCommand.trim()) {
    return skill.installCommand.trim();
  }
  const pack = getSkillPackInfo(skill.sourceRepo);
  if (pack?.defaultInstallCommand) {
    return pack.defaultInstallCommand;
  }
  return null;
}

export function buildSkillDisplayTags(
  skill: SkillPresenterInput,
  normalizedCategory: CanonicalSkillCategory,
  platforms: string[],
): string[] {
  const rawTags = (skill.tags ?? []).filter(
    (t) => t && t !== skill.category && t !== normalizedCategory,
  );
  if (rawTags.length > 0) return rawTags;
  return platforms;
}

export type EnrichedSkill<T extends SkillPresenterInput = SkillPresenterInput> =
  Omit<T, "tags" | "author" | "category" | "subcategory"> & {
    tags: string[];
    rawCategory: string;
    category: CanonicalSkillCategory;
    subcategory: string;
    author: { id: string; name: string; avatar: string | null };
    platforms: string[];
    packLabelZh: string | null;
    packLabelEn: string | null;
    packShortLabel: string | null;
    packCount: number;
    commandSlug: string | null;
    effectiveInstallCommand: string | null;
  };

function cleanEnglishSkillDescription(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  const stripped = trimmed
    .replace(
      /\s+(?:USE THIS SKILL|Use this skill|Use when|Use before|Use during|Use after|Use for|Invoke for|Invoke when|NOT for|For idea-refinement use|Mirrors `\/|Requires a running canvas server|Identified gap in existing tools|One-shot generation, not multi-turn|Uses WebSearch\/WebFetch)\b[\s\S]*$/,
      "",
    )
    .trim();
  if (!stripped) return trimmed;
  return /[.!?…)"'”’]$/.test(stripped) ? stripped : `${stripped}.`;
}

export function enrichSkillForDisplay<T extends SkillPresenterInput>(
  skill: T,
  packCount = 0,
): EnrichedSkill<T> {
  const slug = getSkillSlug(skill);
  const curated = getCuratedCopy(skill);
  const taxonomy = normalizeSkillTaxonomy({
    id: skill.id,
    category: skill.category,
    subcategory: skill.subcategory,
    workflowStage: skill.workflowStage,
    title: skill.title,
  });

  const cleanTitle = curated?.titleEn || humanizeSkillTitle(skill.title);
  const titleZh = curated?.titleZh || skill.titleZh?.trim() || null;

  let description =
    curated?.description?.trim() || skill.description?.trim() || "";
  if (isBrokenDescription(description)) {
    description = extractFirstProseFromSkillMd(skill.skillMd) || "";
  }
  description = cleanEnglishSkillDescription(description);

  const descriptionZh =
    curated?.descriptionZh?.trim() ||
    (!isBoilerplateDescriptionZh(skill.descriptionZh)
      ? skill.descriptionZh?.trim() || ""
      : "");

  const pack = getSkillPackInfo(skill.sourceRepo);
  const platforms = extractSkillPlatforms(skill);
  const tags = buildSkillDisplayTags(skill, taxonomy.category, platforms);
  const author = resolveSkillAuthor({
    author: skill.author,
    sourceRepo: skill.sourceRepo,
  });
  const effectiveInstallCommand = getEffectiveInstallCommand(skill);

  return {
    ...skill,
    title: cleanTitle,
    titleZh,
    description: description || null,
    descriptionZh: descriptionZh || null,
    rawCategory: skill.category,
    category: taxonomy.category,
    subcategory: taxonomy.subcategory,
    tags,
    author,
    platforms,
    packLabelZh: pack?.labelZh ?? null,
    packLabelEn: pack?.labelEn ?? null,
    packShortLabel: pack?.shortLabel ?? null,
    packCount,
    commandSlug: slug ? `/${slug}` : null,
    effectiveInstallCommand,
  };
}

function classifyCellTone(text: string): SkillArtifactCellTone {
  const upper = text.toUpperCase();
  if (/\bPASS\b|✓|MATCH/.test(upper)) return "pass";
  if (/\bEXPLAINED\b|\bEXPL\b|\[FILL\]|\bWARN\b/.test(upper)) return "warn";
  if (/\bFAIL\b|\bDRIFT\b|✗|\bERROR\b/.test(upper)) return "fail";
  return "default";
}

function cleanMdCell(cell: string): string {
  return cell
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .trim();
}

function extractTreePreview(
  body: string,
  locale: string,
): SkillArtifactPreview | null {
  const fenceRegex = /```[\w-]*\n([\s\S]*?)```/g;
  for (const match of body.matchAll(fenceRegex)) {
    const block = match[1];
    if (!/[├└]──/.test(block)) continue;
    const rawLines = block
      .split("\n")
      .map((l) => l.trimEnd())
      .filter((l) => l.trim().length > 0 && !/^[│\s]+$/.test(l));
    if (rawLines.length < 2) continue;

    const firstLine = rawLines[0].trim();
    const hasRootLine = !/^[├└│]/.test(firstLine) && firstLine.endsWith("/");
    const title = hasRootLine
      ? firstLine
      : locale === "en"
        ? "Workspace Layout"
        : "产出目录结构";
    const treeLines = (hasRootLine ? rawLines.slice(1) : rawLines)
      .slice(0, 4)
      .map((line) => {
        const hashIdx = line.indexOf("#");
        if (hashIdx > 0) {
          const comment = line.slice(hashIdx).trim();
          return {
            tree: line.slice(0, hashIdx).trimEnd(),
            comment: comment.length > 22 ? `${comment.slice(0, 19)}...` : comment,
          };
        }
        return { tree: line };
      });

    if (treeLines.length >= 2) {
      return {
        kind: "tree",
        title,
        badge: locale === "en" ? "Scaffold" : "工程脚手架",
        lines: treeLines,
      };
    }
  }
  return null;
}

const JUNK_TABLE_PATTERN =
  /cost|price|license|mcp vs rest|score breakdown|approximate cost|\$0\./i;

function extractTablePreview(
  body: string,
  locale: string,
): SkillArtifactPreview | null {
  const lines = body.split("\n");
  let lastHeading = "";

  for (let i = 0; i < lines.length - 2; i++) {
    const hMatch = lines[i].match(/^#{1,4}\s+(.+)$/);
    if (hMatch) {
      lastHeading = cleanMdCell(hMatch[1]);
    }
    const headerLine = lines[i].trim();
    const sepLine = lines[i + 1].trim();
    if (
      !headerLine.startsWith("|") ||
      !headerLine.endsWith("|") ||
      !/^\|(?:\s*:?-+:?\s*\|)+$/.test(sepLine)
    ) {
      continue;
    }

    if (
      JUNK_TABLE_PATTERN.test(lastHeading) ||
      JUNK_TABLE_PATTERN.test(headerLine)
    ) {
      continue;
    }

    const headers = headerLine
      .slice(1, -1)
      .split("|")
      .map(cleanMdCell)
      .filter(Boolean)
      .slice(0, 4);
    if (headers.length < 2) continue;

    const parsedRows: Array<
      Array<{ text: string; tone?: SkillArtifactCellTone }>
    > = [];
    let hasLongProseOrJunk = false;

    for (let j = i + 2; j < lines.length && parsedRows.length < 3; j++) {
      const rowLine = lines[j].trim();
      if (!rowLine.startsWith("|") || !rowLine.endsWith("|")) break;
      if (JUNK_TABLE_PATTERN.test(rowLine)) {
        hasLongProseOrJunk = true;
        break;
      }
      const cells = rowLine
        .slice(1, -1)
        .split("|")
        .map(cleanMdCell)
        .slice(0, headers.length);
      if (cells.length === 0) continue;
      const isPlaceholder = cells.every(
        (c) => c === "" || c === "..." || c === "—" || c.includes("..."),
      );
      if (isPlaceholder) continue;
      if (cells.some((c) => c.length > 28)) {
        hasLongProseOrJunk = true;
        break;
      }
      while (cells.length < headers.length) cells.push("—");
      parsedRows.push(
        cells.map((c) => ({
          text: c,
          tone: classifyCellTone(c),
        })),
      );
    }

    if (!hasLongProseOrJunk && parsedRows.length >= 2) {
      return {
        kind: "table",
        title:
          lastHeading.slice(0, 28) ||
          (locale === "en" ? "Output Matrix" : "输出矩阵"),
        badge: locale === "en" ? "Matrix Output" : "输出矩阵",
        headers,
        rows: parsedRows,
      };
    }
  }
  return null;
}

const STAGE_SPEC_DEFAULTS: Record<
  CanonicalSkillCategory,
  {
    zh: [string, string, string];
    en: [string, string, string];
    badgeZh: string;
    badgeEn: string;
  }
> = {
  选题: {
    badgeZh: "选题规格",
    badgeEn: "Research Spec",
    zh: [
      "研究方向、现象谜题或可用数据",
      "识别策略匹配 + 可行性评估框架",
      "可检验假说清单与研究设计路线图",
    ],
    en: [
      "Research topic, puzzle, or dataset",
      "Identification & feasibility triage",
      "Testable hypotheses & study roadmap",
    ],
  },
  文献: {
    badgeZh: "文献产出",
    badgeEn: "Lit Deliverable",
    zh: [
      "研究主题、关键词或种子论文",
      "多库检索、引文链追踪与对比归纳",
      "去重引文库、对比矩阵与综述文稿",
    ],
    en: [
      "Topic query or seed bibliography",
      "Multi-source search & synthesis",
      "Verified citations & literature matrix",
    ],
  },
  理论: {
    badgeZh: "理论与结构",
    badgeEn: "Theory Spec",
    zh: [
      "模型原语、均衡设定或待证命题",
      "极简原型求解、反例审查或结构 GMM",
      "形式化证明附录或稳态/结构估计代码",
    ],
    en: [
      "Primitives, equilibrium or target theorem",
      "Toy solver, counterexample or GMM check",
      "Verified LaTeX proof or structural code",
    ],
  },
  数据: {
    badgeZh: "数据管线",
    badgeEn: "Data Pipeline",
    zh: [
      "原始调研/行政数据或公开 API",
      "变量解码、异常校验与样本构造",
      "可复现清洗脚本与规范化数据字典",
    ],
    en: [
      "Raw survey, admin data, or public API",
      "Schema checks, cleaning & diagnostics",
      "Reproducible scripts & codebook",
    ],
  },
  分析: {
    badgeZh: "分析交付",
    badgeEn: "Empirical Output",
    zh: [
      "分析样本、识别设定或实验脚本",
      "因果推断估计、稳健性检验与诊断",
      "规范回归表、检验图表与核验报告",
    ],
    en: [
      "Analysis dataset or model specification",
      "Econometric estimation & stress tests",
      "Regression tables, figures & diagnostics",
    ],
  },
  写作: {
    badgeZh: "写作交付",
    badgeEn: "Writing Output",
    zh: [
      "实证表图、提纲或现有章节初稿",
      "经济学 IMRAD 规范与因果表述校准",
      "符合顶刊规范的 LaTeX 正文与摘要",
    ],
    en: [
      "Empirical exhibits or draft sections",
      "IMRAD structure & causal voice polish",
      "Publication-ready LaTeX prose",
    ],
  },
  展示: {
    badgeZh: "排版展示",
    badgeEn: "Visual Output",
    zh: [
      "论文完稿、核心表图或参考文献库",
      "顶刊 LaTeX / Beamer 版式规范编排",
      "三线表、矢量图与学术汇报幻灯片",
    ],
    en: [
      "Paper draft, exhibits, or BibTeX",
      "Journal LaTeX / Beamer layout rules",
      "Publication tables, figures & slides",
    ],
  },
  投稿: {
    badgeZh: "投稿交付",
    badgeEn: "Submission Pack",
    zh: [
      "完稿手稿、输出日志或审稿意见",
      "数值一致性核查 + 期刊规范对照",
      "AEA 复现包、核查表与逐条返修信",
    ],
    en: [
      "Manuscript, logs, or referee report",
      "Reproducibility audit & venue rubric",
      "DCAS package & point-by-point rebuttal",
    ],
  },
};

const BADGE_IMG_PATTERN =
  /shields\.io|badge|travis-ci|codecov|github\.com\/[^/]+\/[^/]+\/(?:actions|workflows)|circleci/i;

function extractImagePreview(
  body: string,
  skill: SkillPresenterInput,
  locale: string,
): SkillArtifactPreview | null {
  const mdImgRegex = /!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  const htmlImgRegex = /<img[^>]+src=["']([^"']+)["'][^>]*>/gi;

  const candidates: Array<{ alt: string; rawSrc: string }> = [];
  for (const m of body.matchAll(mdImgRegex)) {
    candidates.push({ alt: m[1]?.trim() || "", rawSrc: m[2].trim() });
  }
  for (const m of body.matchAll(htmlImgRegex)) {
    const altMatch = m[0].match(/alt=["']([^"']*)["']/i);
    candidates.push({ alt: altMatch?.[1]?.trim() || "", rawSrc: m[1].trim() });
  }

  for (const c of candidates) {
    if (!c.rawSrc || BADGE_IMG_PATTERN.test(c.rawSrc)) continue;
    let resolvedSrc = c.rawSrc;
    if (!/^https?:\/\//i.test(resolvedSrc)) {
      if (skill.sourceUrl) {
        try {
          resolvedSrc = new URL(resolvedSrc, skill.sourceUrl).toString();
        } catch {
          continue;
        }
      } else {
        continue;
      }
    }
    return {
      kind: "image",
      badge: locale === "en" ? "Skill Figure" : "原始示意图",
      src: resolvedSrc,
      alt: c.alt || skill.title,
    };
  }
  return null;
}

function extractCodePreview(
  body: string,
  skill: SkillPresenterInput,
  locale: string,
): SkillArtifactPreview | null {
  const fenceRegex = /```([\w+-]*)\n([\s\S]*?)```/g;
  for (const match of body.matchAll(fenceRegex)) {
    const rawLang = (match[1] || "").trim().toLowerCase();
    const block = match[2];
    if (/[├└]──/.test(block)) continue;
    if (
      rawLang === "json" ||
      rawLang === "jsonl" ||
      /^\s*[\[{]\s*"[^"]+"\s*:/.test(block)
    ) {
      continue;
    }
    const rawLines = block
      .split("\n")
      .map((l) => l.replace(/\t/g, "  ").trimEnd())
      .filter((l) => l.trim().length > 0);
    if (rawLines.length < 2) continue;

    const langLabel = rawLang
      ? rawLang.toUpperCase().slice(0, 8)
      : "SCRIPT";
    const slug = getSkillSlug(skill);
    const extMap: Record<string, string> = {
      stata: ".do",
      do: ".do",
      r: ".R",
      python: ".py",
      py: ".py",
      latex: ".tex",
      tex: ".tex",
      c: ".c",
      cpp: ".cpp",
      sql: ".sql",
      json: ".json",
      yaml: ".yaml",
      yml: ".yaml",
      bash: ".sh",
      sh: ".sh",
    };
    const ext = extMap[rawLang] || "";
    const fileLabel = ext ? `${slug}${ext}` : slug || "workflow";

    return {
      kind: "code",
      badge: locale === "en" ? `${langLabel} Snippet` : `${langLabel} 示例`,
      lang: langLabel,
      fileLabel,
      lines: rawLines.slice(0, 4).map((l) => (l.length > 56 ? `${l.slice(0, 53)}...` : l)),
    };
  }
  return null;
}

function buildMemoPreview(
  skill: SkillPresenterInput,
  category: CanonicalSkillCategory,
  locale: string,
): SkillArtifactPreview {
  const curated = getCuratedCopy(skill);
  const defaults = STAGE_SPEC_DEFAULTS[category];
  const isEn = locale === "en";
  const slug = getSkillSlug(skill);

  if (isEn) {
    const rawDesc =
      !isBrokenDescription(skill.description) && skill.description
        ? skill.description.trim()
        : curated?.description || extractFirstProseFromSkillMd(skill.skillMd);
    const lines = curated?.specEn ?? [
      defaults.en[0],
      rawDesc
        ? rawDesc.split(/[.;]/)[0].trim().slice(0, 48) || defaults.en[1]
        : defaults.en[1],
      defaults.en[2],
    ];
    return {
      kind: "document",
      variant: "memo",
      badge: defaults.badgeEn,
      headerLeft: `${slug}.md`,
      headerRight: STAGE_SALON_META[category].shortEn,
      lines: [
        { prefix: "Input", text: lines[0] },
        { prefix: "Method", text: lines[1], tone: "bold" },
        { prefix: "Output", text: lines[2], tone: "pass" },
      ],
    };
  }

  const zhDesc =
    curated?.descriptionZh ||
    (!isBoilerplateDescriptionZh(skill.descriptionZh)
      ? skill.descriptionZh?.trim()
      : "");
  const lines = curated?.specZh ?? [
    defaults.zh[0],
    zhDesc
      ? zhDesc.split(/[，。；]/)[0].trim().slice(0, 28) || defaults.zh[1]
      : defaults.zh[1],
    defaults.zh[2],
  ];

  return {
    kind: "document",
    variant: "memo",
    badge: defaults.badgeZh,
    headerLeft: `${slug}.md`,
    headerRight: STAGE_SALON_META[category].shortZh,
    lines: [
      { prefix: "输入", text: lines[0] },
      { prefix: "方法", text: lines[1], tone: "bold" },
      { prefix: "产出", text: lines[2], tone: "pass" },
    ],
  };
}

export function extractSkillArtifact(
  skill: SkillPresenterInput,
  locale: string,
): SkillArtifactPreview {
  const body = stripSkillFrontmatter(skill.skillMd || "");

  // 1. If the skill's own SKILL.md embeds a schematic/figure image, display it directly.
  if (body) {
    const img = extractImagePreview(body, skill, locale);
    if (img) return img;
  }

  // 2. Bespoke content-specific schematic crafted from the skill's actual SKILL.md.
  const slug = getSkillSlug(skill);
  const bespoke =
    BESPOKE_SKILL_SCHEMATICS[skill.id] ?? BESPOKE_SKILL_SCHEMATICS[slug];
  if (bespoke) {
    return locale === "en" ? bespoke.en : bespoke.zh;
  }

  // 3. Dynamic extraction from SKILL.md for newly published skills.
  const taxonomy = normalizeSkillTaxonomy({
    id: skill.id,
    category: skill.category,
    subcategory: skill.subcategory,
    workflowStage: skill.workflowStage,
    title: skill.title,
  });

  if (body) {
    const tree = extractTreePreview(body, locale);
    if (tree) return tree;

    const table = extractTablePreview(body, locale);
    if (table) return table;

    const code = extractCodePreview(body, skill, locale);
    if (code) return code;
  }

  return buildMemoPreview(skill, taxonomy.category, locale);
}

export function formatSkillShowcasePreview(skill: SkillPresenterInput): string {
  const artifact = extractSkillArtifact(skill, "en");
  switch (artifact.kind) {
    case "image":
      return `[${artifact.badge}] ${artifact.alt} (${artifact.src})`;
    case "booktabs":
      return [
        `# ${artifact.caption}`,
        `| ${artifact.headers.join(" | ")} |`,
        `| ${artifact.headers.map(() => "---").join(" | ")} |`,
        ...artifact.rows.map(
          (r) => `| ${r.label} | ${r.cells.map((c) => c.text).join(" | ")} |`,
        ),
      ].join("\n");
    case "chart": {
      const body = stripSkillFrontmatter(skill.skillMd || "");
      const snippet = body
        .split("\n")
        .filter((l) => l.trim().length > 0)
        .slice(0, 5)
        .join("\n");
      return `[${artifact.badge}] ${artifact.figTitle} — ${artifact.captionLeft} · ${artifact.captionRight}\n\n${snippet}`;
    }
    case "diff":
      return [
        `# ${artifact.fileLabel}`,
        `${artifact.wrongLabel}: ${artifact.wrongCode}`,
        `${artifact.rightLabel}: ${artifact.rightCode}`,
        artifact.footerCmd || "",
      ]
        .filter(Boolean)
        .join("\n");
    case "code":
      return [
        `# ${artifact.fileLabel} [${artifact.lang}]`,
        ...artifact.lines,
        artifact.outputLine || "",
      ]
        .filter(Boolean)
        .join("\n");
    case "slide":
      return [
        `# ${artifact.slideTitle} (${artifact.deckTheme})`,
        ...artifact.bullets.map((b) => `- ${b}`),
        `${artifact.miniMetric.label}: ${artifact.miniMetric.value}`,
      ].join("\n");
    case "diagram":
      return [
        `# ${artifact.title}`,
        ...artifact.nodes.map((n) => `[${n.tag}] ${n.title} — ${n.detail}`),
      ].join("\n");
    case "document":
      return [
        `# ${artifact.headerLeft}`,
        ...artifact.lines.map((l) =>
          l.prefix ? `${l.prefix} ${l.text}` : l.text,
        ),
        artifact.footer || "",
      ]
        .filter(Boolean)
        .join("\n");
    case "table": {
      const header = `| ${artifact.headers.join(" | ")} |`;
      const sep = `| ${artifact.headers.map(() => "---").join(" | ")} |`;
      const rows = artifact.rows.map(
        (r) => `| ${r.map((c) => c.text).join(" | ")} |`,
      );
      return [`# ${artifact.title}`, "", header, sep, ...rows].join("\n");
    }
    case "tree":
      return [
        artifact.title,
        ...artifact.lines.map((l) =>
          l.comment ? `${l.tree}  ${l.comment}` : l.tree,
        ),
      ].join("\n");
  }
}

export function resolveSkillRelativeHref(
  href: string | undefined,
  ctx: SkillLinkContext,
): { href: string; internal: boolean } {
  if (!href) return { href: "#", internal: false };
  const trimmed = href.trim();
  if (
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("mailto:") ||
    trimmed.startsWith("#") ||
    trimmed.startsWith("/")
  ) {
    return { href: trimmed, internal: trimmed.startsWith("/") };
  }

  const hashIdx = trimmed.indexOf("#");
  const rawPath = hashIdx >= 0 ? trimmed.slice(0, hashIdx) : trimmed;
  const hash = hashIdx >= 0 ? trimmed.slice(hashIdx) : "";
  const cleanPath = rawPath.split("?")[0];

  const siblingMatch = cleanPath.match(
    /^(?:\.\.?\/)+([a-z0-9-]+)(?:\/SKILL\.md)?\/?$/i,
  );
  if (siblingMatch && ctx.sourceRepo) {
    const slug = siblingMatch[1];
    if (ctx.siblingSlugs.includes(slug)) {
      return {
        href: `/skills/${ctx.sourceRepo}/${slug}${hash}`,
        internal: true,
      };
    }
  }

  if (ctx.sourceUrl) {
    const rawGh = ctx.sourceUrl.match(
      /^https:\/\/raw\.githubusercontent\.com\/([^/]+)\/([^/]+)\/([^/]+)\/(.+)$/,
    );
    if (rawGh) {
      const [, owner, repo, branch, filePath] = rawGh;
      try {
        const resolved = new URL(
          cleanPath,
          `https://github-relative.invalid/${filePath}`,
        );
        const repoPath = resolved.pathname.replace(/^\/+/, "");
        return {
          href: `https://github.com/${owner}/${repo}/blob/${branch}/${repoPath}${hash}`,
          internal: false,
        };
      } catch {
        // Fallback below
      }
    }
  }

  if (ctx.sourceRepo) {
    return {
      href: `https://github.com/${ctx.sourceRepo}`,
      internal: false,
    };
  }

  return { href: trimmed, internal: false };
}

export function getSkillDownloadUrl(skill: {
  sourceUrl?: string | null;
  sourceRepo?: string | null;
  repoFolder?: string | null;
  sourceSlug?: string | null;
}): string | null {
  if (skill.sourceUrl) return skill.sourceUrl;
  if (
    skill.sourceRepo === "meleantonio/awesome-econ-ai-stuff" &&
    skill.repoFolder &&
    skill.sourceSlug
  ) {
    return `https://raw.githubusercontent.com/${skill.sourceRepo}/main/_skills/${encodeURIComponent(skill.repoFolder)}/${encodeURIComponent(skill.sourceSlug)}`;
  }
  return null;
}

export function buildAgentImportPrompt(
  skill: SkillPresenterInput & { effectiveInstallCommand?: string | null },
  locale: string,
  agentName?: string,
): string {
  const effectiveCmd =
    skill.effectiveInstallCommand ?? getEffectiveInstallCommand(skill);
  const downloadUrl = getSkillDownloadUrl(skill);
  const isInternalCurated = Boolean(skill.sourceRepo?.startsWith("econagora/"));
  const hasRemoteGithub = Boolean(skill.sourceRepo && !isInternalCurated);
  const effectiveDownloadUrl = isInternalCurated ? null : downloadUrl;
  const fallbackPageUrl = skill.id
    ? `https://econagora.com/${locale === "en" ? "en" : "zh"}/skills/${skill.id}`
    : "https://econagora.com/skills";
  const repoUrl = hasRemoteGithub
    ? `https://github.com/${skill.sourceRepo}`
    : skill.sourceUrl || downloadUrl || fallbackPageUrl;
  const resolvedAgent =
    agentName?.trim() ||
    (locale === "en"
      ? "your AI coding agent (e.g., Claude Code, Codex, or Cursor)"
      : "当前 AI Agent（如 Claude Code / Codex / Cursor）");
  const shouldEmbedSkillMd =
    Boolean(skill.skillMd?.trim()) &&
    (isInternalCurated || (!hasRemoteGithub && !effectiveDownloadUrl));
  const skillMdSnippet = shouldEmbedSkillMd ? skill.skillMd!.trim() : "";

  if (locale === "en") {
    const cmdPart = effectiveCmd
      ? `\n\nOfficial install command:\n${effectiveCmd}`
      : "";
    const urlPart = effectiveDownloadUrl
      ? `\n\nSKILL.md URL: ${effectiveDownloadUrl}`
      : "";
    const mdPart = skillMdSnippet
      ? `\n\nSKILL.md specification:\n\`\`\`markdown\n${skillMdSnippet}\n\`\`\``
      : "";
    const sourceLabel = isInternalCurated ? "Reference source" : "Source repository";
    return `Please install the "${skill.title}" academic skill for ${resolvedAgent}.\n\n${sourceLabel}: ${repoUrl}${urlPart}${cmdPart}${mdPart}\n\nInstall it into ${resolvedAgent} following best practices, briefly explain its inputs and deliverables, and provide a quick example in an economics research workflow.`;
  }

  const cmdPart = effectiveCmd ? `\n\n官方安装命令：\n${effectiveCmd}` : "";
  const urlPart = effectiveDownloadUrl
    ? `\n\nSkill 文件地址（SKILL.md）：${effectiveDownloadUrl}`
    : "";
  const mdPart = skillMdSnippet
    ? `\n\nSKILL.md 内容：\n\`\`\`markdown\n${skillMdSnippet}\n\`\`\``
    : "";
  const sourceLabel = isInternalCurated ? "参考来源" : "源仓库地址";
  return `请为我安装「${skill.titleZh || skill.title}」学术研究技能。\n\n${sourceLabel}：${repoUrl}${urlPart}${cmdPart}${mdPart}\n\n请按照 ${resolvedAgent} 的最佳实践规范完成安装，简要说明它的输入与产出，并给一段经济学研究场景的使用示例。`;
}

export function buildSuiteAgentImportPrompt(
  repo: string,
  pack: SkillPackInfo,
  locale: string,
): string | null {
  if (!repo || repo.startsWith("econagora/")) {
    return null;
  }
  const repoUrl = `https://github.com/${repo}`;
  const cmd = pack.defaultInstallCommand?.trim() || "";
  if (locale === "en") {
    const cmdPart = cmd ? `\n\nOfficial install command:\n${cmd}` : "";
    return `Please install the "${pack.labelEn}" academic skill suite (${pack.affiliationEn || pack.authorName}) into my current AI coding agent (e.g., Claude Code, Codex, or Cursor).\n\nSource repository: ${repoUrl}${cmdPart}\n\nInspect the repository's skill directory structure, install the skills following my agent's best practices, and summarize the available slash commands and how they fit together.`;
  }
  const cmdPart = cmd ? `\n\n官方推荐安装命令：\n${cmd}` : "";
  return `请为我当前使用的 AI Agent（如 Claude Code / Codex / Cursor）安装「${pack.labelZh}」（${pack.affiliationZh || pack.authorName}）。\n\n源仓库地址：${repoUrl}${cmdPart}\n\n请读取该仓库的技能目录结构并按最佳实践完成安装，随后简要列出套件内包含的技能命令及上下游配合方式。`;
}

export function buildSkillInstallAction(
  skill: SkillPresenterInput & { effectiveInstallCommand?: string | null },
  locale: string,
  agentName = "Claude Code",
): {
  mode: "command" | "prompt";
  copyText: string;
  buttonLabel: string;
  copiedLabel: string;
} {
  const effectiveCmd =
    skill.effectiveInstallCommand ?? getEffectiveInstallCommand(skill);
  if (effectiveCmd) {
    return {
      mode: "command",
      copyText: effectiveCmd,
      buttonLabel: locale === "en" ? "Install" : "一键安装",
      copiedLabel: locale === "en" ? "Copied" : "已复制",
    };
  }

  return {
    mode: "prompt",
    copyText: buildAgentImportPrompt(skill, locale, agentName),
    buttonLabel: locale === "en" ? "Install" : "一键安装",
    copiedLabel: locale === "en" ? "Copied" : "已复制",
  };
}

const FLAGSHIP_IDS = new Set([
  "pedrohcgs/claude-code-my-workflow/audit-reproducibility",
  "pedrohcgs/claude-code-my-workflow/stata-replication",
  "pedrohcgs/claude-code-my-workflow/data-analysis",
  "pedrohcgs/claude-code-my-workflow/respond-to-referees",
  "pedrohcgs/claude-code-my-workflow/replication-package",
  "pedrohcgs/claude-code-my-workflow/power-analysis",
  "pedrohcgs/claude-code-my-workflow/simulation-study",
  "pedrohcgs/claude-code-my-workflow/differential-audit",
  "pedrohcgs/claude-code-my-workflow/lit-review",
  "brycewang-stanford/Awesome-Journal-Skills",
  "hanlulong/econ-writing-skill/econ-write",
  "dylantmoore/stata-skill/stata",
  "literature/lit-review-assistant",
  "analysis/r-econometrics",
  "analysis/python-panel-data",
  "writing/latex-tables",
  "lingzhi227/agent-research-skills/deep-research",
  "lingzhi227/agent-research-skills/table-generation",
  "lingzhi227/agent-research-skills/figure-generation",
  "fcakyon/phd-skills/reproduce",
  "James-Traina/compound-science/structural-modeling",
  "EconSolider/dynare-copilot/dynare-copilot",
  "econagora/econ-frontier-workflows/theory-model-sketching",
  "econagora/econ-frontier-workflows/prover-verifier-judge",
  "econagora/econ-frontier-workflows/duckdb-microdata-panel",
  "econagora/econ-frontier-workflows/cross-artifact-referee-audit",
  "meleantonio/awesome-econ-ai-stuff/general-equilibrium-model-builder",
  "scunning1975/MixtapeTools/referee2",
  "claesbackman/AI-research-feedback/review-paper",
  "worldbank/wb-reproducible-research-repository/wb-reproducibility-package",
  "hanlulong/econ-paper-review-skill/econ-review",
  "hanlulong/econ-slides-skill/econ-slides",
]);

export function isFlagshipSkill(skill: {
  id: string;
  likeCount?: number | null;
}): boolean {
  return FLAGSHIP_IDS.has(skill.id) || (skill.likeCount ?? 0) >= 2;
}

const DOMAIN_TOOL_SET = new Set(["Stata", "R", "Python", "LaTeX"]);

export function formatSkillRuntimeSummary(platforms: string[] = []): string {
  const cleaned = Array.from(
    new Set(platforms.map((p) => p.trim()).filter(Boolean)),
  );
  if (cleaned.length === 0) return "Claude Code";

  const agents = cleaned.filter((p) => !DOMAIN_TOOL_SET.has(p));
  const domainTools = cleaned.filter((p) => DOMAIN_TOOL_SET.has(p));

  if (agents.length > 0 && domainTools.length > 0) {
    return `${agents[0]} · ${domainTools[0]}`;
  }
  return cleaned.slice(0, 2).join(" · ");
}

function computeFeaturedScore(skill: EnrichedSkill): number {
  let score = 0;
  if (FLAGSHIP_IDS.has(skill.id)) score += 60;
  if (skill.effectiveInstallCommand) score += 18;
  if (skill.descriptionZh) score += 12;
  if (skill.description && !isBrokenDescription(skill.description)) score += 10;
  score += Math.min(
    (skill.likeCount ?? 0) * 15 + (skill.viewCount ?? 0) * 3,
    45,
  );
  const mdLen = skill.skillMd?.length ?? 0;
  if (mdLen >= 3000) score += 10;
  else if (mdLen >= 1500) score += 5;
  return score;
}

export function sortSkills<T extends EnrichedSkill>(
  skills: T[],
  mode: SkillSortMode = "featured",
): T[] {
  const copy = [...skills];
  if (mode === "views") {
    return copy.sort(
      (a, b) =>
        (b.viewCount ?? 0) - (a.viewCount ?? 0) ||
        (b.likeCount ?? 0) - (a.likeCount ?? 0) ||
        String(b.createdAt ?? "").localeCompare(String(a.createdAt ?? "")),
    );
  }
  if (mode === "likes") {
    return copy.sort(
      (a, b) =>
        (b.likeCount ?? 0) - (a.likeCount ?? 0) ||
        (b.viewCount ?? 0) - (a.viewCount ?? 0) ||
        String(b.createdAt ?? "").localeCompare(String(a.createdAt ?? "")),
    );
  }
  if (mode === "newest") {
    return copy.sort((a, b) =>
      String(b.createdAt ?? "").localeCompare(String(a.createdAt ?? "")),
    );
  }

  copy.sort(
    (a, b) =>
      computeFeaturedScore(b) - computeFeaturedScore(a) ||
      (b.likeCount ?? 0) - (a.likeCount ?? 0) ||
      (b.viewCount ?? 0) - (a.viewCount ?? 0),
  );

  const diversified: T[] = [];
  const remaining = [...copy];
  const recentPacks: string[] = [];

  while (remaining.length > 0 && diversified.length < 24) {
    const lastTwoSame =
      recentPacks.length >= 2 &&
      recentPacks[recentPacks.length - 1] === recentPacks[recentPacks.length - 2];
    const blockedPack = lastTwoSame
      ? recentPacks[recentPacks.length - 1]
      : null;

    let pickIndex = 0;
    if (blockedPack) {
      const altIndex = remaining.findIndex(
        (item) => (item.sourceRepo || item.id) !== blockedPack,
      );
      if (altIndex !== -1) {
        pickIndex = altIndex;
      }
    }

    const [picked] = remaining.splice(pickIndex, 1);
    diversified.push(picked);
    recentPacks.push(picked.sourceRepo || picked.id);
  }

  return [...diversified, ...remaining];
}
