export type SkillArtifactCellTone =
  | "pass"
  | "warn"
  | "fail"
  | "bold"
  | "underline"
  | "accent"
  | "muted"
  | "default";

export type SkillChartVariant =
  | "event-study"
  | "rdd"
  | "spec-curve"
  | "power-curves"
  | "matplot-grid"
  | "epoch-sync"
  | "symbolic-fit"
  | "dist-leakage";

export type SkillArtifactPreview =
  | {
      kind: "image";
      badge: string;
      src: string;
      alt: string;
      caption?: string;
    }
  | {
      kind: "booktabs";
      badge: string;
      caption: string;
      note?: string;
      headers: string[];
      rows: Array<{
        label: string;
        cells: Array<{
          text: string;
          sub?: string;
          tone?: SkillArtifactCellTone;
        }>;
      }>;
      footerRows?: Array<{ label: string; values: string[] }>;
    }
  | {
      kind: "chart";
      variant: SkillChartVariant;
      badge: string;
      figTitle: string;
      captionLeft: string;
      captionRight: string;
    }
  | {
      kind: "diff";
      badge: string;
      fileLabel: string;
      wrongLabel: string;
      wrongCode: string;
      rightLabel: string;
      rightCode: string;
      footerCmd?: string;
    }
  | {
      kind: "code";
      badge: string;
      lang: string;
      fileLabel: string;
      lines: string[];
      outputLine?: string;
    }
  | {
      kind: "slide";
      badge: string;
      deckTheme: string;
      slideTitle: string;
      bullets: [string, string, string];
      miniMetric: { label: string; value: string; sub: string };
      frameNo: string;
    }
  | {
      kind: "diagram";
      variant: "pipeline" | "funnel" | "canvas" | "bridge";
      badge: string;
      title: string;
      nodes: Array<{
        tag: string;
        title: string;
        detail: string;
        status?: "done" | "active" | "accent";
      }>;
    }
  | {
      kind: "document";
      variant: "algorithm" | "proof" | "rebuttal" | "scorecard" | "memo";
      badge: string;
      headerLeft: string;
      headerRight?: string;
      lines: Array<{
        prefix?: string;
        text: string;
        tone?: SkillArtifactCellTone;
      }>;
      footer?: string;
    }
  | {
      kind: "table";
      title: string;
      badge: string;
      headers: string[];
      rows: Array<Array<{ text: string; tone?: SkillArtifactCellTone }>>;
    }
  | {
      kind: "tree";
      title: string;
      badge: string;
      lines: Array<{ tree: string; comment?: string }>;
    };

export interface LocalizedSkillSchematic {
  zh: SkillArtifactPreview;
  en: SkillArtifactPreview;
}

function sameBoth(preview: SkillArtifactPreview): LocalizedSkillSchematic {
  return { zh: preview, en: preview };
}

/**
 * Bespoke, content-driven visual schematics grounded in each skill's actual SKILL.md
 * instructions, scripts, equations, tables, and outputs across all 73 published skills.
 */
export const BESPOKE_SKILL_SCHEMATICS: Record<string, LocalizedSkillSchematic> = {
  // ═══════════════════════════════════════════════════════════════════════════
  // 1. TABLES & ECONOMETRIC ESTIMATION OUTPUTS (Distinct per skill!)
  // ═══════════════════════════════════════════════════════════════════════════

  "lingzhi227/agent-research-skills/table-generation": {
    zh: {
      kind: "booktabs",
      badge: "Booktabs 对比/消融表",
      caption: "Table 1: Main & Ablation Results",
      note: "Bold: 最优 · Underline: 次优",
      headers: ["Method", "Gate", "Acc. ↑", "RMSE ↓"],
      rows: [
        {
          label: "Baseline",
          cells: [
            { text: "—", tone: "muted" },
            { text: "79.4±0.8" },
            { text: "0.184" },
          ],
        },
        {
          label: "Ours w/o Gate",
          cells: [
            { text: "—", tone: "muted" },
            { text: "84.2±0.6", tone: "underline" },
            { text: "0.131", tone: "underline" },
          ],
        },
        {
          label: "Ours (Full)",
          cells: [
            { text: "✓", tone: "pass" },
            { text: "86.7±0.4", tone: "bold" },
            { text: "0.108", tone: "bold" },
          ],
        },
      ],
    },
    en: {
      kind: "booktabs",
      badge: "Booktabs Benchmark",
      caption: "Table 1: Main & Ablation Results",
      note: "Bold: 1st · Underline: 2nd",
      headers: ["Method", "Gate", "Acc. ↑", "RMSE ↓"],
      rows: [
        {
          label: "Baseline",
          cells: [
            { text: "—", tone: "muted" },
            { text: "79.4±0.8" },
            { text: "0.184" },
          ],
        },
        {
          label: "Ours w/o Gate",
          cells: [
            { text: "—", tone: "muted" },
            { text: "84.2±0.6", tone: "underline" },
            { text: "0.131", tone: "underline" },
          ],
        },
        {
          label: "Ours (Full)",
          cells: [
            { text: "✓", tone: "pass" },
            { text: "86.7±0.4", tone: "bold" },
            { text: "0.108", tone: "bold" },
          ],
        },
      ],
    },
  },

  "writing/latex-tables": {
    zh: {
      kind: "booktabs",
      badge: "threeparttable 三线表",
      caption: "Table 2: Effect of Treatment on Outcome",
      note: "* p<.10, ** p<.05, *** p<.01",
      headers: ["Variable", "(1)", "(2)", "(3)"],
      rows: [
        {
          label: "Treatment",
          cells: [
            { text: "0.125***", sub: "(0.041)", tone: "bold" },
            { text: "0.118***", sub: "(0.039)", tone: "bold" },
            { text: "0.102**", sub: "(0.046)", tone: "bold" },
          ],
        },
      ],
      footerRows: [
        { label: "Controls / FE", values: ["No / No", "Yes / No", "Yes / Yes"] },
        { label: "N (R²)", values: ["2,145 (.18)", "2,145 (.24)", "2,145 (.31)"] },
      ],
    },
    en: {
      kind: "booktabs",
      badge: "threeparttable",
      caption: "Table 2: Effect of Treatment on Outcome",
      note: "* p<.10, ** p<.05, *** p<.01",
      headers: ["Variable", "(1)", "(2)", "(3)"],
      rows: [
        {
          label: "Treatment",
          cells: [
            { text: "0.125***", sub: "(0.041)", tone: "bold" },
            { text: "0.118***", sub: "(0.039)", tone: "bold" },
            { text: "0.102**", sub: "(0.046)", tone: "bold" },
          ],
        },
      ],
      footerRows: [
        { label: "Controls / FE", values: ["No / No", "Yes / No", "Yes / Yes"] },
        { label: "N (R²)", values: ["2,145 (.18)", "2,145 (.24)", "2,145 (.31)"] },
      ],
    },
  },

  "analysis/python-panel-data": {
    zh: {
      kind: "booktabs",
      badge: "PanelOLS 估计摘要",
      caption: "PanelOLS: log_tfp ~ Treat×Post + EntityFE",
      note: "Cov: Clustered (firm_id)",
      headers: ["Parameter", "Coef.", "t-stat", "P>|t|"],
      rows: [
        {
          label: "Treat × Post",
          cells: [
            { text: "0.0842", tone: "bold" },
            { text: "3.494" },
            { text: "0.0005", tone: "pass" },
          ],
        },
        {
          label: "log(Assets)",
          cells: [
            { text: "0.2190" },
            { text: "6.120" },
            { text: "0.0000", tone: "muted" },
          ],
        },
      ],
      footerRows: [
        { label: "Effects", values: ["Entity", "Time", "N=14,820"] },
      ],
    },
    en: {
      kind: "booktabs",
      badge: "PanelOLS Summary",
      caption: "PanelOLS: log_tfp ~ Treat×Post + EntityFE",
      note: "Cov: Clustered (firm_id)",
      headers: ["Parameter", "Coef.", "t-stat", "P>|t|"],
      rows: [
        {
          label: "Treat × Post",
          cells: [
            { text: "0.0842", tone: "bold" },
            { text: "3.494" },
            { text: "0.0005", tone: "pass" },
          ],
        },
        {
          label: "log(Assets)",
          cells: [
            { text: "0.2190" },
            { text: "6.120" },
            { text: "0.0000", tone: "muted" },
          ],
        },
      ],
      footerRows: [
        { label: "Effects", values: ["Entity", "Time", "N=14,820"] },
      ],
    },
  },

  "dylantmoore/stata-skill/stata-accounting-research": {
    zh: {
      kind: "booktabs",
      badge: "应计盈余三线表",
      caption: "Table 3: Discretionary Accruals (Fama–MacBeth)",
      note: "Winsorized p1/p99 · Ind×Yr FE",
      headers: ["Variable", "Jones", "Mod-Jones", "Kothari"],
      rows: [
        {
          label: "Treat × Post",
          cells: [
            { text: "−0.031***", sub: "(0.009)", tone: "bold" },
            { text: "−0.028***", sub: "(0.010)", tone: "bold" },
            { text: "−0.026**", sub: "(0.011)", tone: "bold" },
          ],
        },
      ],
      footerRows: [
        { label: "Ind × Year FE", values: ["Yes", "Yes", "Yes"] },
      ],
    },
    en: {
      kind: "booktabs",
      badge: "Accruals Table",
      caption: "Table 3: Discretionary Accruals (Fama–MacBeth)",
      note: "Winsorized p1/p99 · Ind×Yr FE",
      headers: ["Variable", "Jones", "Mod-Jones", "Kothari"],
      rows: [
        {
          label: "Treat × Post",
          cells: [
            { text: "−0.031***", sub: "(0.009)", tone: "bold" },
            { text: "−0.028***", sub: "(0.010)", tone: "bold" },
            { text: "−0.026**", sub: "(0.011)", tone: "bold" },
          ],
        },
      ],
      footerRows: [
        { label: "Ind × Year FE", values: ["Yes", "Yes", "Yes"] },
      ],
    },
  },
  "stata-accounting-research": {
    zh: {
      kind: "booktabs",
      badge: "应计盈余三线表",
      caption: "Table 3: Discretionary Accruals (Fama–MacBeth)",
      note: "Winsorized p1/p99 · Ind×Yr FE",
      headers: ["Variable", "Jones", "Mod-Jones", "Kothari"],
      rows: [
        {
          label: "Treat × Post",
          cells: [
            { text: "−0.031***", sub: "(0.009)", tone: "bold" },
            { text: "−0.028***", sub: "(0.010)", tone: "bold" },
            { text: "−0.026**", sub: "(0.011)", tone: "bold" },
          ],
        },
      ],
      footerRows: [
        { label: "Ind × Year FE", values: ["Yes", "Yes", "Yes"] },
      ],
    },
    en: {
      kind: "booktabs",
      badge: "Accruals Table",
      caption: "Table 3: Discretionary Accruals (Fama–MacBeth)",
      note: "Winsorized p1/p99 · Ind×Yr FE",
      headers: ["Variable", "Jones", "Mod-Jones", "Kothari"],
      rows: [
        {
          label: "Treat × Post",
          cells: [
            { text: "−0.031***", sub: "(0.009)", tone: "bold" },
            { text: "−0.028***", sub: "(0.010)", tone: "bold" },
            { text: "−0.026**", sub: "(0.011)", tone: "bold" },
          ],
        },
      ],
      footerRows: [
        { label: "Ind × Year FE", values: ["Yes", "Yes", "Yes"] },
      ],
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 2. STATA GOTCHAS, CONFIG DIFFS & LINT CHECKS
  // ═══════════════════════════════════════════════════════════════════════════

  "dylantmoore/stata-skill/stata": {
    zh: {
      kind: "diff",
      badge: "Stata 陷阱防呆 + 计量",
      fileLabel: "panel_did.do",
      wrongLabel: "✗ 缺失值 (.) 在 Stata 中大于 +∞",
      wrongCode: "gen hi_inc = (income > 50000)",
      rightLabel: "✓ 显式排除缺失 + 高维固定效应",
      rightCode: "gen hi_inc = (income > 50000) if !missing(income)",
      footerCmd: "reghdfe y i.treat##ib(-1).rel_t, absorb(id yr) vce(cluster id)",
    },
    en: {
      kind: "diff",
      badge: "Stata Gotcha + DiD",
      fileLabel: "panel_did.do",
      wrongLabel: "✗ Missing (.) sorts > +Infinity",
      wrongCode: "gen hi_inc = (income > 50000)",
      rightLabel: "✓ Guard missing + reghdfe TWFE",
      rightCode: "gen hi_inc = (income > 50000) if !missing(income)",
      footerCmd: "reghdfe y i.treat##ib(-1).rel_t, absorb(id yr) vce(cluster id)",
    },
  },
  stata: {
    zh: {
      kind: "diff",
      badge: "Stata 陷阱防呆 + 计量",
      fileLabel: "panel_did.do",
      wrongLabel: "✗ 缺失值 (.) 在 Stata 中大于 +∞",
      wrongCode: "gen hi_inc = (income > 50000)",
      rightLabel: "✓ 显式排除缺失 + 高维固定效应",
      rightCode: "gen hi_inc = (income > 50000) if !missing(income)",
      footerCmd: "reghdfe y i.treat##ib(-1).rel_t, absorb(id yr) vce(cluster id)",
    },
    en: {
      kind: "diff",
      badge: "Stata Gotcha + DiD",
      fileLabel: "panel_did.do",
      wrongLabel: "✗ Missing (.) sorts > +Infinity",
      wrongCode: "gen hi_inc = (income > 50000)",
      rightLabel: "✓ Guard missing + reghdfe TWFE",
      rightCode: "gen hi_inc = (income > 50000) if !missing(income)",
      footerCmd: "reghdfe y i.treat##ib(-1).rel_t, absorb(id yr) vce(cluster id)",
    },
  },

  "fcakyon/phd-skills/launch": {
    zh: {
      kind: "diff",
      badge: "长任务启动前核查",
      fileLabel: "diff -u baseline.yaml intended.yaml",
      wrongLabel: "- lr: 3e-4  |  out: /tmp/exp_overwrite",
      wrongCode: "覆盖旧检查点且未设断点续跑",
      rightLabel: "+ lr: 1e-4  |  out: runs/exp04_lr1e4_s42",
      rightCode: "路径唯一 · 数据盘可达 · tmux 守护已就绪",
      footerCmd: "PREFLIGHT: 6/6 checks passed → safe to launch",
    },
    en: {
      kind: "diff",
      badge: "Pre-Flight Check",
      fileLabel: "diff -u baseline.yaml intended.yaml",
      wrongLabel: "- lr: 3e-4  |  out: /tmp/exp_overwrite",
      wrongCode: "Clobbers prior ckpt & ephemeral /tmp",
      rightLabel: "+ lr: 1e-4  |  out: runs/exp04_lr1e4_s42",
      rightCode: "Unique run dir · dataset mounted · monitor on",
      footerCmd: "PREFLIGHT: 6/6 checks passed → safe to launch",
    },
  },

  "lingzhi227/agent-research-skills/latex-formatting": {
    zh: {
      kind: "diff",
      badge: "投稿版式合规自检",
      fileLabel: "latex_checker.py --venue neurips --check-anon",
      wrongLabel: "✗ L42: \\vspace{-4mm} 违规压缩 · 暴露作者名",
      wrongCode: "\\author{Jane Doe} ... \\vspace{-4mm}",
      rightLabel: "✓ 匿名模式开启 · 浮动体间距与页数合规",
      rightCode: "\\author{Anonymous} · 9.0 / 9 pages · 0 overfull",
      footerCmd: "BibTeX & figure resolution ≥ 300 DPI verified",
    },
    en: {
      kind: "diff",
      badge: "Venue Compliance",
      fileLabel: "latex_checker.py --venue neurips --check-anon",
      wrongLabel: "✗ L42: \\vspace{-4mm} violation · unblinded",
      wrongCode: "\\author{Jane Doe} ... \\vspace{-4mm}",
      rightLabel: "✓ Double-blind clean · margins & page cap OK",
      rightCode: "\\author{Anonymous} · 9.0 / 9 pages · 0 overfull",
      footerCmd: "BibTeX & figure resolution ≥ 300 DPI verified",
    },
  },

  "lingzhi227/agent-research-skills/code-debugging": {
    zh: {
      kind: "diff",
      badge: "根因定位与最小修复",
      fileLabel: "RuntimeError: mat1 and mat2 shapes (64x128 vs 256x128)",
      wrongLabel: "✗ 维度未转置直接相乘 (model.py:L118)",
      wrongCode: "attn = torch.matmul(q, k) / math.sqrt(d_k)",
      rightLabel: "✓ 最小单行补丁 + 回归断言通过",
      rightCode: "attn = torch.matmul(q, k.transpose(-2, -1)) / math.sqrt(d_k)",
      footerCmd: "pytest tests/test_attention.py → 4 passed in 0.31s",
    },
    en: {
      kind: "diff",
      badge: "Root-Cause Patch",
      fileLabel: "RuntimeError: mat1 and mat2 shapes (64x128 vs 256x128)",
      wrongLabel: "✗ Missing key transpose (model.py:L118)",
      wrongCode: "attn = torch.matmul(q, k) / math.sqrt(d_k)",
      rightLabel: "✓ Minimal 1-line fix + regression check",
      rightCode: "attn = torch.matmul(q, k.transpose(-2, -1)) / math.sqrt(d_k)",
      footerCmd: "pytest tests/test_attention.py → 4 passed in 0.31s",
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 3. EIGHT DISTINCT SCIENTIFIC & ECONOMETRIC SVG PLOTS
  // ═══════════════════════════════════════════════════════════════════════════

  "pedrohcgs/claude-code-my-workflow/data-analysis": {
    zh: {
      kind: "chart",
      variant: "event-study",
      badge: "R fixest 事件研究",
      figTitle: "Fig 1. Dynamic Treatment Effects",
      captionLeft: "Pre-trend F-test p = 0.84",
      captionRight: "ATT = +0.118***",
    },
    en: {
      kind: "chart",
      variant: "event-study",
      badge: "fixest Event Study",
      figTitle: "Fig 1. Dynamic Treatment Effects",
      captionLeft: "Pre-trend F-test p = 0.84",
      captionRight: "ATT = +0.118***",
    },
  },

  "analysis/r-econometrics": {
    zh: {
      kind: "chart",
      variant: "rdd",
      badge: "断点回归 rdrobust",
      figTitle: "Fig 2. Sharp RDD at Cutoff c = 0",
      captionLeft: "MSE-optimal bw h = 4.2",
      captionRight: "τ_RD = +0.184***",
    },
    en: {
      kind: "chart",
      variant: "rdd",
      badge: "Sharp RDD Plot",
      figTitle: "Fig 2. Sharp RDD at Cutoff c = 0",
      captionLeft: "MSE-optimal bw h = 4.2",
      captionRight: "τ_RD = +0.184***",
    },
  },

  "pedrohcgs/claude-code-my-workflow/challenge": {
    zh: {
      kind: "chart",
      variant: "spec-curve",
      badge: "规格曲线压力测试",
      figTitle: "Spec Curve across 14 Model Forks",
      captionLeft: "Controls · FE · Sample forks",
      captionRight: "13/14 p < 0.05",
    },
    en: {
      kind: "chart",
      variant: "spec-curve",
      badge: "Specification Curve",
      figTitle: "Spec Curve across 14 Model Forks",
      captionLeft: "Controls · FE · Sample forks",
      captionRight: "13/14 p < 0.05",
    },
  },

  "pedrohcgs/claude-code-my-workflow/power-analysis": {
    zh: {
      kind: "chart",
      variant: "power-curves",
      badge: "最小可检测效应 MDE",
      figTitle: "Power (1 − β) vs Effect Size δ",
      captionLeft: "α = 0.05 · ICC = 0.03",
      captionRight: "MDE = 0.14σ (N=1,600)",
    },
    en: {
      kind: "chart",
      variant: "power-curves",
      badge: "MDE Power Curves",
      figTitle: "Power (1 − β) vs Effect Size δ",
      captionLeft: "α = 0.05 · ICC = 0.03",
      captionRight: "MDE = 0.14σ (N=1,600)",
    },
  },

  "lingzhi227/agent-research-skills/figure-generation": {
    zh: {
      kind: "chart",
      variant: "matplot-grid",
      badge: "MatPlotAgent 双子图",
      figTitle: "(a) Ablation Bar  ·  (b) Attention Map",
      captionLeft: "VLM 3-Phase 视觉精修",
      captionRight: "300 DPI · Vector PDF",
    },
    en: {
      kind: "chart",
      variant: "matplot-grid",
      badge: "MatPlotAgent Panel",
      figTitle: "(a) Ablation Bar  ·  (b) Attention Map",
      captionLeft: "3-Phase VLM refinement",
      captionRight: "300 DPI · Vector PDF",
    },
  },

  "fcakyon/phd-skills/compare": {
    zh: {
      kind: "chart",
      variant: "epoch-sync",
      badge: "同轮次指标对齐",
      figTitle: "wandb History Synced @ Epoch 11",
      captionLeft: "Proxy kNN: −2.5pp",
      captionRight: "Linear Probe: +1.8pp",
    },
    en: {
      kind: "chart",
      variant: "epoch-sync",
      badge: "Same-Epoch Sync",
      figTitle: "wandb History Synced @ Epoch 11",
      captionLeft: "Proxy kNN: −2.5pp",
      captionRight: "Linear Probe: +1.8pp",
    },
  },

  "lingzhi227/agent-research-skills/symbolic-equation": {
    zh: {
      kind: "chart",
      variant: "symbolic-fit",
      badge: "LLM-SR 符号方程拟合",
      figTitle: "f̂(x,v) = −0.82x − 0.19x³ − 0.31v",
      captionLeft: "演化搜索 1,200 代",
      captionRight: "NMSE = 1.4e−4",
    },
    en: {
      kind: "chart",
      variant: "symbolic-fit",
      badge: "LLM-SR Symbolic Fit",
      figTitle: "f̂(x,v) = −0.82x − 0.19x³ − 0.31v",
      captionLeft: "1,200 evolutionary steps",
      captionRight: "NMSE = 1.4e−4",
    },
  },

  "fcakyon/phd-skills/dataset-curation": {
    zh: {
      kind: "chart",
      variant: "dist-leakage",
      badge: "分布质检与泄漏审计",
      figTitle: "Class Long-Tail & Split Hygiene",
      captionLeft: "Gini = 0.28 · 18 classes",
      captionRight: "Train∩Test = 0 ✓",
    },
    en: {
      kind: "chart",
      variant: "dist-leakage",
      badge: "Distribution & Leakage",
      figTitle: "Class Long-Tail & Split Hygiene",
      captionLeft: "Gini = 0.28 · 18 classes",
      captionRight: "Train∩Test = 0 ✓",
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 4. BEAMER SLIDE DECK MINIATURE
  // ═══════════════════════════════════════════════════════════════════════════

  "lingzhi227/agent-research-skills/slide-generation": {
    zh: {
      kind: "slide",
      badge: "Beamer 16:9 汇报页",
      deckTheme: "Metropolis · 16:9",
      slideTitle: "Identification: Staggered DiD",
      bullets: [
        "县级面板 (2012–2023, N = 12,480)",
        "事前平行趋势检验 p = 0.84",
        "政策后第 3 年收入提升 +11.8%***",
      ],
      miniMetric: {
        label: "Main ATT",
        value: "+0.118***",
        sub: "SE = (0.041)",
      },
      frameNo: "4 / 16",
    },
    en: {
      kind: "slide",
      badge: "Beamer 16:9 Slide",
      deckTheme: "Metropolis · 16:9",
      slideTitle: "Identification: Staggered DiD",
      bullets: [
        "County panel (2012–2023, N = 12,480)",
        "Joint pre-trend test: p = 0.84",
        "Year +3 earnings gain: +11.8%***",
      ],
      miniMetric: {
        label: "Main ATT",
        value: "+0.118***",
        sub: "SE = (0.041)",
      },
      frameNo: "4 / 16",
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 5. VISUAL DIAGRAMS (CANVAS, FUNNEL, PROVENANCE BRIDGE, PIPELINE DAG)
  // ═══════════════════════════════════════════════════════════════════════════

  "lingzhi227/agent-research-skills/excalidraw-skill": {
    zh: {
      kind: "diagram",
      variant: "canvas",
      badge: "Excalidraw 矢量画布",
      title: "architecture_diagram.excalidraw",
      nodes: [
        { tag: "IN", title: "Panel X_it", detail: "N×T Tensor", status: "done" },
        { tag: "ENC", title: "Causal Encoder", detail: "Shared Φ(x)", status: "active" },
        { tag: "OUT", title: "τ̂(x) Head", detail: "CATE + CI", status: "accent" },
      ],
    },
    en: {
      kind: "diagram",
      variant: "canvas",
      badge: "Excalidraw Canvas",
      title: "architecture_diagram.excalidraw",
      nodes: [
        { tag: "IN", title: "Panel X_it", detail: "N×T Tensor", status: "done" },
        { tag: "ENC", title: "Causal Encoder", detail: "Shared Φ(x)", status: "active" },
        { tag: "OUT", title: "τ̂(x) Head", detail: "CATE + CI", status: "accent" },
      ],
    },
  },

  "hanlulong/econ-writing-skill/econ-write": {
    zh: {
      kind: "diagram",
      variant: "funnel",
      badge: "引言倒三角漏斗",
      title: "Reader-First Newspaper Funnel (50+ Econ Rules)",
      nodes: [
        { tag: "¶1", title: "现实钩子与具体问题", detail: "首段直入政策谜题，拒绝空泛背景", status: "done" },
        { tag: "¶2", title: "本文方法与核心定量结论", detail: "第 2 页前亮出识别设计与点估计", status: "accent" },
        { tag: "¶3", title: "传导机制与边际文献定位", detail: "对比 3 支最相近文献确立唯一贡献", status: "active" },
      ],
    },
    en: {
      kind: "diagram",
      variant: "funnel",
      badge: "Intro Funnel",
      title: "Newspaper / Triangular Econ Intro",
      nodes: [
        { tag: "¶1", title: "Concrete Hook & Question", detail: "Open with specific puzzle, zero throat-clearing", status: "done" },
        { tag: "¶2", title: "Design & Headline Estimate", detail: "State ID & magnitude by page 2", status: "accent" },
        { tag: "¶3", title: "Mechanism & Sharp Contribution", detail: "Contrast against closest 3 strands", status: "active" },
      ],
    },
  },

  "lingzhi227/agent-research-skills/backward-traceability": {
    zh: {
      kind: "diagram",
      variant: "bridge",
      badge: "数值双向溯源锚点",
      title: "main.tex  ⟷  results.txt",
      nodes: [
        { tag: "TEX", title: "\\hypertarget{R1a}{45.3\\%}", detail: "paper/main.tex : L214", status: "active" },
        { tag: "CHK", title: "ref_numeric_values.py", detail: "误差 Δ = 0.000 · PASS", status: "done" },
        { tag: "SRC", title: "eval_metrics.py : L84", detail: "mean_acc = 45.3012", status: "accent" },
      ],
    },
    en: {
      kind: "diagram",
      variant: "bridge",
      badge: "Provenance Anchor",
      title: "main.tex  ⟷  results.txt",
      nodes: [
        { tag: "TEX", title: "\\hypertarget{R1a}{45.3\\%}", detail: "paper/main.tex : L214", status: "active" },
        { tag: "CHK", title: "ref_numeric_values.py", detail: "Δ = 0.000 · VERIFIED", status: "done" },
        { tag: "SRC", title: "eval_metrics.py : L84", detail: "mean_acc = 45.3012", status: "accent" },
      ],
    },
  },

  "lingzhi227/agent-research-skills/atomic-decomposition": {
    zh: {
      kind: "diagram",
      variant: "bridge",
      badge: "公式—代码原子映射",
      title: "Concept  ⟷  LaTeX  ⟷  PyTorch",
      nodes: [
        { tag: "DEF", title: "Gumbel-Softmax 算子", detail: "可微离散采样原子定义", status: "done" },
        { tag: "EQ", title: "softmax((log π + g) / τ)", detail: "g ~ Gumbel(0, 1)", status: "accent" },
        { tag: "PY", title: "F.gumbel_softmax(logits, tau)", detail: "modules/ops.py : L39", status: "active" },
      ],
    },
    en: {
      kind: "diagram",
      variant: "bridge",
      badge: "Math ↔ Code Map",
      title: "Concept  ⟷  LaTeX  ⟷  PyTorch",
      nodes: [
        { tag: "DEF", title: "Gumbel-Softmax Operator", detail: "Differentiable discrete relaxation", status: "done" },
        { tag: "EQ", title: "softmax((log π + g) / τ)", detail: "g ~ Gumbel(0, 1)", status: "accent" },
        { tag: "PY", title: "F.gumbel_softmax(logits, tau)", detail: "modules/ops.py : L39", status: "active" },
      ],
    },
  },

  "jusi-aalto/strategic-revision/strategic-revision": {
    zh: {
      kind: "diagram",
      variant: "pipeline",
      badge: "DAG 返修依赖规划",
      title: "R&R Critical-Path Dependency Graph",
      nodes: [
        { tag: "R1", title: "内生性核心质疑 [生死项]", detail: "补充 Bartik IV 主表 4", status: "accent" },
        { tag: "DEP", title: "重估异质性与安慰剂", detail: "依赖新工具变量清洗样本", status: "active" },
        { tag: "TEX", title: "同步改写 §3 识别与摘要", detail: "战术措辞修补归入附录 B", status: "done" },
      ],
    },
    en: {
      kind: "diagram",
      variant: "pipeline",
      badge: "DAG R&R Roadmap",
      title: "R&R Critical-Path Dependency Graph",
      nodes: [
        { tag: "R1", title: "Endogeneity Critique [Dealbreaker]", detail: "Run shift-share IV in Table 4", status: "accent" },
        { tag: "DEP", title: "Re-run Heterogeneity & Placebo", detail: "Depends on updated IV sample", status: "active" },
        { tag: "TEX", title: "Align §3 Identification & Abstract", detail: "Defer minor polish to App. B", status: "done" },
      ],
    },
  },

  "lingzhi227/agent-research-skills/paper-assembly": {
    zh: {
      kind: "diagram",
      variant: "pipeline",
      badge: "全稿流水线编排",
      title: "assembly_checker.py → checkpoint.json",
      nodes: [
        { tag: "01", title: "BibTeX + 章节初稿完备", detail: "6/6 .tex 章节交叉引用就绪", status: "done" },
        { tag: "02", title: "实验 JSON → 表图自动注入", detail: "Tab 1–3 & Fig 1–4 零缺失", status: "done" },
        { tag: "03", title: "PDF 编译与提交门禁通过", detail: "0 undefined refs · Ready", status: "accent" },
      ],
    },
    en: {
      kind: "diagram",
      variant: "pipeline",
      badge: "Assembly Gate",
      title: "assembly_checker.py → checkpoint.json",
      nodes: [
        { tag: "01", title: "Sections & BibTeX Synced", detail: "6/6 .tex files cross-referenced", status: "done" },
        { tag: "02", title: "Results JSON → Tables & Figs", detail: "Tab 1–3 & Fig 1–4 populated", status: "done" },
        { tag: "03", title: "Final Build Gate Passed", detail: "0 undefined refs · Ready", status: "accent" },
      ],
    },
  },

  "lingzhi227/agent-research-skills/paper-to-code": {
    zh: {
      kind: "diagram",
      variant: "bridge",
      badge: "Paper2Code 架构拆解",
      title: "Method PDF  →  Runnable Repo",
      nodes: [
        { tag: "PDF", title: "§3 Eq.(4)–(7) & 超参表", detail: "抽取损失函数与训练日程", status: "done" },
        { tag: "ARC", title: "model.py + loss.py 接口图", detail: "模块拓扑与张量形状对齐", status: "active" },
        { tag: "RUN", title: "main.py --config repro.yaml", detail: "端到端前向与反向烟雾通过", status: "accent" },
      ],
    },
    en: {
      kind: "diagram",
      variant: "bridge",
      badge: "Paper2Code",
      title: "Method PDF  →  Runnable Repo",
      nodes: [
        { tag: "PDF", title: "§3 Eq.(4)–(7) & Hyperparams", detail: "Extract objective & schedule", status: "done" },
        { tag: "ARC", title: "model.py + loss.py Blueprint", detail: "Module graph & tensor shapes", status: "active" },
        { tag: "RUN", title: "main.py --config repro.yaml", detail: "End-to-end smoke run green", status: "accent" },
      ],
    },
  },

  "lingzhi227/agent-research-skills/experiment-design": {
    zh: {
      kind: "diagram",
      variant: "pipeline",
      badge: "四阶段递进实验",
      title: "AI-Scientist 4-Stage Progressive Plan",
      nodes: [
        { tag: "S1", title: "最小可运行基线 (max 5 iters)", detail: "小数据集跑通端到端评估指标", status: "done" },
        { tag: "S2", title: "超参网格与主基准扩展", detail: "锁定多随机种子置信区间", status: "active" },
        { tag: "S3", title: "逐模块消融与边界检验", detail: "剥离单项贡献产出对比表", status: "accent" },
      ],
    },
    en: {
      kind: "diagram",
      variant: "pipeline",
      badge: "4-Stage Progression",
      title: "AI-Scientist Progressive Protocol",
      nodes: [
        { tag: "S1", title: "Working Baseline (≤5 iters)", detail: "Verify metric pipeline on toy split", status: "done" },
        { tag: "S2", title: "Full Benchmark & Multi-Seed", detail: "Tune schedule & lock error bars", status: "active" },
        { tag: "S3", title: "Systematic Component Ablations", detail: "Isolate each module's delta", status: "accent" },
      ],
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 6. ACADEMIC DOCUMENTS (ALGORITHM, PROOF, REBUTTAL, SCORECARD, MEMO)
  // ═══════════════════════════════════════════════════════════════════════════

  "lingzhi227/agent-research-skills/algorithm-design": sameBoth({
    kind: "document",
    variant: "algorithm",
    badge: "LaTeX 算法伪代码",
    headerLeft: "Algorithm 1  Iterative Policy Refinement",
    lines: [
      { prefix: "Require:", text: "Dataset D, horizon T, step η", tone: "bold" },
      { prefix: "1:", text: "Initialize θ₀ ← WarmStart(D)" },
      { prefix: "2:", text: "for t = 1 ... T do  g_t ← ∇_θ L(D_t; θ_{t-1})" },
      { prefix: "Ensure:", text: "Converged estimator θ* = θ_T", tone: "accent" },
    ],
  }),

  "lingzhi227/agent-research-skills/math-reasoning": {
    zh: {
      kind: "document",
      variant: "proof",
      badge: "定理推导与证明",
      headerLeft: "Proposition 1 (Euler Optimality)",
      headerRight: "LaTeX Proof",
      lines: [
        { prefix: "Setup:", text: "max E₀ ∑ βᵗ u(cₜ)  s.t.  aₜ₊₁ = (1+r)aₜ + yₜ − cₜ" },
        { prefix: "FOC:", text: "∂L/∂cₜ = 0  ⇒  u′(cₜ) = β(1+r) Eₜ[u′(cₜ₊₁)]", tone: "bold" },
        { prefix: "Bound:", text: "Transversality lim_{T→∞} βᵀ E₀[u′(cᵀ)aᵀ] = 0", tone: "muted" },
      ],
      footer: "Notation table & boundary conditions verified  ∎",
    },
    en: {
      kind: "document",
      variant: "proof",
      badge: "Theorem & Proof",
      headerLeft: "Proposition 1 (Euler Optimality)",
      headerRight: "LaTeX Proof",
      lines: [
        { prefix: "Setup:", text: "max E₀ ∑ βᵗ u(cₜ)  s.t.  aₜ₊₁ = (1+r)aₜ + yₜ − cₜ" },
        { prefix: "FOC:", text: "∂L/∂cₜ = 0  ⇒  u′(cₜ) = β(1+r) Eₜ[u′(cₜ₊₁)]", tone: "bold" },
        { prefix: "Bound:", text: "Transversality lim_{T→∞} βᵀ E₀[u′(cᵀ)aᵀ] = 0", tone: "muted" },
      ],
      footer: "Notation table & boundary conditions verified  ∎",
    },
  },

  "lingzhi227/agent-research-skills/self-review": {
    zh: {
      kind: "document",
      variant: "scorecard",
      badge: "模拟同行评审打分",
      headerLeft: "Simulated Peer Review (3 Reviewers)",
      headerRight: "Avg: 6.7 / 10",
      lines: [
        { prefix: "Soundness", text: "3.5 / 4.0  ·  识别清晰，安慰剂完备", tone: "pass" },
        { prefix: "Novelty", text: "3.0 / 4.0  ·  需强化与 C&S (2021) 区分", tone: "warn" },
        { prefix: "Weakness", text: "缺失异质性组别权重敏感性检验", tone: "fail" },
      ],
      footer: "Verdict: Borderline Accept · Confidence 4/5",
    },
    en: {
      kind: "document",
      variant: "scorecard",
      badge: "Mock Review Card",
      headerLeft: "Simulated Peer Review (3 Reviewers)",
      headerRight: "Avg: 6.7 / 10",
      lines: [
        { prefix: "Soundness", text: "3.5 / 4.0  ·  Clean ID & placebo checks", tone: "pass" },
        { prefix: "Novelty", text: "3.0 / 4.0  ·  Sharpen delta vs prior DiD", tone: "warn" },
        { prefix: "Weakness", text: "Missing cohort-weight sensitivity table", tone: "fail" },
      ],
      footer: "Verdict: Borderline Accept · Confidence 4/5",
    },
  },

  "lingzhi227/agent-research-skills/rebuttal-writing": {
    zh: {
      kind: "document",
      variant: "rebuttal",
      badge: "逐条审稿回复信",
      headerLeft: "Response to Reviewer #2 · Comment 3",
      lines: [
        { prefix: "R2.3", text: "“Does the effect persist under wild bootstrap SEs?”", tone: "muted" },
        { prefix: "Reply", text: "感谢指正。我们新增了 999 次聚簇 Wild Bootstrap：", tone: "bold" },
        { prefix: "Edit", text: "主效应 p = 0.008 保持稳健 → 见新 Table A4 & §4.3", tone: "pass" },
      ],
    },
    en: {
      kind: "document",
      variant: "rebuttal",
      badge: "Rebuttal Letter",
      headerLeft: "Response to Reviewer #2 · Comment 3",
      lines: [
        { prefix: "R2.3", text: "“Does the effect persist under wild bootstrap SEs?”", tone: "muted" },
        { prefix: "Reply", text: "We thank R2 and ran 999-rep cluster wild bootstrap:", tone: "bold" },
        { prefix: "Edit", text: "ATT p = 0.008 holds → added in Table A4 & §4.3", tone: "pass" },
      ],
    },
  },

  "fcakyon/phd-skills/reviewer-defense": {
    zh: {
      kind: "document",
      variant: "rebuttal",
      badge: "审稿软肋预判与答辩",
      headerLeft: "Adversarial Pre-Submission Defense",
      lines: [
        { prefix: "Attack", text: "审稿人必问：样本截断是否引发选择偏误？", tone: "warn" },
        { prefix: "Status", text: "现有手稿未覆盖 → 需补 Lee (2009) 界限估计", tone: "bold" },
        { prefix: "Prep", text: "已在附录 §B2 预备上下界表，随时应对质询", tone: "pass" },
      ],
    },
    en: {
      kind: "document",
      variant: "rebuttal",
      badge: "Referee Defense",
      headerLeft: "Adversarial Pre-Submission Defense",
      lines: [
        { prefix: "Attack", text: "Likely Q: Does attrition induce selection bias?", tone: "warn" },
        { prefix: "Status", text: "Gap found → compute Lee (2009) trimming bounds", tone: "bold" },
        { prefix: "Prep", text: "Bounds table staged in App. §B2 before submission", tone: "pass" },
      ],
    },
  },

  "lingzhi227/agent-research-skills/paper-revision": {
    zh: {
      kind: "table",
      title: "revision_tracker.md",
      badge: "意见→段落修订表",
      headers: ["意见", "受影响章节", "修改动作", "状态"],
      rows: [
        [{ text: "R1.1" }, { text: "§3.2 Eq.(4)" }, { text: "显式写出识别假设" }, { text: "DONE", tone: "pass" }],
        [{ text: "R1.4" }, { text: "Table 3" }, { text: "加入行业×年固定效应" }, { text: "DONE", tone: "pass" }],
        [{ text: "R2.2" }, { text: "§5.1 讨论" }, { text: "收窄外部有效性声称" }, { text: "DONE", tone: "pass" }],
      ],
    },
    en: {
      kind: "table",
      title: "revision_tracker.md",
      badge: "Revision Map",
      headers: ["Item", "Section", "Required Edit", "State"],
      rows: [
        [{ text: "R1.1" }, { text: "§3.2 Eq.(4)" }, { text: "State parallel trends" }, { text: "DONE", tone: "pass" }],
        [{ text: "R1.4" }, { text: "Table 3" }, { text: "Add Ind×Year FE col" }, { text: "DONE", tone: "pass" }],
        [{ text: "R2.2" }, { text: "§5.1 Limit" }, { text: "Scope external validity" }, { text: "DONE", tone: "pass" }],
      ],
    },
  },

  "pedrohcgs/claude-code-my-workflow/preregister": {
    zh: {
      kind: "document",
      variant: "memo",
      badge: "AEA / OSF 预注册书",
      headerLeft: "Pre-Analysis Plan (AEA RCT Registry)",
      headerRight: "8/8 Sections",
      lines: [
        { prefix: "H1:", text: "Primary Outcome: 农户净收入对数 (12 个月随访)", tone: "bold" },
        { prefix: "Spec:", text: "Y_i = α + β Treat_i + X_i′γ + δ_strata + ε_i" },
        { prefix: "MHT:", text: "Anderson (2008) 指数 + Romano-Wolf p 值校正", tone: "pass" },
      ],
      footer: "Saved → quality_reports/preregistrations/pap_v1.md",
    },
    en: {
      kind: "document",
      variant: "memo",
      badge: "Pre-Analysis Plan",
      headerLeft: "Pre-Analysis Plan (AEA RCT Registry)",
      headerRight: "8/8 Sections",
      lines: [
        { prefix: "H1:", text: "Primary Outcome: Log household income (12m)", tone: "bold" },
        { prefix: "Spec:", text: "Y_i = α + β Treat_i + X_i′γ + δ_strata + ε_i" },
        { prefix: "MHT:", text: "Anderson index + Romano-Wolf stepdown p-values", tone: "pass" },
      ],
      footer: "Saved → quality_reports/preregistrations/pap_v1.md",
    },
  },

  "pedrohcgs/claude-code-my-workflow/interview-me": {
    zh: {
      kind: "document",
      variant: "memo",
      badge: "苏格拉底追问定型",
      headerLeft: "Socratic Design Interview → Spec.md",
      headerRight: "Phase 3/5",
      lines: [
        { prefix: "Q1:", text: "政策准入由什么决定？是否存在跨边界预期效应？", tone: "accent" },
        { prefix: "Ans:", text: "按 2018 人口阈值切分；提前 6 个月无显著抢跑" },
        { prefix: "Lock:", text: "锁定局部断点 + 甜甜圈排除窗 [−5%, +5%]", tone: "pass" },
      ],
      footer: "Output: Formal Research Specification (spec_final.md)",
    },
    en: {
      kind: "document",
      variant: "memo",
      badge: "Design Interview",
      headerLeft: "Socratic Design Interview → Spec.md",
      headerRight: "Phase 3/5",
      lines: [
        { prefix: "Q1:", text: "What assigns treatment? Any anticipation sorting?", tone: "accent" },
        { prefix: "Ans:", text: "2018 population cutoff; zero pre-announcement jump" },
        { prefix: "Lock:", text: "Locked local RDD + ±5% donut hole check", tone: "pass" },
      ],
      footer: "Output: Formal Research Specification (spec_final.md)",
    },
  },

  "writing/academic-paper-writer": {
    zh: {
      kind: "document",
      variant: "memo",
      badge: "经济学 IMRAD 章节稿",
      headerLeft: "manuscript/03_empirical_strategy.tex",
      headerRight: "IMRAD",
      lines: [
        { prefix: "§2", text: "Institutional Background & Policy Shock (2019)" },
        { prefix: "§3", text: "Y_{it} = α_i + λ_t + β (Treat_i × Post_t) + ε_{it}", tone: "bold" },
        { prefix: "§4", text: "Table~\\ref{tab:main} Col.(3) implies a 10.2% gain", tone: "pass" },
      ],
      footer: "Causal vs correlational phrasing calibrated",
    },
    en: {
      kind: "document",
      variant: "memo",
      badge: "IMRAD LaTeX Draft",
      headerLeft: "manuscript/03_empirical_strategy.tex",
      headerRight: "IMRAD",
      lines: [
        { prefix: "§2", text: "Institutional Background & Policy Shock (2019)" },
        { prefix: "§3", text: "Y_{it} = α_i + λ_t + β (Treat_i × Post_t) + ε_{it}", tone: "bold" },
        { prefix: "§4", text: "Table~\\ref{tab:main} Col.(3) implies a 10.2% gain", tone: "pass" },
      ],
      footer: "Causal vs correlational phrasing calibrated",
    },
  },

  "fcakyon/phd-skills/paper-writing": {
    zh: {
      kind: "document",
      variant: "memo",
      badge: "论点—图表对齐写作",
      headerLeft: "Claim–Evidence Alignment Check",
      headerRight: "§4 Results",
      lines: [
        { prefix: "Claim", text: "“在长尾样本上显著优于现有基线”", tone: "bold" },
        { prefix: "Cite", text: "绑定 Figure 3(b) 尾部十分位 & Table 2 第 4 列", tone: "pass" },
        { prefix: "Style", text: "保持蓝色=本文方法，灰色=基线，删除夸张副词", tone: "muted" },
      ],
      footer: "Zero unsupported claims across 6 sections",
    },
    en: {
      kind: "document",
      variant: "memo",
      badge: "Claim–Exhibit Map",
      headerLeft: "Claim–Evidence Alignment Check",
      headerRight: "§4 Results",
      lines: [
        { prefix: "Claim", text: "“Outperforms baselines on tail regimes”", tone: "bold" },
        { prefix: "Cite", text: "Backed by Fig. 3(b) bottom decile & Tab. 2 Col. 4", tone: "pass" },
        { prefix: "Style", text: "Consistent blue=ours, gray=baselines; zero hype", tone: "muted" },
      ],
      footer: "Zero unsupported claims across 6 sections",
    },
  },

  "lingzhi227/agent-research-skills/paper-writing-section": {
    zh: {
      kind: "document",
      variant: "memo",
      badge: "单章节两遍精修",
      headerLeft: "sections/04_methodology.tex",
      headerRight: "Pass 2/2",
      lines: [
        { prefix: "Pass 1", text: "按大纲铺设段落骨架与数学符号定义表" },
        { prefix: "Pass 2", text: "消除孤立公式、补齐过渡句并统一全文记号 θ", tone: "bold" },
        { prefix: "Sync", text: "\\ref{sec:data} 与 \\cite{...} 全部解析通过", tone: "pass" },
      ],
      footer: "Drop-in section ready for main.tex",
    },
    en: {
      kind: "document",
      variant: "memo",
      badge: "2-Pass Section Draft",
      headerLeft: "sections/04_methodology.tex",
      headerRight: "Pass 2/2",
      lines: [
        { prefix: "Pass 1", text: "Draft structural arc & align notation with §1–3" },
        { prefix: "Pass 2", text: "Tighten transitions, ground equations & active voice", tone: "bold" },
        { prefix: "Sync", text: "All \\ref{...} and \\cite{...} keys verified", tone: "pass" },
      ],
      footer: "Drop-in section ready for main.tex",
    },
  },

  "lingzhi227/agent-research-skills/related-work-writing": {
    zh: {
      kind: "document",
      variant: "memo",
      badge: "主题脉络对比综述",
      headerLeft: "sections/02_related_work.tex",
      headerRight: "Non-Laundry-List",
      lines: [
        { prefix: "簇 A", text: "交叠 DiD 估计量 (C&S 2021; Sun & Abraham 2021)" },
        { prefix: "簇 B", text: "网络溢出因果推断 (Aronow & Samii 2017)" },
        { prefix: "本文", text: "填补交叠冲击下的跨区域一般均衡溢出识别空白", tone: "accent" },
      ],
      footer: "Thematic grouping + sharp boundary positioning",
    },
    en: {
      kind: "document",
      variant: "memo",
      badge: "Thematic Positioning",
      headerLeft: "sections/02_related_work.tex",
      headerRight: "Non-Laundry-List",
      lines: [
        { prefix: "Line A", text: "Staggered DiD estimators (C&S 2021; Sun & A. 2021)" },
        { prefix: "Line B", text: "Spatial spillover inference (Aronow & Samii 2017)" },
        { prefix: "Ours", text: "Bridges staggered adoption with GE spillovers", tone: "accent" },
      ],
      footer: "Thematic grouping + sharp boundary positioning",
    },
  },

  "pedrohcgs/claude-code-my-workflow/lit-review": {
    zh: {
      kind: "document",
      variant: "memo",
      badge: "结构化文献综述报告",
      headerLeft: "literature_review_min_wage.md",
      headerRight: "28 Papers",
      lines: [
        { prefix: "脉络", text: "双固定效应争议 → 相邻县配对 → 分布堆叠估计" },
        { prefix: "共识", text: "低薪岗位工资显著上升；短期就业弹性接近于零", tone: "bold" },
        { prefix: "缺口", text: "企业资本替代与跨通勤区长期动态仍缺乏微观证据", tone: "accent" },
      ],
      footer: "Includes BibTeX + frontier citation chain",
    },
    en: {
      kind: "document",
      variant: "memo",
      badge: "Synthesis Memo",
      headerLeft: "literature_review_min_wage.md",
      headerRight: "28 Papers",
      lines: [
        { prefix: "Arc", text: "TWFE debate → border-county pairs → stacked DiD" },
        { prefix: "Consensus", text: "Clear wage gains; near-zero short-run disemployment", tone: "bold" },
        { prefix: "Open Gap", text: "Firm capital substitution over 5+ year horizons", tone: "accent" },
      ],
      footer: "Includes BibTeX + frontier citation chain",
    },
  },

  "ideation/research-ideation": {
    zh: {
      kind: "document",
      variant: "memo",
      badge: "四维经济学选题卡",
      headerLeft: "Candidate Idea #1 · Policy Shock Lens",
      headerRight: "Puzzle / ID",
      lines: [
        { prefix: "问题", text: "最低工资上调是否加速服务业自动化设备采购？", tone: "bold" },
        { prefix: "识别", text: "州级分批提标 × 行业可替代度基期暴露 (Shift-Share)" },
        { prefix: "数据", text: "海关设备进口微观库 × QCEW 就业面板 (2014–2023)", tone: "pass" },
      ],
      footer: "4 lenses: Puzzle · Policy Shock · New Data · Mechanism",
    },
    en: {
      kind: "document",
      variant: "memo",
      badge: "4-Lens Econ Ideation",
      headerLeft: "Candidate Idea #1 · Policy Shock Lens",
      headerRight: "Puzzle / ID",
      lines: [
        { prefix: "RQ", text: "Do minimum wage hikes speed up firm automation?", tone: "bold" },
        { prefix: "ID", text: "Staggered state hikes × baseline task routineness" },
        { prefix: "Data", text: "Firm equipment imports × QCEW panel (2014–2023)", tone: "pass" },
      ],
      footer: "4 lenses: Puzzle · Policy Shock · New Data · Mechanism",
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 7. DARK STUDIO IDE / CODE / CLI / BIBTEX CARDS (Real Language Syntax!)
  // ═══════════════════════════════════════════════════════════════════════════

  "dylantmoore/stata-skill/stata-c-plugins": sameBoth({
    kind: "code",
    badge: "Stata C SDK 接口",
    lang: "C · SPI",
    fileLabel: "src/fast_group.c  (stplugin.h)",
    lines: [
      '#include "stplugin.h"',
      "STDLL stata_call(int argc, char *argv[]) {",
      "  for (ST_int i = SF_in1(); i <= SF_in2(); i++)",
      "    if (SF_ifobs(i)) SF_vdata(1, i, &z); // 1-indexed!",
    ],
    outputLine: "✓ Compiled: fast_group.plugin (Win / macOS / Linux)",
  }),

  "dylantmoore/stata-skill/stata-skill-contributor": {
    zh: {
      kind: "code",
      badge: "插件基准回归评测",
      lang: "EVAL",
      fileLabel: "tests/eval.py --runs 5",
      lines: [
        "$ python tests/eval.py tasks/task_16_mi.md --runs 5",
        "  baseline (runner-only) : 2/5 passed (40%)",
        "  with stata-skill edit  : 5/5 passed (100%)",
      ],
      outputLine: "✓ Saved diff → tests/results/after_mi.json (+60pp)",
    },
    en: {
      kind: "code",
      badge: "Skill Eval Harness",
      lang: "EVAL",
      fileLabel: "tests/eval.py --runs 5",
      lines: [
        "$ python tests/eval.py tasks/task_16_mi.md --runs 5",
        "  baseline (runner-only) : 2/5 passed (40%)",
        "  with stata-skill edit  : 5/5 passed (100%)",
      ],
      outputLine: "✓ Saved diff → tests/results/after_mi.json (+60pp)",
    },
  },

  "lingzhi227/agent-research-skills/citation-management": {
    zh: {
      kind: "code",
      badge: "BibTeX 官方核验",
      lang: "BIBTEX",
      fileLabel: "references.bib  (CrossRef + DBLP)",
      lines: [
        "@article{callaway2021difference,",
        "  author  = {Callaway, Brantly and Sant'Anna, Pedro},",
        "  journal = {Journal of Econometrics}, year = {2021},",
        "  doi     = {10.1016/j.jeconom.2020.12.001}",
      ],
      outputLine: "✓ 42/42 citekeys resolved · 0 hallucinated refs",
    },
    en: {
      kind: "code",
      badge: "BibTeX Validator",
      lang: "BIBTEX",
      fileLabel: "references.bib  (CrossRef + DBLP)",
      lines: [
        "@article{callaway2021difference,",
        "  author  = {Callaway, Brantly and Sant'Anna, Pedro},",
        "  journal = {Journal of Econometrics}, year = {2021},",
        "  doi     = {10.1016/j.jeconom.2020.12.001}",
      ],
      outputLine: "✓ 42/42 citekeys resolved · 0 hallucinated refs",
    },
  },

  "lingzhi227/agent-research-skills/literature-search": {
    zh: {
      kind: "code",
      badge: "三源学术库联检",
      lang: "SEARCH",
      fileLabel: "Semantic Scholar · arXiv · OpenAlex",
      lines: [
        '$ search_openalex.py --query "staggered DiD" --min-cit 30',
        "  [S2]       20 papers  (with official BibTeX)",
        "  [arXiv]    10 preprints (2025–2026 frontier)",
        "  [OpenAlex] 24 papers  (citation graph merged)",
      ],
      outputLine: "✓ Deduplicated → 38 unique records in paper_db.jsonl",
    },
    en: {
      kind: "code",
      badge: "Multi-DB Search",
      lang: "SEARCH",
      fileLabel: "Semantic Scholar · arXiv · OpenAlex",
      lines: [
        '$ search_openalex.py --query "staggered DiD" --min-cit 30',
        "  [S2]       20 papers  (with official BibTeX)",
        "  [arXiv]    10 preprints (2025–2026 frontier)",
        "  [OpenAlex] 24 papers  (citation graph merged)",
      ],
      outputLine: "✓ Deduplicated → 38 unique records in paper_db.jsonl",
    },
  },

  "lingzhi227/agent-research-skills/paper-compilation": {
    zh: {
      kind: "code",
      badge: "LaTeX 编译自动排错",
      lang: "BUILD",
      fileLabel: "pdflatex → bibtex → pdflatex ×2",
      lines: [
        "$ compile_paper.py paper/main.tex --auto-fix",
        "  [fix] Escaped unguarded % in Table 3 caption",
        "  [bib] Resolved 42 citations via biber",
      ],
      outputLine: "✓ Output: paper/main.pdf (24 pp, 0 errors, 0 ??)",
    },
    en: {
      kind: "code",
      badge: "Auto-Fix LaTeX Build",
      lang: "BUILD",
      fileLabel: "pdflatex → bibtex → pdflatex ×2",
      lines: [
        "$ compile_paper.py paper/main.tex --auto-fix",
        "  [fix] Escaped unguarded % in Table 3 caption",
        "  [bib] Resolved 42 citations via biber",
      ],
      outputLine: "✓ Output: paper/main.pdf (24 pp, 0 errors, 0 ??)",
    },
  },

  "fcakyon/phd-skills/debug": {
    zh: {
      kind: "code",
      badge: "取证优先故障诊断",
      lang: "PROBE",
      fileLabel: "Evidence-Before-Action Protocol",
      lines: [
        "$ nvidia-smi --query-gpu=memory.used,utilization.gpu",
        "$ dmesg | grep -i oom   # → 0 kernel OOM kills",
        "  [probe] step=4120 grad_norm=inf in layer.7.attn",
      ],
      outputLine: "✓ Smoke test (200 steps, fp32 attn): NaN eliminated",
    },
    en: {
      kind: "code",
      badge: "Evidence-First Debug",
      lang: "PROBE",
      fileLabel: "Evidence-Before-Action Protocol",
      lines: [
        "$ nvidia-smi --query-gpu=memory.used,utilization.gpu",
        "$ dmesg | grep -i oom   # → 0 kernel OOM kills",
        "  [probe] step=4120 grad_norm=inf in layer.7.attn",
      ],
      outputLine: "✓ Smoke test (200 steps, fp32 attn): NaN eliminated",
    },
  },

  "lingzhi227/agent-research-skills/idea-generation": {
    zh: {
      kind: "table",
      title: "Candidate Proposal Scorecard",
      badge: "候选构想评分与查重",
      headers: ["候选构想", "趣味/可行", "S2 查重", "结论"],
      rows: [
        [{ text: "细粒度边界配对 DiD" }, { text: "8.5 / 9.0" }, { text: "0 撞车 (40篇)" }, { text: "★ 入选", tone: "pass" }],
        [{ text: "夜间灯光替代产值 IV" }, { text: "8.2 / 8.5" }, { text: "低重叠" }, { text: "备选", tone: "accent" }],
        [{ text: "高频财报语调指数" }, { text: "6.5 / 7.8" }, { text: "3 篇高度近似" }, { text: "淘汰", tone: "fail" }],
        [{ text: "跨州最低工资外溢" }, { text: "7.9 / 6.0" }, { text: "行政库受限" }, { text: "暂缓", tone: "warn" }],
      ],
    },
    en: {
      kind: "table",
      title: "Candidate Proposal Scorecard",
      badge: "Proposal Scoring & S2",
      headers: ["Proposal", "Int / Feas", "S2 Overlap", "Gate"],
      rows: [
        [{ text: "Border-Pair Granular DiD" }, { text: "8.5 / 9.0" }, { text: "0/40 hits" }, { text: "★ KEEP", tone: "pass" }],
        [{ text: "Nightlight Export IV" }, { text: "8.2 / 8.5" }, { text: "Low" }, { text: "BACKUP", tone: "accent" }],
        [{ text: "Filing Tone Index" }, { text: "6.5 / 7.8" }, { text: "3 near-dups" }, { text: "DROP", tone: "fail" }],
        [{ text: "Cross-State Wage Spill" }, { text: "7.9 / 6.0" }, { text: "Restricted" }, { text: "HOLD", tone: "warn" }],
      ],
    },
  },

  "lingzhi227/agent-research-skills/research-planning": {
    zh: {
      kind: "diagram",
      variant: "pipeline",
      badge: "研究里程碑与大纲蓝图",
      title: "Research Roadmap & IMRAD Blueprint",
      nodes: [
        { tag: "M1", title: "面板合并与描述统计", detail: "宽带×县域海关库 · Table 1", status: "done" },
        { tag: "M2", title: "地形坡度 IV 与事件研究", detail: "识别农村电商出口因果效应", status: "accent" },
        { tag: "M3", title: "章节蓝图 §1–§5 定稿", detail: "引言钩子 → 识别 → 异质性", status: "active" },
        { tag: "预案", title: "小样本风险兜底方案", detail: "样本 <500 时改用夜间灯光代理", status: "done" },
      ],
    },
    en: {
      kind: "diagram",
      variant: "pipeline",
      badge: "Milestones & Outline",
      title: "Research Roadmap & IMRAD Blueprint",
      nodes: [
        { tag: "M1", title: "Panel Merge & Summary Tab.", detail: "Broadband × customs · Tab. 1", status: "done" },
        { tag: "M2", title: "Terrain IV & Event Study", detail: "Causal effect on rural exports", status: "accent" },
        { tag: "M3", title: "IMRAD Skeleton §1–§5", detail: "Hook → Setting → ID → Main", status: "active" },
        { tag: "PLAN B", title: "Small-Sample Contingency", detail: "Nightlight proxy if firm N < 500", status: "done" },
      ],
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 8. BESPOKE MATRICES, LEDGERS & ROUTERS (Each with its real domain columns!)
  // ═══════════════════════════════════════════════════════════════════════════

  "brycewang-stanford/Awesome-Journal-Skills": {
    zh: {
      kind: "table",
      title: "journal_skill_router (744 Venues)",
      badge: "744 本顶刊路由",
      headers: ["目标刊物", "核心审稿红线", "匹配技能包"],
      rows: [
        [{ text: "QJE / AER" }, { text: "外生冲击透明 + 机制闭环" }, { text: "qje-skills", tone: "accent" }],
        [{ text: "Econometrica" }, { text: "渐近性质证明 + 蒙特卡洛" }, { text: "ecta-skills", tone: "accent" }],
        [{ text: "经济研究" }, { text: "制度背景扎实 + 政策含义" }, { text: "erj-skills", tone: "pass" }],
      ],
    },
    en: {
      kind: "table",
      title: "journal_skill_router (744 Venues)",
      badge: "744-Venue Router",
      headers: ["Target Venue", "Editorial Bar", "Pack"],
      rows: [
        [{ text: "QJE / AER" }, { text: "Clean shock + mechanism" }, { text: "qje-skills", tone: "accent" }],
        [{ text: "Econometrica" }, { text: "Formal identification + MC" }, { text: "ecta-skills", tone: "accent" }],
        [{ text: "JFE / RFS" }, { text: "Endogeneity & economic mag." }, { text: "jfe-skills", tone: "pass" }],
      ],
    },
  },

  "pedrohcgs/claude-code-my-workflow/audit-reproducibility": {
    zh: {
      kind: "table",
      title: "reproducibility_audit.md",
      badge: "手稿—代码数值审计",
      headers: ["正文声明", "论文值", "重算值", "判定"],
      rows: [
        [{ text: "Tab.2 ATT" }, { text: "−1.632" }, { text: "−1.628" }, { text: "PASS", tone: "pass" }],
        [{ text: "Tab.3 SE" }, { text: "(0.584)" }, { text: "(0.591)" }, { text: "EXPL", tone: "warn" }],
        [{ text: "Slide p.14" }, { text: "0.342" }, { text: "0.291" }, { text: "DRIFT", tone: "fail" }],
      ],
    },
    en: {
      kind: "table",
      title: "reproducibility_audit.md",
      badge: "Numeric Audit",
      headers: ["Claim", "Paper", "Computed", "Verdict"],
      rows: [
        [{ text: "Tab.2 ATT" }, { text: "−1.632" }, { text: "−1.628" }, { text: "PASS", tone: "pass" }],
        [{ text: "Tab.3 SE" }, { text: "(0.584)" }, { text: "(0.591)" }, { text: "EXPL", tone: "warn" }],
        [{ text: "Slide p.14" }, { text: "0.342" }, { text: "0.291" }, { text: "DRIFT", tone: "fail" }],
      ],
    },
  },

  "pedrohcgs/claude-code-my-workflow/differential-audit": {
    zh: {
      kind: "table",
      title: "impl_parity_crosswalk.md",
      badge: "跨语言数值对齐",
      headers: ["核验量", "R (fixest)", "Stata (reghdfe)", "容差"],
      rows: [
        [{ text: "点估计 β̂" }, { text: "0.314159" }, { text: "0.314159" }, { text: "<1e-6 ✓", tone: "pass" }],
        [{ text: "聚类 SE" }, { text: "0.0521" }, { text: "0.0524" }, { text: "SSC 差异", tone: "warn" }],
        [{ text: "吸收自由度" }, { text: "8,412" }, { text: "8,412" }, { text: "Exact ✓", tone: "pass" }],
      ],
    },
    en: {
      kind: "table",
      title: "impl_parity_crosswalk.md",
      badge: "Parity Crosswalk",
      headers: ["Quantity", "R (fixest)", "Stata (reghdfe)", "Status"],
      rows: [
        [{ text: "Point β̂" }, { text: "0.314159" }, { text: "0.314159" }, { text: "<1e-6 ✓", tone: "pass" }],
        [{ text: "Cluster SE" }, { text: "0.0521" }, { text: "0.0524" }, { text: "SSC DOF", tone: "warn" }],
        [{ text: "Valid N" }, { text: "8,412" }, { text: "8,412" }, { text: "Exact ✓", tone: "pass" }],
      ],
    },
  },

  "pedrohcgs/claude-code-my-workflow/simulation-study": {
    zh: {
      kind: "booktabs",
      badge: "蒙特卡洛有限样本表",
      caption: "Table: Monte Carlo Bias & Coverage (R = 2,000)",
      note: "True ATT = 0.20 · Staggered DGP",
      headers: ["Estimator", "Bias", "RMSE", "95% Cov."],
      rows: [
        {
          label: "TWFE OLS",
          cells: [
            { text: "−0.142", tone: "fail" },
            { text: "0.184" },
            { text: "61.4%", tone: "fail" },
          ],
        },
        {
          label: "Sun & Abraham",
          cells: [
            { text: "+0.004" },
            { text: "0.052", tone: "underline" },
            { text: "94.8%", tone: "pass" },
          ],
        },
        {
          label: "Callaway–S. DR",
          cells: [
            { text: "+0.002", tone: "bold" },
            { text: "0.049", tone: "bold" },
            { text: "95.1%", tone: "pass" },
          ],
        },
      ],
    },
    en: {
      kind: "booktabs",
      badge: "Monte Carlo Table",
      caption: "Table: Monte Carlo Bias & Coverage (R = 2,000)",
      note: "True ATT = 0.20 · Staggered DGP",
      headers: ["Estimator", "Bias", "RMSE", "95% Cov."],
      rows: [
        {
          label: "TWFE OLS",
          cells: [
            { text: "−0.142", tone: "fail" },
            { text: "0.184" },
            { text: "61.4%", tone: "fail" },
          ],
        },
        {
          label: "Sun & Abraham",
          cells: [
            { text: "+0.004" },
            { text: "0.052", tone: "underline" },
            { text: "94.8%", tone: "pass" },
          ],
        },
        {
          label: "Callaway–S. DR",
          cells: [
            { text: "+0.002", tone: "bold" },
            { text: "0.049", tone: "bold" },
            { text: "95.1%", tone: "pass" },
          ],
        },
      ],
    },
  },

  "lingzhi227/agent-research-skills/data-analysis": {
    zh: {
      kind: "table",
      title: "stat_summary_4round.json",
      badge: "假设检验选型 + 四审",
      headers: ["数据分布特征", "自动匹配检验", "效应量与校正"],
      rows: [
        [{ text: "两组正态齐性" }, { text: "Welch / Student t" }, { text: "Cohen's d = 0.64", tone: "pass" }],
        [{ text: "偏态等级指标" }, { text: "Mann–Whitney U" }, { text: "Rank-biserial r", tone: "accent" }],
        [{ text: "12 项多重比较" }, { text: "Benjamini–Hochberg" }, { text: "FDR q < 0.05 ✓", tone: "pass" }],
      ],
    },
    en: {
      kind: "table",
      title: "stat_summary_4round.json",
      badge: "Test Triage + FDR",
      headers: ["Regime", "Selected Test", "Effect & FDR"],
      rows: [
        [{ text: "2-group normal" }, { text: "Welch / Student t" }, { text: "Cohen's d = 0.64", tone: "pass" }],
        [{ text: "Skewed ordinal" }, { text: "Mann–Whitney U" }, { text: "Rank-biserial r", tone: "accent" }],
        [{ text: "12 hypotheses" }, { text: "Benjamini–Hochberg" }, { text: "FDR q < 0.05 ✓", tone: "pass" }],
      ],
    },
  },

  "pedrohcgs/claude-code-my-workflow/deep-audit": {
    zh: {
      kind: "table",
      title: "adversarial_audit_report.md",
      badge: "多透镜对抗审计",
      headers: ["审查透镜", "发现隐患", "严重度"],
      rows: [
        [{ text: "识别边界反例" }, { text: "早处理组为控制时产生负权重" }, { text: "HIGH", tone: "fail" }],
        [{ text: "定理 2 秩条件" }, { text: "弱工具变量情形缺少局部渐近说明" }, { text: "MED", tone: "warn" }],
        [{ text: "代码边界单元" }, { text: "空队列年份权重归一化除零保护" }, { text: "FIXED", tone: "pass" }],
      ],
    },
    en: {
      kind: "table",
      title: "adversarial_audit_report.md",
      badge: "Adversarial Audit",
      headers: ["Audit Lens", "Finding", "Severity"],
      rows: [
        [{ text: "ID Counterexample" }, { text: "Already-treated units get neg weight" }, { text: "HIGH", tone: "fail" }],
        [{ text: "Thm. 2 Rank Cond." }, { text: "Weak-IV boundary unstated in proof" }, { text: "MED", tone: "warn" }],
        [{ text: "Empty Cohort Edge" }, { text: "Zero-denom guard verified in R" }, { text: "PASS", tone: "pass" }],
      ],
    },
  },

  "pedrohcgs/claude-code-my-workflow/diagnose": {
    zh: {
      kind: "table",
      title: "mwe_pipeline_bisect.log",
      badge: "最小复现二分排障",
      headers: ["阶段脚本", "不变量断言", "二分状态"],
      rows: [
        [{ text: "01_merge_cpi.R" }, { text: "nrow == 12,480 且无重复键" }, { text: "PASS", tone: "pass" }],
        [{ text: "02_deflate.R" }, { text: "基期 2015=100 换算错位 1 年" }, { text: "CULPRIT", tone: "fail" }],
        [{ text: "03_feols.R" }, { text: "修复基期后系数恢复 +0.118" }, { text: "VERIFIED", tone: "pass" }],
      ],
    },
    en: {
      kind: "table",
      title: "mwe_pipeline_bisect.log",
      badge: "MWE Pipeline Bisect",
      headers: ["Stage", "Invariant Check", "Bisect"],
      rows: [
        [{ text: "01_merge_cpi.R" }, { text: "nrow == 12,480 · unique keys" }, { text: "PASS", tone: "pass" }],
        [{ text: "02_deflate.R" }, { text: "CPI base-year shifted by 1 yr" }, { text: "CULPRIT", tone: "fail" }],
        [{ text: "03_feols.R" }, { text: "Estimate restored to +0.118" }, { text: "FIXED", tone: "pass" }],
      ],
    },
  },

  "fcakyon/phd-skills/paper-verification": {
    zh: {
      kind: "table",
      title: "manuscript_code_crossverify.md",
      badge: "手稿—源码四维核对",
      headers: ["手稿位置", "正文表述", "底层源码/日志", "结论"],
      rows: [
        [{ text: "Abstract L3" }, { text: "13,999 样本" }, { text: "len(split)==13999" }, { text: "MATCH", tone: "pass" }],
        [{ text: "§3 Eq.(5)" }, { text: "温度系数 1/τ" }, { text: "loss.py 乘了 τ" }, { text: "MISMATCH", tone: "fail" }],
        [{ text: "Tab.2 Col.3" }, { text: "F1 = 84.6%" }, { text: "eval.json: 84.61" }, { text: "MATCH", tone: "pass" }],
      ],
    },
    en: {
      kind: "table",
      title: "manuscript_code_crossverify.md",
      badge: "Paper–Code Verify",
      headers: ["Location", "Paper Claim", "Code / Log", "Check"],
      rows: [
        [{ text: "Abstract L3" }, { text: "13,999 frames" }, { text: "len(split)==13999" }, { text: "MATCH", tone: "pass" }],
        [{ text: "§3 Eq.(5)" }, { text: "Divided by τ" }, { text: "loss.py multiplies τ" }, { text: "BUG", tone: "fail" }],
        [{ text: "Tab.2 Col.3" }, { text: "F1 = 84.6%" }, { text: "eval.json: 84.61" }, { text: "MATCH", tone: "pass" }],
      ],
    },
  },
  "paper-verification": {
    zh: {
      kind: "table",
      title: "manuscript_code_crossverify.md",
      badge: "手稿—源码四维核对",
      headers: ["手稿位置", "正文表述", "底层源码/日志", "结论"],
      rows: [
        [{ text: "Abstract L3" }, { text: "13,999 样本" }, { text: "len(split)==13999" }, { text: "MATCH", tone: "pass" }],
        [{ text: "§3 Eq.(5)" }, { text: "温度系数 1/τ" }, { text: "loss.py 乘了 τ" }, { text: "MISMATCH", tone: "fail" }],
        [{ text: "Tab.2 Col.3" }, { text: "F1 = 84.6%" }, { text: "eval.json: 84.61" }, { text: "MATCH", tone: "pass" }],
      ],
    },
    en: {
      kind: "table",
      title: "manuscript_code_crossverify.md",
      badge: "Paper–Code Verify",
      headers: ["Location", "Paper Claim", "Code / Log", "Check"],
      rows: [
        [{ text: "Abstract L3" }, { text: "13,999 frames" }, { text: "len(split)==13999" }, { text: "MATCH", tone: "pass" }],
        [{ text: "§3 Eq.(5)" }, { text: "Divided by τ" }, { text: "loss.py multiplies τ" }, { text: "BUG", tone: "fail" }],
        [{ text: "Tab.2 Col.3" }, { text: "F1 = 84.6%" }, { text: "eval.json: 84.61" }, { text: "MATCH", tone: "pass" }],
      ],
    },
  },

  "literature/lit-review-assistant": {
    zh: {
      kind: "table",
      title: "econ_identification_matrix.md",
      badge: "经济学识别矩阵",
      headers: ["代表文献", "外生冲击/设计", "核心系数", "局限/缺口"],
      rows: [
        [{ text: "Autor et al. 13" }, { text: "ADH 贸易冲击 IV" }, { text: "制造业就业 −0.60" }, { text: "服务业吸收" }],
        [{ text: "Acemoglu 20" }, { text: "工业机器人渗透" }, { text: "就业率 −0.37***" }, { text: "企业级异质性" }],
        [{ text: "Dauth et al. 21" }, { text: "德国行政纵向数据" }, { text: "在职转岗抵消流失" }, { text: "发展中国家" }],
      ],
    },
    en: {
      kind: "table",
      title: "econ_identification_matrix.md",
      badge: "Econ ID Matrix",
      headers: ["Paper", "Identification", "Main Estimate", "Gap"],
      rows: [
        [{ text: "Autor et al. 13" }, { text: "China shock IV" }, { text: "Mfg emp −0.60" }, { text: "Service offset" }],
        [{ text: "Acemoglu 20" }, { text: "Robot exposure IV" }, { text: "Emp −0.37***" }, { text: "Firm reallocation" }],
        [{ text: "Dauth et al. 21" }, { text: "Admin worker panel" }, { text: "Incumbent retention" }, { text: "Emerging econ" }],
      ],
    },
  },

  "fcakyon/phd-skills/literature-research": {
    zh: {
      kind: "table",
      title: "systematic_triage_table.md",
      badge: "引文链筛选矩阵",
      headers: ["论文 (年份)", "顶刊/顶会", "开源代码", "相关度"],
      rows: [
        [{ text: "Athey & Wager (2021)" }, { text: "Econometrica" }, { text: "grf ✓", tone: "pass" }, { text: "P0 核心", tone: "accent" }],
        [{ text: "Chernozhukov (2018)" }, { text: "Econometrics J." }, { text: "DoubleML ✓", tone: "pass" }, { text: "P0 核心", tone: "accent" }],
        [{ text: "Farrell et al. (2021)" }, { text: "Econometrica" }, { text: "脚本局部", tone: "warn" }, { text: "P1 理论", tone: "muted" }],
      ],
    },
    en: {
      kind: "table",
      title: "systematic_triage_table.md",
      badge: "Citation Triage",
      headers: ["Paper", "Venue", "Code", "Tier"],
      rows: [
        [{ text: "Athey & Wager (2021)" }, { text: "Econometrica" }, { text: "grf ✓", tone: "pass" }, { text: "P0 Core", tone: "accent" }],
        [{ text: "Chernozhukov (2018)" }, { text: "Econometrics J." }, { text: "DoubleML ✓", tone: "pass" }, { text: "P0 Core", tone: "accent" }],
        [{ text: "Farrell et al. (2021)" }, { text: "Econometrica" }, { text: "Partial", tone: "warn" }, { text: "P1 Theory", tone: "muted" }],
      ],
    },
  },

  "lingzhi227/agent-research-skills/literature-review": {
    zh: {
      kind: "table",
      title: "thematic_debate_synthesis.md",
      badge: "学派争鸣综合表",
      headers: ["研究维度", "路径一 (结构学派)", "路径二 (简约设计)", "待解张力"],
      rows: [
        [{ text: "识别来源" }, { text: "均衡约束与反事实模拟" }, { text: "准自然实验局部效应" }, { text: "外部有效性" }],
        [{ text: "数据粒度" }, { text: "行业/区域加总均衡" }, { text: "行政微观高频面板" }, { text: "一般均衡加总" }],
        [{ text: "政策外推" }, { text: "可评估未实施新政", tone: "pass" }, { text: "内部因果极稳健", tone: "pass" }, { text: "结构—简约融合" }],
      ],
    },
    en: {
      kind: "table",
      title: "thematic_debate_synthesis.md",
      badge: "Thematic Synthesis",
      headers: ["Axis", "Structural", "Reduced-Form", "Open Tension"],
      rows: [
        [{ text: "Identification" }, { text: "Equilibrium model" }, { text: "Quasi-experiment" }, { text: "External validity" }],
        [{ text: "Granularity" }, { text: "Market aggregates" }, { text: "Admin micro-panel" }, { text: "GE aggregation" }],
        [{ text: "Policy Use" }, { text: "Counterfactuals ✓", tone: "pass" }, { text: "Credible LATE ✓", tone: "pass" }, { text: "Sufficient stats" }],
      ],
    },
  },

  "pedrohcgs/claude-code-my-workflow/research-ideation": {
    zh: {
      kind: "table",
      title: "rq_feasibility_matrix.md",
      badge: "选题可行性评分表",
      headers: ["候选研究问题", "数据可得性", "识别干净度", "优先级"],
      rows: [
        [{ text: "RQ1: 碳交易扩容与绿专" }, { text: "高 (上市公司)", tone: "pass" }, { text: "高 (批次门槛)", tone: "pass" }, { text: "★ 首选", tone: "accent" }],
        [{ text: "RQ2: 供应链上下游传导" }, { text: "中 (前五大客户)" }, { text: "中 (网络内生)", tone: "warn" }, { text: "次选" }],
        [{ text: "RQ3: 非上市小微退出" }, { text: "低 (工商抽样)", tone: "fail" }, { text: "高" }, { text: "暂缓", tone: "muted" }],
      ],
    },
    en: {
      kind: "table",
      title: "rq_feasibility_matrix.md",
      badge: "RQ Feasibility Rank",
      headers: ["Candidate RQ", "Data Access", "ID Credibility", "Rank"],
      rows: [
        [{ text: "RQ1: ETS & green R&D" }, { text: "High (firm panel)", tone: "pass" }, { text: "High (cutoff)", tone: "pass" }, { text: "★ #1", tone: "accent" }],
        [{ text: "RQ2: Supply spillovers" }, { text: "Med (top-5 links)" }, { text: "Med (network)", tone: "warn" }, { text: "#2" }],
        [{ text: "RQ3: Informal exit" }, { text: "Low (restricted)", tone: "fail" }, { text: "High" }, { text: "Hold", tone: "muted" }],
      ],
    },
  },

  "lingzhi227/agent-research-skills/novelty-assessment": {
    zh: {
      kind: "table",
      title: "prior_art_overlap_audit.md",
      badge: "10 轮文献新颖度审计",
      headers: ["最相近既有工作", "方法重叠度", "本文实质性增量"],
      rows: [
        [{ text: "Sant'Anna & Zhao (2020)" }, { text: "35% (双稳健框架)" }, { text: "扩展至连续多维处理强度", tone: "pass" }],
        [{ text: "Callaway et al. (2024)" }, { text: "48% (剂量响应)", tone: "warn" }, { text: "引入高维协变量机器学习去偏", tone: "pass" }],
        [{ text: "综合新颖度判定" }, { text: "无直接撞车论文" }, { text: "STRONG NOVELTY ✓", tone: "accent" }],
      ],
    },
    en: {
      kind: "table",
      title: "prior_art_overlap_audit.md",
      badge: "10-Round Novelty Check",
      headers: ["Closest Prior Art", "Overlap", "Distinct Delta"],
      rows: [
        [{ text: "Sant'Anna & Zhao (2020)" }, { text: "35% (DR core)" }, { text: "Continuous multi-dose D", tone: "pass" }],
        [{ text: "Callaway et al. (2024)" }, { text: "48% (dose DiD)", tone: "warn" }, { text: "Debiased ML covariates", tone: "pass" }],
        [{ text: "Overall Verdict" }, { text: "0 collisions" }, { text: "STRONG NOVELTY ✓", tone: "accent" }],
      ],
    },
  },

  "fcakyon/phd-skills/experiment-design": {
    zh: {
      kind: "table",
      title: "single_factor_ablation_grid.md",
      badge: "单变量控制实验矩阵",
      headers: ["Run ID", "变动因子", "设定值", "固定基线 · 预算"],
      rows: [
        [{ text: "R0 (Base)" }, { text: "参照基准" }, { text: "默认配置" }, { text: "Seed 1–3 · 6 GPUh" }],
        [{ text: "R1" }, { text: "损失温度 τ" }, { text: "0.07 → 0.03", tone: "accent" }, { text: "其余全锁 · 6 GPUh" }],
        [{ text: "R2" }, { text: "历史窗口 K" }, { text: "4 → 16 期", tone: "accent" }, { text: "其余全锁 · 8 GPUh" }],
      ],
    },
    en: {
      kind: "table",
      title: "single_factor_ablation_grid.md",
      badge: "Control Factor Grid",
      headers: ["Run ID", "Isolated Factor", "Level", "Fixed Budget"],
      rows: [
        [{ text: "R0 (Base)" }, { text: "Reference" }, { text: "Default" }, { text: "3 seeds · 6 GPUh" }],
        [{ text: "R1" }, { text: "Temp τ" }, { text: "0.07 → 0.03", tone: "accent" }, { text: "All else fixed · 6h" }],
        [{ text: "R2" }, { text: "Window K" }, { text: "4 → 16 lags", tone: "accent" }, { text: "All else fixed · 8h" }],
      ],
    },
  },

  "fcakyon/phd-skills/latex-setup": {
    zh: {
      kind: "table",
      title: "texlive_venue_diagnostics.log",
      badge: "编译器与期刊宏包配置",
      headers: ["检测项", "当前环境状态", "目标模板适配"],
      rows: [
        [{ text: "引擎链" }, { text: "pdfLaTeX + XeLaTeX 2025" }, { text: "READY", tone: "pass" }],
        [{ text: "文献后端" }, { text: "biber 2.20 / natbib" }, { text: "AER / NeurIPS ✓", tone: "pass" }],
        [{ text: "宏包卫生" }, { text: "清理重复 hyperref 加载" }, { text: "0 Warnings", tone: "accent" }],
      ],
    },
    en: {
      kind: "table",
      title: "texlive_venue_diagnostics.log",
      badge: "TeX Stack Setup",
      headers: ["Component", "Detected", "Venue Status"],
      rows: [
        [{ text: "Engines" }, { text: "pdfLaTeX + XeLaTeX 2025" }, { text: "READY", tone: "pass" }],
        [{ text: "Bib Backend" }, { text: "biber 2.20 / natbib" }, { text: "AER / NeurIPS ✓", tone: "pass" }],
        [{ text: "Macro Hygiene" }, { text: "Deduplicated hyperref" }, { text: "0 Warnings", tone: "accent" }],
      ],
    },
  },

  "pedrohcgs/claude-code-my-workflow/respond-to-referees": {
    zh: {
      kind: "table",
      title: "referee_response_crosswalk.md",
      badge: "审稿意见逐条核查单",
      headers: ["编号", "审稿人关切", "修改稿落点", "核实"],
      rows: [
        [{ text: "R1.1" }, { text: "交叠处理负权重偏误" }, { text: "Table 3 & §4.2 (C&S)" }, { text: "VERIFIED", tone: "pass" }],
        [{ text: "R1.2" }, { text: "空间溢出安慰剂检验" }, { text: "Appendix Fig. A2" }, { text: "VERIFIED", tone: "pass" }],
        [{ text: "R2.4" }, { text: "更换名义/实际平减指数" }, { text: "手稿尚未体现改动" }, { text: "FLAGGED", tone: "warn" }],
      ],
    },
    en: {
      kind: "table",
      title: "referee_response_crosswalk.md",
      badge: "Referee Crosswalk",
      headers: ["Item", "Referee Concern", "Manuscript Locator", "Audit"],
      rows: [
        [{ text: "R1.1" }, { text: "TWFE negative weights" }, { text: "Table 3 & §4.2 (C&S)" }, { text: "VERIFIED", tone: "pass" }],
        [{ text: "R1.2" }, { text: "Spatial spillover check" }, { text: "Appendix Fig. A2" }, { text: "VERIFIED", tone: "pass" }],
        [{ text: "R2.4" }, { text: "Alternative CPI deflator" }, { text: "No edit found yet" }, { text: "FLAGGED", tone: "warn" }],
      ],
    },
  },

  "data/stata-data-cleaning": {
    zh: {
      kind: "code",
      badge: "可复现面板清洗管线",
      lang: "STATA",
      fileLabel: "01_clean_panel.do  (raw → analysis)",
      lines: [
        "mvdecode income wage, mv(-99 -98 = .a \\ -97 = .b)",
        "bysort firm_id (year): assert _N == 1 | year > year[_n-1]",
        "isid firm_id year, sort   // 强制面板主键唯一",
        'save "data/clean/firm_panel_v1.dta", replace',
      ],
      outputLine: "✓ Codebook + 14 assertions logged · raw/ untouched",
    },
    en: {
      kind: "code",
      badge: "Stata Clean Pipeline",
      lang: "STATA",
      fileLabel: "01_clean_panel.do  (raw → analysis)",
      lines: [
        "mvdecode income wage, mv(-99 -98 = .a \\ -97 = .b)",
        "bysort firm_id (year): assert _N == 1 | year > year[_n-1]",
        "isid firm_id year, sort   // enforce unique panel key",
        'save "data/clean/firm_panel_v1.dta", replace',
      ],
      outputLine: "✓ Codebook + 14 assertions logged · raw/ untouched",
    },
  },

  "data/api-data-fetcher": {
    zh: {
      kind: "code",
      badge: "FRED / 世行宏观拉取",
      lang: "PYTHON",
      fileLabel: "fetch_macro_panel.py  (FRED · WDI · IMF)",
      lines: [
        'cpi = fred.get_series("CPIAUCSL", observation_start="2000-01-01")',
        'wdi = wbdata.get_dataframe({"NY.GDP.PCAP.KD": "gdp_pc"}, country="all")',
        'panel = harmonize_quarterly(cpi, wdi).to_parquet("macro_qtr.parquet")',
      ],
      outputLine: "✓ Cached 186 countries × 96 quarters + vintage metadata",
    },
    en: {
      kind: "code",
      badge: "Macro API Fetcher",
      lang: "PYTHON",
      fileLabel: "fetch_macro_panel.py  (FRED · WDI · IMF)",
      lines: [
        'cpi = fred.get_series("CPIAUCSL", observation_start="2000-01-01")',
        'wdi = wbdata.get_dataframe({"NY.GDP.PCAP.KD": "gdp_pc"}, country="all")',
        'panel = harmonize_quarterly(cpi, wdi).to_parquet("macro_qtr.parquet")',
      ],
      outputLine: "✓ Cached 186 countries × 96 quarters + vintage metadata",
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 9. AUTHENTIC PROJECT SCAFFOLD TREES (Each with its real SKILL.md paths!)
  // ═══════════════════════════════════════════════════════════════════════════

  "pedrohcgs/claude-code-my-workflow/stata-replication": {
    zh: {
      kind: "tree",
      title: "scripts/stata/  (stata-mcp)",
      badge: "AEA Stata 复现流",
      lines: [
        { tree: "├── 00_install.do", comment: "# ssc 依赖锁定 & 路径全局变量" },
        { tree: "├── 01_clean.do", comment: "# 原始库 → 平衡面板校验" },
        { tree: "├── 03_regressions.do", comment: "# reghdfe + esttab 导出" },
        { tree: "└── 99_run_all.do", comment: "# 单命令重跑全部表图日志" },
      ],
    },
    en: {
      kind: "tree",
      title: "scripts/stata/  (stata-mcp)",
      badge: "AEA Stata Pipeline",
      lines: [
        { tree: "├── 00_install.do", comment: "# ssc pin & global paths" },
        { tree: "├── 01_clean.do", comment: "# raw → verified panel" },
        { tree: "├── 03_regressions.do", comment: "# reghdfe + esttab .tex" },
        { tree: "└── 99_run_all.do", comment: "# one-click master script" },
      ],
    },
  },

  "pedrohcgs/claude-code-my-workflow/replication-package": {
    zh: {
      kind: "tree",
      title: "openICPSR_deposit/",
      badge: "AEA DCAS 复现包",
      lines: [
        { tree: "├── README.md", comment: "# 数据可得性声明 & 表图行号映射" },
        { tree: "├── data/raw/DUA_note.md", comment: "# 受限行政数据获取指引" },
        { tree: "├── code/00_master.R", comment: "# 零手工干预全表图生成" },
        { tree: "└── DCAS_checklist.md", comment: "# AEA 数据编辑部 18 项核查" },
      ],
    },
    en: {
      kind: "tree",
      title: "openICPSR_deposit/",
      badge: "AEA DCAS Package",
      lines: [
        { tree: "├── README.md", comment: "# DAS & Table-to-line map" },
        { tree: "├── data/raw/DUA_note.md", comment: "# Restricted data instructions" },
        { tree: "├── code/00_master.R", comment: "# Push-button master runner" },
        { tree: "└── DCAS_checklist.md", comment: "# 18/18 AEA DCAS items PASS" },
      ],
    },
  },

  "pedrohcgs/claude-code-my-workflow/capture-environment": {
    zh: {
      kind: "tree",
      title: "env_lock_snapshot/",
      badge: "跨语言环境锁",
      lines: [
        { tree: "├── renv.lock", comment: "# R 4.4.1 · fixest 0.12.1" },
        { tree: "├── pyproject.toml", comment: "# Python 3.12 · uv.lock" },
        { tree: "├── stata_ado_manifest.txt", comment: "# Stata 18 MP + ssc 快照" },
        { tree: "└── COMPUTATIONAL_ENV.md", comment: "# CPU/RAM/耗时声明段" },
      ],
    },
    en: {
      kind: "tree",
      title: "env_lock_snapshot/",
      badge: "Multi-Stack Lock",
      lines: [
        { tree: "├── renv.lock", comment: "# R 4.4.1 · fixest 0.12.1" },
        { tree: "├── pyproject.toml", comment: "# Python 3.12 · uv.lock" },
        { tree: "├── stata_ado_manifest.txt", comment: "# Stata 18 MP + ado versions" },
        { tree: "└── COMPUTATIONAL_ENV.md", comment: "# Hardware & runtime note" },
      ],
    },
  },

  "lingzhi227/agent-research-skills/deep-research": {
    zh: {
      kind: "tree",
      title: "deep-research/{topic}/",
      badge: "六阶段门禁文献包",
      lines: [
        { tree: "├── phase1_frontier/frontier.md", comment: "# ≥10 篇近两年脉冲前沿" },
        { tree: "├── phase3_clusters/themes.json", comment: "# 方法谱系与引文聚类" },
        { tree: "├── paper_db.jsonl", comment: "# 120+ 篇结构化元数据" },
        { tree: "└── phase6_report/final_review.md", comment: "# 带研究缺口的深度综述" },
      ],
    },
    en: {
      kind: "tree",
      title: "deep-research/{topic}/",
      badge: "6-Gate Research Pack",
      lines: [
        { tree: "├── phase1_frontier/frontier.md", comment: "# ≥10 frontier papers gate" },
        { tree: "├── phase3_clusters/themes.json", comment: "# Method taxonomy clusters" },
        { tree: "├── paper_db.jsonl", comment: "# 120+ verified records" },
        { tree: "└── phase6_report/final_review.md", comment: "# Full synthesis & gaps" },
      ],
    },
  },

  "lingzhi227/agent-research-skills/github-research": {
    zh: {
      kind: "tree",
      title: "github-research/{slug}/",
      badge: "开源基线源码审计",
      lines: [
        { tree: "├── repo_db.jsonl", comment: "# Star/活跃度/许可证初筛 80 库" },
        { tree: "├── phase3_deep_read/", comment: "# 核心算子源码与复现完整度" },
        { tree: "├── baseline_shortlist.md", comment: "# Top-5 可直接跑通对比基线" },
        { tree: "└── reusable_modules.md", comment: "# 可借用数据加载与评估脚手架" },
      ],
    },
    en: {
      kind: "tree",
      title: "github-research/{slug}/",
      badge: "GitHub Baseline Audit",
      lines: [
        { tree: "├── repo_db.jsonl", comment: "# 80 repos triaged by health" },
        { tree: "├── phase3_deep_read/", comment: "# Core module & repro audit" },
        { tree: "├── baseline_shortlist.md", comment: "# Top-5 runnable baselines" },
        { tree: "└── reusable_modules.md", comment: "# Data loader & metric hooks" },
      ],
    },
  },

  "lingzhi227/agent-research-skills/survey-generation": {
    zh: {
      kind: "tree",
      title: "autosurvey_paper/",
      badge: "长篇综述论文工程",
      lines: [
        { tree: "├── outline_taxonomy.json", comment: "# 领域多级分类树大纲" },
        { tree: "├── sections/03_methods.tex", comment: "# 跨 60+ 篇文献方法对比" },
        { tree: "├── references.bib", comment: "# 自动去重核验引文库" },
        { tree: "└── main_survey.pdf", comment: "# 完整可编译综述长文" },
      ],
    },
    en: {
      kind: "tree",
      title: "autosurvey_paper/",
      badge: "AutoSurvey Project",
      lines: [
        { tree: "├── outline_taxonomy.json", comment: "# Hierarchical taxonomy tree" },
        { tree: "├── sections/03_methods.tex", comment: "# 60+ paper synthesis" },
        { tree: "├── references.bib", comment: "# Deduplicated citations" },
        { tree: "└── main_survey.pdf", comment: "# Compiled survey manuscript" },
      ],
    },
  },

  "lingzhi227/agent-research-skills/experiment-code": {
    zh: {
      kind: "tree",
      title: "experiment_workspace/",
      badge: "锁种子实验代码库",
      lines: [
        { tree: "├── experiment.py", comment: "# --seed 42 --ablation 模块开关" },
        { tree: "├── run_grid.sh", comment: "# 基线与消融批量调度脚本" },
        { tree: "├── results/metrics.json", comment: "# 均值±标准差结构化日志" },
        { tree: "└── notes.txt", comment: "# 每次运行超参变更记录" },
      ],
    },
    en: {
      kind: "tree",
      title: "experiment_workspace/",
      badge: "Seed-Pinned Repo",
      lines: [
        { tree: "├── experiment.py", comment: "# --seed 42 --ablation flags" },
        { tree: "├── run_grid.sh", comment: "# Baseline & ablation runner" },
        { tree: "├── results/metrics.json", comment: "# Mean ± std structured log" },
        { tree: "└── notes.txt", comment: "# Run-by-run changelog" },
      ],
    },
  },

  "fcakyon/phd-skills/reproduce": {
    zh: {
      kind: "tree",
      title: "repro/2405.09871/",
      badge: "arXiv 从零复现目录",
      lines: [
        { tree: "├── paper.md", comment: "# 阶段 1: 论文公式与设置抽取" },
        { tree: "├── gaps_filled.md", comment: "# 阶段 2: 未披露超参合理补全" },
        { tree: "├── code/smoke_test.py", comment: "# 阶段 3: 小样本收敛烟雾验证" },
        { tree: "└── report.md", comment: "# 阶段 4: 复现值 vs 原文误差表" },
      ],
    },
    en: {
      kind: "tree",
      title: "repro/2405.09871/",
      badge: "From-Scratch Repro",
      lines: [
        { tree: "├── paper.md", comment: "# Stage 1: equations & setup" },
        { tree: "├── gaps_filled.md", comment: "# Stage 2: missing hyperparams" },
        { tree: "├── code/smoke_test.py", comment: "# Stage 3: smoke run green" },
        { tree: "└── report.md", comment: "# Stage 4: paper vs repro delta" },
      ],
    },
  },

  "fcakyon/phd-skills/research-publishing": {
    zh: {
      kind: "tree",
      title: "camera_ready_release/",
      badge: "开源与发表发布包",
      lines: [
        { tree: "├── README.md", comment: "# 一键安装、复现实验命令 & BibTeX" },
        { tree: "├── LICENSE", comment: "# MIT / Apache-2.0 许可证合规" },
        { tree: "├── pyproject.toml", comment: "# 精确锁版本依赖与入口脚本" },
        { tree: "└── scripts/reproduce_tab1.sh", comment: "# 清理硬编码路径与密钥" },
      ],
    },
    en: {
      kind: "tree",
      title: "camera_ready_release/",
      badge: "Camera-Ready Repo",
      lines: [
        { tree: "├── README.md", comment: "# Quickstart, repro CLI & BibTeX" },
        { tree: "├── LICENSE", comment: "# Explicit MIT / Apache-2.0" },
        { tree: "├── pyproject.toml", comment: "# Pinned deps & entrypoints" },
        { tree: "└── scripts/reproduce_tab1.sh", comment: "# Scrubbed paths & secrets" },
      ],
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 10. STRUCTURAL MODELING, ECONOMIC THEORY & FRONTIER WORKFLOWS (9)
  // ═══════════════════════════════════════════════════════════════════════════

  "James-Traina/compound-science/structural-modeling": {
    zh: {
      kind: "booktabs",
      badge: "结构参数估计 (BLP/MPEC)",
      caption: "Structural Demand & Dynamic Discrete Choice",
      note: "Inner tol = 1e-12 · 2-Step GMM",
      headers: ["Parameter", "MPEC Est.", "SE", "Condition"],
      rows: [
        {
          label: "α (Price)",
          cells: [
            { text: "-1.842***", tone: "bold" },
            { text: "(0.194)" },
            { text: "Monotonic ✓", tone: "pass" },
          ],
        },
        {
          label: "σ_p (RC)",
          cells: [
            { text: "0.718**", tone: "bold" },
            { text: "(0.226)" },
            { text: "MPEC Conv.", tone: "pass" },
          ],
        },
      ],
      footerRows: [
        { label: "Hansen J / Cond.", values: ["p = 0.41", "BLP-IV", "M = 1,240"] },
      ],
    },
    en: {
      kind: "booktabs",
      badge: "BLP / MPEC Output",
      caption: "Structural Demand & Dynamic Discrete Choice",
      note: "Inner tol = 1e-12 · 2-Step GMM",
      headers: ["Parameter", "MPEC Est.", "SE", "Condition"],
      rows: [
        {
          label: "α (Price)",
          cells: [
            { text: "-1.842***", tone: "bold" },
            { text: "(0.194)" },
            { text: "Monotonic ✓", tone: "pass" },
          ],
        },
        {
          label: "σ_p (RC)",
          cells: [
            { text: "0.718**", tone: "bold" },
            { text: "(0.226)" },
            { text: "MPEC Conv.", tone: "pass" },
          ],
        },
      ],
      footerRows: [
        { label: "Hansen J / Cond.", values: ["p = 0.41", "BLP-IV", "M = 1,240"] },
      ],
    },
  },

  "James-Traina/compound-science/game-theory": {
    zh: {
      kind: "table",
      title: "io_equilibrium_matrix.md",
      badge: "产业组织博弈识别",
      headers: ["市场结构", "均衡概念", "识别策略", "状态"],
      rows: [
        [{ text: "2×2 进入博弈" }, { text: "纯策略 Nash" }, { text: "Ciliberto-Tamer 边界" }, { text: "SET-ID ✓", tone: "pass" }],
        [{ text: "寡头定价" }, { text: "Bertrand-Nash" }, { text: "成本冲击导电检验" }, { text: "POINT-ID ✓", tone: "pass" }],
        [{ text: "动态博弈" }, { text: "MPE" }, { text: "两阶段 CCP 降维" }, { text: "UNIQUE", tone: "accent" }],
      ],
    },
    en: {
      kind: "table",
      title: "io_equilibrium_matrix.md",
      badge: "Empirical IO Game ID",
      headers: ["Setting", "Equilibrium", "Identification", "Status"],
      rows: [
        [{ text: "Entry Game" }, { text: "Pure Nash" }, { text: "Ciliberto-Tamer Bounds" }, { text: "SET-ID ✓", tone: "pass" }],
        [{ text: "Oligopoly" }, { text: "Bertrand-Nash" }, { text: "Cost Shifter Conduct" }, { text: "POINT-ID ✓", tone: "pass" }],
        [{ text: "Dynamic IO" }, { text: "MPE" }, { text: "2-Step CCP Policy" }, { text: "UNIQUE", tone: "accent" }],
      ],
    },
  },

  "James-Traina/compound-science/identification-proofs": {
    zh: {
      kind: "document",
      variant: "proof",
      badge: "形式化识别命题",
      headerLeft: "Proposition 1 (Point Identification of θ₀)",
      lines: [
        { prefix: "Hyp.", text: "E[g(Z, θ)] = 0, full column rank Jacobian ∇_θ E[g]", tone: "bold" },
        { prefix: "Lemma", text: "Z_supply exclusion isolates ∂s/∂p from ξ_{jt} shocks" },
        { prefix: "QED", text: "P_{θ₁} = P_{θ₂} ⇒ θ₁ = θ₂ (Global Injectivity ✓)", tone: "pass" },
      ],
    },
    en: {
      kind: "document",
      variant: "proof",
      badge: "Identification Proof",
      headerLeft: "Proposition 1 (Point Identification of θ₀)",
      lines: [
        { prefix: "Hyp.", text: "E[g(Z, θ)] = 0, full column rank Jacobian ∇_θ E[g]", tone: "bold" },
        { prefix: "Lemma", text: "Cost shifter exclusion separates ∂s/∂p from ξ_{jt}" },
        { prefix: "QED", text: "P_{θ₁} = P_{θ₂} ⇒ θ₁ = θ₂ (Global Injectivity ✓)", tone: "pass" },
      ],
    },
  },

  "James-Traina/compound-science/bayesian-estimation": {
    zh: {
      kind: "booktabs",
      badge: "HMC / NUTS 后验摘要",
      caption: "Hierarchical MCMC Diagnostics (Stan / PyMC)",
      note: "4 chains · 0 divergences",
      headers: ["Param", "Post Mean", "95% HDI", "R-hat / ESS"],
      rows: [
        {
          label: "β (Habit)",
          cells: [
            { text: "0.684", tone: "bold" },
            { text: "[0.61, 0.75]" },
            { text: "1.00 / 3,420", tone: "pass" },
          ],
        },
        {
          label: "κ (Phillips)",
          cells: [
            { text: "0.092", tone: "bold" },
            { text: "[0.05, 0.14]" },
            { text: "1.00 / 2,890", tone: "pass" },
          ],
        },
      ],
    },
    en: {
      kind: "booktabs",
      badge: "HMC / NUTS Posterior",
      caption: "Hierarchical MCMC Diagnostics (Stan / PyMC)",
      note: "4 chains · 0 divergences",
      headers: ["Param", "Post Mean", "95% HDI", "R-hat / ESS"],
      rows: [
        {
          label: "β (Habit)",
          cells: [
            { text: "0.684", tone: "bold" },
            { text: "[0.61, 0.75]" },
            { text: "1.00 / 3,420", tone: "pass" },
          ],
        },
        {
          label: "κ (Phillips)",
          cells: [
            { text: "0.092", tone: "bold" },
            { text: "[0.05, 0.14]" },
            { text: "1.00 / 2,890", tone: "pass" },
          ],
        },
      ],
    },
  },

  "EconSolider/dynare-copilot/dynare-copilot": {
    zh: {
      kind: "code",
      badge: "Dynare .mod 均衡校验",
      lang: "DYNARE",
      fileLabel: "nk_baseline.mod",
      lines: [
        "predetermined_variables k;",
        "[name='Euler'] c^(-sigma) = beta*c(+1)^(-sigma)*(rk(+1)+1-delta);",
        "[name='NKPC']  pi = beta*pi(+1) + kappa*mc;",
        "stoch_simul(order=1, irf=24);",
      ],
      outputLine: "✓ Blanchard-Kahn conditions verified: rank=full · steady state=0",
    },
    en: {
      kind: "code",
      badge: "Dynare .mod Check",
      lang: "DYNARE",
      fileLabel: "nk_baseline.mod",
      lines: [
        "predetermined_variables k;",
        "[name='Euler'] c^(-sigma) = beta*c(+1)^(-sigma)*(rk(+1)+1-delta);",
        "[name='NKPC']  pi = beta*pi(+1) + kappa*mc;",
        "stoch_simul(order=1, irf=24);",
      ],
      outputLine: "✓ Blanchard-Kahn conditions verified: rank=full · steady state=0",
    },
  },

  "econagora/econ-frontier-workflows/theory-model-sketching": {
    zh: {
      kind: "diagram",
      variant: "pipeline",
      badge: "理论不动点迭代",
      title: "Ortoleva–Sandomirskiy Fixed-Point Theory Loop",
      nodes: [
        { tag: "01", title: "基准悖论", detail: "无摩擦零楔子起点", status: "done" },
        { tag: "02", title: "2×2 原型", detail: "解析闭式解先验", status: "done" },
        { tag: "03", title: "比较静态", detail: "包络定理 + MLRP", status: "active" },
        { tag: "04", title: "公理极小化", detail: "剪除冗余假设", status: "accent" },
      ],
    },
    en: {
      kind: "diagram",
      variant: "pipeline",
      badge: "Theory Fixed-Point",
      title: "Ortoleva–Sandomirskiy Fixed-Point Theory Loop",
      nodes: [
        { tag: "01", title: "Benchmark", detail: "Coase / MM wedge", status: "done" },
        { tag: "02", title: "2×2 Toy", detail: "Closed-form check", status: "done" },
        { tag: "03", title: "Statics", detail: "Envelope + MLRP", status: "active" },
        { tag: "04", title: "Min Axioms", detail: "Prune assumptions", status: "accent" },
      ],
    },
  },

  "econagora/econ-frontier-workflows/prover-verifier-judge": {
    zh: {
      kind: "document",
      variant: "proof",
      badge: "三角色证明对抗核验",
      headerLeft: "Prover → Isolated Verifier → Judge Ledger",
      lines: [
        { prefix: "Prover", text: "Step 3 uses u'(x*)=c'(x*) via FOC interior claim" },
        { prefix: "Attack", text: "Counterexample: x*=0 corner when c'(0) > u'(0)", tone: "fail" },
        { prefix: "Patch", text: "Judge: add Inada lim_{x→0+} u'(x)=∞ → Prop. Holds ✓", tone: "pass" },
      ],
    },
    en: {
      kind: "document",
      variant: "proof",
      badge: "Prover-Verifier-Judge",
      headerLeft: "Prover → Isolated Verifier → Judge Ledger",
      lines: [
        { prefix: "Prover", text: "Step 3 invokes interior FOC u'(x*) = c'(x*)" },
        { prefix: "Attack", text: "Counterexample: corner x*=0 if c'(0) > u'(0)", tone: "fail" },
        { prefix: "Patch", text: "Judge: add Inada lim_{x→0+} u'(x)=∞ → Holds ✓", tone: "pass" },
      ],
    },
  },

  "econagora/econ-frontier-workflows/duckdb-microdata-panel": {
    zh: {
      kind: "code",
      badge: "DuckDB + Parquet 管线",
      lang: "SQL",
      fileLabel: "02_build_panel.sql",
      lines: [
        "SELECT firm_id, year, naics_h, SUM(emp) AS emp_tot,",
        "  AVG(wage) OVER (PARTITION BY firm_id ORDER BY year) AS w_ma",
        "FROM read_parquet('data/parquet/year=*/part_*.parquet')",
        "QUALIFY COUNT(*) OVER (PARTITION BY firm_id) >= 3;",
      ],
      outputLine: "✓ Schema-only audit · 291.4M rows → 1.82M panel obs in 4.6s",
    },
    en: {
      kind: "code",
      badge: "DuckDB Out-of-Core",
      lang: "SQL",
      fileLabel: "02_build_panel.sql",
      lines: [
        "SELECT firm_id, year, naics_h, SUM(emp) AS emp_tot,",
        "  AVG(wage) OVER (PARTITION BY firm_id ORDER BY year) AS w_ma",
        "FROM read_parquet('data/parquet/year=*/part_*.parquet')",
        "QUALIFY COUNT(*) OVER (PARTITION BY firm_id) >= 3;",
      ],
      outputLine: "✓ Schema-only audit · 291.4M rows → 1.82M panel obs in 4.6s",
    },
  },

  "econagora/econ-frontier-workflows/cross-artifact-referee-audit": {
    zh: {
      kind: "table",
      title: "repo_coherence_audit.md",
      badge: "全库跨文件审校",
      headers: ["核验维度", "正文 .tex 定位", "代码 / 附录对齐", "结论"],
      rows: [
        [{ text: "符号表 Ledger" }, { text: "θ_i (买方偏好)" }, { text: "App.§B 重载为成本", tone: "warn" }, { text: "RENAME", tone: "warn" }],
        [{ text: "公式↔代码" }, { text: "Eq.(4) 双向聚簇" }, { text: "feols(~firm^year)" }, { text: "MATCH ✓", tone: "pass" }],
        [{ text: "BibTeX 时效" }, { text: "NBER WP #29104" }, { text: "2024 AER 已刊出" }, { text: "UPDATE", tone: "accent" }],
      ],
    },
    en: {
      kind: "table",
      title: "repo_coherence_audit.md",
      badge: "Cross-Artifact Audit",
      headers: ["Dimension", "Main .tex", "Code / Appendix", "Status"],
      rows: [
        [{ text: "Notation" }, { text: "θ_i (taste)" }, { text: "Reused in App.§B", tone: "warn" }, { text: "RENAME", tone: "warn" }],
        [{ text: "Eq ↔ Code" }, { text: "Eq.(4) 2-way SE" }, { text: "feols(~firm^year)" }, { text: "MATCH ✓", tone: "pass" }],
        [{ text: "BibTeX" }, { text: "NBER WP #29104" }, { text: "Pub. AER 2024" }, { text: "UPDATE", tone: "accent" }],
      ],
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 11. AUTHOR-PUBLISHED ECONOMICS SUITES (MELE THEORY, MIXTAPE, BACKMAN, WB)
  // ═══════════════════════════════════════════════════════════════════════════

  "meleantonio/awesome-econ-ai-stuff/latex-econ-model": {
    zh: {
      kind: "code",
      badge: "LaTeX 数理模型规范",
      lang: "LATEX",
      fileLabel: "section2_model.tex",
      lines: [
        "\\begin{proposition}[Equilibrium Cutoff]\\label{prop:cutoff}",
        "  \\max_{c_t, k_{t+1}} \\mathbb{E}_0 \\sum_{t=0}^\\infty \\beta^t u(c_t)",
        "  \\text{ s.t. } c_t + k_{t+1} = A_t f(k_t) + (1-\\delta)k_t.",
        "\\end{proposition}",
      ],
      outputLine: "✓ Notation table + Proposition-Proof cross-refs verified",
    },
    en: {
      kind: "code",
      badge: "LaTeX Theory Block",
      lang: "LATEX",
      fileLabel: "section2_model.tex",
      lines: [
        "\\begin{proposition}[Equilibrium Cutoff]\\label{prop:cutoff}",
        "  \\max_{c_t, k_{t+1}} \\mathbb{E}_0 \\sum_{t=0}^\\infty \\beta^t u(c_t)",
        "  \\text{ s.t. } c_t + k_{t+1} = A_t f(k_t) + (1-\\delta)k_t.",
        "\\end{proposition}",
      ],
      outputLine: "✓ Notation table + Proposition-Proof cross-refs verified",
    },
  },

  "meleantonio/awesome-econ-ai-stuff/general-equilibrium-model-builder": {
    zh: {
      kind: "document",
      variant: "proof",
      badge: "瓦尔拉斯一般均衡",
      headerLeft: "Competitive Equilibrium & Walras' Law",
      lines: [
        { prefix: "FOC", text: "MRS_{x,y}^h = p_x / p_y = F_K / F_L (效率配置)" },
        { prefix: "Clear", text: "Excess Demand z_l(p*) = 0, ∀l; ∑ p_l z_l(p) ≡ 0 ✓", tone: "pass" },
        { prefix: "Welfare", text: "Tariff Counterfactual: EV = +1.42% consumption eq.", tone: "accent" },
      ],
    },
    en: {
      kind: "document",
      variant: "proof",
      badge: "Walrasian GE Proof",
      headerLeft: "Competitive Equilibrium & Walras' Law",
      lines: [
        { prefix: "FOC", text: "MRS_{x,y}^h = p_x / p_y = MRT_{x,y} (Edgeworth opt.)" },
        { prefix: "Clear", text: "Excess demand z_l(p*) = 0, ∀l; ∑ p_l z_l(p) ≡ 0 ✓", tone: "pass" },
        { prefix: "Welfare", text: "Policy counterfactual: EV = +1.42% consumption eq.", tone: "accent" },
      ],
    },
  },

  "scunning1975/MixtapeTools/referee2": {
    zh: {
      kind: "table",
      title: "referee2_cross_check.md",
      badge: "跨语言计量独立复现",
      headers: ["检验项", "Stata 原稿", "R 独立复现", "审计判定"],
      rows: [
        [{ text: "ATT (DiD)" }, { text: "0.0814" }, { text: "0.0814" }, { text: "EXACT ✓", tone: "pass" }],
        [{ text: "Cluster SE" }, { text: "0.0231 (州)" }, { text: "0.0238 (州)" }, { text: "MATCH ✓", tone: "pass" }],
        [{ text: "Pre-trend F" }, { text: "p = 0.042", tone: "warn" }, { text: "遗漏 Sun-Ab" }, { text: "FLAGGED", tone: "warn" }],
      ],
    },
    en: {
      kind: "table",
      title: "referee2_cross_check.md",
      badge: "Referee 2 Audit",
      headers: ["Check", "Stata Orig", "R Indep. Repro", "Verdict"],
      rows: [
        [{ text: "ATT (DiD)" }, { text: "0.0814" }, { text: "0.0814" }, { text: "EXACT ✓", tone: "pass" }],
        [{ text: "Cluster SE" }, { text: "0.0231 (state)" }, { text: "0.0238 (state)" }, { text: "MATCH ✓", tone: "pass" }],
        [{ text: "Pre-trend" }, { text: "p = 0.042", tone: "warn" }, { text: "Add Sun-Ab ES" }, { text: "FLAGGED", tone: "warn" }],
      ],
    },
  },

  "scunning1975/MixtapeTools/blindspot": {
    zh: {
      kind: "document",
      variant: "rebuttal",
      badge: "识别隐患与机会双审",
      headerLeft: "Peripheral Audit: Vices & Virtues",
      lines: [
        { prefix: "Vice", text: "样本选择窗截断未处理组尾部 4% 高成长样本", tone: "warn" },
        { prefix: "Vice", text: "坏控制风险：将政策后行业产值放入控制集", tone: "fail" },
        { prefix: "Virtue", text: "可补充年龄异质性与 1km 边界外溢效应表", tone: "pass" },
      ],
    },
    en: {
      kind: "document",
      variant: "rebuttal",
      badge: "Vices & Virtues Audit",
      headerLeft: "Peripheral Audit: Vices & Virtues",
      lines: [
        { prefix: "Vice", text: "Sample window truncates 4% upper tail of controls", tone: "warn" },
        { prefix: "Vice", text: "Bad control risk: post-treatment industry output", tone: "fail" },
        { prefix: "Virtue", text: "Testable cohort heterogeneity & 1km spillover split", tone: "pass" },
      ],
    },
  },

  "scunning1975/MixtapeTools/bibcheck": {
    zh: {
      kind: "table",
      title: "bibcheck_doi_audit.log",
      badge: "BibTeX 逐条核验",
      headers: ["Cite Key", "DOI / CrossRef", "作者—期刊匹配", "状态"],
      rows: [
        [{ text: "Callaway2021" }, { text: "10.1016/j.jeconom" }, { text: "作者·卷期全匹配" }, { text: "PASS ✓", tone: "pass" }],
        [{ text: "Smith2023_wp" }, { text: "无匹配 DOI" }, { text: "标题与年份跨文拼接", tone: "fail" }, { text: "CHIMERA", tone: "fail" }],
        [{ text: "Rambachan2023" }, { text: "REStud 90(5)" }, { text: "建议移除 arXiv 标记" }, { text: "UPDATE", tone: "warn" }],
      ],
    },
    en: {
      kind: "table",
      title: "bibcheck_doi_audit.log",
      badge: "BibTeX DOI Audit",
      headers: ["Cite Key", "DOI / CrossRef", "Field Match", "State"],
      rows: [
        [{ text: "Callaway2021" }, { text: "10.1016/j.jeconom" }, { text: "Exact metadata" }, { text: "PASS ✓", tone: "pass" }],
        [{ text: "Smith2023_wp" }, { text: "DOI missing" }, { text: "Title/year mismatch", tone: "fail" }, { text: "CHIMERA", tone: "fail" }],
        [{ text: "Rambachan2023" }, { text: "REStud 90(5)" }, { text: "Promote WP to pub" }, { text: "UPDATE", tone: "warn" }],
      ],
    },
  },

  "scunning1975/MixtapeTools/beautiful_deck": {
    zh: {
      kind: "slide",
      badge: "修辞学 Beamer 讲稿",
      deckTheme: "Mixtape · Ethos/Logos",
      slideTitle: "机制检验：信贷约束与企业进入",
      bullets: [
        "Hook：银行分行合并冲击后 2 年内新设企业下降 14%",
        "Identification：相邻跨州县界准实验 (Callaway–Sant'Anna)",
        "Takeaway：小微抵押品估值渠道贡献总效应的 68%",
      ],
      miniMetric: { label: "ATT (Entry)", value: "-14.2%", sub: "0 overfull hbox ✓" },
      frameNo: "Frame 08 / 22",
    },
    en: {
      kind: "slide",
      badge: "Beamer Deck Studio",
      deckTheme: "Mixtape · Ethos/Logos",
      slideTitle: "Credit Frictions & Firm Entry Response",
      bullets: [
        "Hook: County bank mergers reduce startups by 14% over 2y",
        "ID: Border-county staggered DiD (Callaway–Sant'Anna)",
        "Takeaway: Collateral valuation explains 68% of drop",
      ],
      miniMetric: { label: "ATT (Entry)", value: "-14.2%", sub: "0 overfull hbox ✓" },
      frameNo: "Frame 08 / 22",
    },
  },

  "claesbackman/AI-research-feedback/review-paper": {
    zh: {
      kind: "diagram",
      variant: "pipeline",
      badge: "7智能体目标刊预审",
      title: "Bäckman 7-Agent Refereed Screening",
      nodes: [
        { tag: "01", title: "识别/理论", detail: "内生性与推论审校", status: "done" },
        { tag: "02", title: "数据/代码", detail: "计量实现边界核查", status: "done" },
        { tag: "03", title: "期刊匹配", detail: "对标 AER/QJE 口径", status: "active" },
        { tag: "04", title: "去伪验证", detail: "过滤幻觉误报意见", status: "accent" },
      ],
    },
    en: {
      kind: "diagram",
      variant: "pipeline",
      badge: "7-Agent Journal Review",
      title: "Bäckman 7-Agent Refereed Screening",
      nodes: [
        { tag: "01", title: "ID & Theory", detail: "Exclusion & proofs", status: "done" },
        { tag: "02", title: "Data & Code", detail: "Spec edge checks", status: "done" },
        { tag: "03", title: "Venue Fit", detail: "Journal standard check", status: "active" },
        { tag: "04", title: "Filter Pass", detail: "Drop false alarms", status: "accent" },
      ],
    },
  },

  "claesbackman/AI-research-feedback/review-pap": {
    zh: {
      kind: "table",
      title: "pap_6agent_audit.md",
      badge: "预分析计划 6 维体检",
      headers: ["评审维度", "关键核查项", "当前判定", "建议动作"],
      rows: [
        [{ text: "主要结果 Y" }, { text: "3 个指标已锁定权重" }, { text: "PASS ✓", tone: "pass" }, { text: "保留主回归" }],
        [{ text: "功效/MDE" }, { text: "异质性亚组 MDE=0.31σ", tone: "warn" }, { text: "UNDERPOWER", tone: "warn" }, { text: "移入探索性分析" }],
        [{ text: "流失与 MHT" }, { text: "Lee bounds + WCB-t" }, { text: "PASS ✓", tone: "pass" }, { text: "可提交 AEA" }],
      ],
    },
    en: {
      kind: "table",
      title: "pap_6agent_audit.md",
      badge: "PAP 6-Agent Check",
      headers: ["Dimension", "Audit Probe", "Finding", "Action"],
      rows: [
        [{ text: "Primary Y" }, { text: "3-outcome index fixed" }, { text: "PASS ✓", tone: "pass" }, { text: "Keep primary" }],
        [{ text: "Power/MDE" }, { text: "Subgroup MDE = 0.31σ", tone: "warn" }, { text: "UNDERPOWER", tone: "warn" }, { text: "Mark exploratory" }],
        [{ text: "Attrition" }, { text: "Lee bounds + WCB-t" }, { text: "PASS ✓", tone: "pass" }, { text: "Ready for AEA" }],
      ],
    },
  },

  "claesbackman/AI-research-feedback/review-grant": {
    zh: {
      kind: "document",
      variant: "scorecard",
      badge: "6专家基金模拟评审",
      headerLeft: "Grant Panel Scorecard (NSF / ERC)",
      headerRight: "Score: 8.6/10",
      lines: [
        { prefix: "Merit", text: "学术前沿性高：解决行政数据与结构反事实断层", tone: "pass" },
        { prefix: "Risk", text: "合作方数据授权延迟风险 → 建议补充替代公开数据集", tone: "warn" },
        { prefix: "Budget", text: "RA 工时与算力预算与阶段里程碑完全匹配 ✓", tone: "pass" },
      ],
    },
    en: {
      kind: "document",
      variant: "scorecard",
      badge: "Grant Panel Review",
      headerLeft: "Grant Panel Scorecard (NSF / ERC)",
      headerRight: "Score: 8.6/10",
      lines: [
        { prefix: "Merit", text: "High frontier contribution linking admin data & structural GE", tone: "pass" },
        { prefix: "Risk", text: "MOU data delay → add public fallback identification sample", tone: "warn" },
        { prefix: "Budget", text: "RA hours & compute match staged work packages ✓", tone: "pass" },
      ],
    },
  },

  "claesbackman/AI-research-feedback/review-paper-code": {
    zh: {
      kind: "table",
      title: "paper_to_code_trace.md",
      badge: "实证声称↔脚本审计",
      headers: ["论文核心声称", "对应脚本位置", "样本/SE 核对", "判定"],
      rows: [
        [{ text: "Table 2 主效应 +6.4pp" }, { text: "03_did.do:L48" }, { text: "权重与 FE 完全一致" }, { text: "VERIFIED ✓", tone: "pass" }],
        [{ text: "§4.1 排除了 2018 并购样本" }, { text: "02_clean.R:L91" }, { text: "仅排除至 2017 年底", tone: "fail" }, { text: "MISMATCH", tone: "fail" }],
      ],
    },
    en: {
      kind: "table",
      title: "paper_to_code_trace.md",
      badge: "Paper-to-Code Audit",
      headers: ["Paper Claim", "Script Line", "Spec & Sample Check", "Status"],
      rows: [
        [{ text: "Tab.2 Main +6.4pp" }, { text: "03_did.do:L48" }, { text: "Weights & FE exact" }, { text: "VERIFIED ✓", tone: "pass" }],
        [{ text: "§4.1 Drops 2018 M&A" }, { text: "02_clean.R:L91" }, { text: "Filter stops at 2017", tone: "fail" }, { text: "MISMATCH", tone: "fail" }],
      ],
    },
  },

  "chrisblattman/claudeblattman/research-council": {
    zh: {
      kind: "diagram",
      variant: "bridge",
      badge: "三模型独立调研会诊",
      title: "Blattman Multi-Model Research Council",
      nodes: [
        { tag: "01", title: "Claude", detail: "机制拆解与文献脉络", status: "done" },
        { tag: "02", title: "Codex", detail: "代码与识别检验路径", status: "done" },
        { tag: "03", title: "Gemini", detail: "反方质疑与域外证据", status: "active" },
        { tag: "04", title: "综合裁决", detail: "标注共识与关键分歧", status: "accent" },
      ],
    },
    en: {
      kind: "diagram",
      variant: "bridge",
      badge: "Multi-Model Council",
      title: "Blattman Multi-Model Research Council",
      nodes: [
        { tag: "01", title: "Claude", detail: "Mechanism & literature", status: "done" },
        { tag: "02", title: "Codex", detail: "Data & spec check", status: "done" },
        { tag: "03", title: "Gemini", detail: "Counter-evidence probe", status: "active" },
        { tag: "04", title: "Synthesis", detail: "Consensus vs dissent", status: "accent" },
      ],
    },
  },

  "chrisblattman/claudeblattman/proposal-write": {
    zh: {
      kind: "document",
      variant: "memo",
      badge: "课题申报 / LOI 草拟",
      headerLeft: "GrantProposal_ExecutiveSummary.md",
      lines: [
        { prefix: "Hook", text: "政策痛点 + 现有干预因果证据的清晰缺口", tone: "bold" },
        { prefix: "Design", text: "两阶段随机鼓励设计（N=4,200 农户，含溢出集群）" },
        { prefix: "Policy", text: "已获部委试点批复，产出可复现成本收益评估表", tone: "pass" },
      ],
      footer: "Aligned with Funder Rubric · Saved → proposal_draft_v2.md",
    },
    en: {
      kind: "document",
      variant: "memo",
      badge: "Proposal / LOI Draft",
      headerLeft: "GrantProposal_ExecutiveSummary.md",
      lines: [
        { prefix: "Hook", text: "Policy bottleneck + sharp causal knowledge gap", tone: "bold" },
        { prefix: "Design", text: "2-stage clustered RCT (N=4,200 farms + spillover arms)" },
        { prefix: "Policy", text: "Partner MOU secured; cost-effectiveness deliverable", tone: "pass" },
      ],
      footer: "Aligned with Funder Rubric · Saved → proposal_draft_v2.md",
    },
  },

  "worldbank/wb-reproducible-research-repository/wb-reproducibility-package": {
    zh: {
      kind: "tree",
      title: "wb_reproducibility_pkg/",
      badge: "世行 14 项复现与 PII 审计",
      lines: [
        { tree: "├── main.do", comment: "# 零硬编码相对路径 · 一键跑通全表图" },
        { tree: "├── code/01_pii_audit.log", comment: "# PII Lock: 0 姓名/电话/经纬度泄漏 ✓" },
        { tree: "├── data/public/", comment: "# 标注来源 URL·引用年份·开源许可" },
        { tree: "└── REPRODUCIBILITY.md", comment: "# 14/14 世行复现红线核查通过 ✓" },
      ],
    },
    en: {
      kind: "tree",
      title: "wb_reproducibility_pkg/",
      badge: "World Bank PII & Repro",
      lines: [
        { tree: "├── main.do", comment: "# Root-relative run-all · 1-click green" },
        { tree: "├── code/01_pii_audit.log", comment: "# PII Lock: 0 identifiers / GPS leaked ✓" },
        { tree: "├── data/public/", comment: "# Access URL, year & redistribution tier" },
        { tree: "└── REPRODUCIBILITY.md", comment: "# 14/14 failure flags cleared ✓" },
      ],
    },
  },

  "hanlulong/econ-paper-review-skill/econ-review": {
    zh: {
      kind: "document",
      variant: "rebuttal",
      badge: "顶刊审稿报告 + 返修单",
      headerLeft: "Referee Report & Verified Revision Plan",
      lines: [
        { prefix: "Major 1", text: "§3 识别：控制组存在事前趋势微弱上行 (已定位 Fig.2b)", tone: "warn" },
        { prefix: "Major 2", text: "安慰剂检验：需按处理期年份随机重抽重算经验 p 值", tone: "bold" },
        { prefix: "Action", text: "已生成可直接派发 Agent 修改的 6 步返修清单 ✓", tone: "pass" },
      ],
    },
    en: {
      kind: "document",
      variant: "rebuttal",
      badge: "Verified Econ Review",
      headerLeft: "Referee Report & Verified Revision Plan",
      lines: [
        { prefix: "Major 1", text: "§3 ID: Mild pre-trend drift flagged at Fig. 2b", tone: "warn" },
        { prefix: "Major 2", text: "Placebo: permute treatment timing for exact Fisher p", tone: "bold" },
        { prefix: "Action", text: "Generated 6-step agent-ready revision backlog ✓", tone: "pass" },
      ],
    },
  },

  "hanlulong/econ-slides-skill/econ-slides": {
    zh: {
      kind: "slide",
      badge: "Seminar / Job Talk Beamer",
      deckTheme: "Metropolis · 45min Talk",
      slideTitle: "研究设计与核心识别直觉",
      bullets: [
        "1–2 min [开场]：提出制度背景谜题与核心待解参数",
        "12–18 min [数据与识别]：自然实验外生冲击 + 平行趋势图",
        "28–38 min [主结果与机制]：核心三线表 + 政策含义总结",
      ],
      miniMetric: { label: "Pace Target", value: "45 min", sub: "22 frames + script" },
      frameNo: "Job Market Deck",
    },
    en: {
      kind: "slide",
      badge: "Seminar / Job Talk Deck",
      deckTheme: "Metropolis · 45min Talk",
      slideTitle: "Research Design & Identification Intuition",
      bullets: [
        "1–2m [Hook]: Institutional puzzle & target parameter",
        "12–18m [ID]: Quasi-experimental shock + event-study plot",
        "28–38m [Results]: Main Booktabs + mechanism decomposition",
      ],
      miniMetric: { label: "Pace Target", value: "45 min", sub: "22 frames + script" },
      frameNo: "Job Market Deck",
    },
  },
};
