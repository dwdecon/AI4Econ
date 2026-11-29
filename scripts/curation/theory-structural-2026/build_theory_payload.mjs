#!/usr/bin/env node
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "../../..");

function stripFrontmatter(txt) {
  const normalized = txt.replace(/\r\n?/g, "\n");
  const match = normalized.match(/^---\s*\n([\s\S]*?)\n---\s*\n?/);
  if (!match) return { frontmatter: "", body: normalized.trim() };
  return {
    frontmatter: match[1],
    body: normalized.slice(match[0].length).trim(),
  };
}

function extractDescriptionFromFrontmatter(fm) {
  if (!fm) return "";
  const lines = fm.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^description\s*:/.test(line)) {
      const rest = line.replace(/^description\s*:\s*/, "").trim();
      if (rest && rest !== ">" && rest !== ">-" && rest !== "|") {
        return rest.replace(/^["']|["']$/g, "").trim();
      }
      const collected = [];
      for (let j = i + 1; j < lines.length; j++) {
        if (/^[a-zA-Z0-9_-]+\s*:/.test(lines[j])) break;
        if (lines[j].trim()) collected.push(lines[j].trim());
      }
      return collected.join(" ").trim();
    }
  }
  return "";
}

async function fetchGithubSkill(rawUrl) {
  const res = await fetch(rawUrl, {
    headers: { "User-Agent": "EconAgora-Curation/1.0" },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} fetching ${rawUrl}`);
  }
  const text = await res.text();
  const { frontmatter, body } = stripFrontmatter(text);
  const desc = extractDescriptionFromFrontmatter(frontmatter);
  return { body, desc };
}

const FRONTIER_SKILLS = [
  {
    _id: "econagora/econ-frontier-workflows/theory-model-sketching",
    title: "Minimal Economic Model Sketching",
    title_zh: "经济理论极简建模与均衡不动点",
    description:
      "Treat economic theory construction as a fixed-point search: co-evolve minimal assumptions, mechanisms, and closed-form equilibria before generalizing.",
    description_zh:
      "将经济理论建模视为假设—机制—证明的联合不动点搜索：先用极简 2×2 原型验证均衡与比较静态，再经由包络定理与单调条件稳健推广。",
    category: "理论",
    subcategory: "理论建模",
    tags: ["经济理论", "机制设计", "极简模型", "比较静态", "包络定理"],
    workflow_stage: "planning",
    platform: "claude-code,codex,cursor",
    source_repo: "econagora/econ-frontier-workflows",
    source_slug: "theory-model-sketching",
    repo_folder: null,
    source_url:
      "https://bcf.princeton.edu/events/pietro-ortoleva-and-fedor-sandomirskiy-on-ai-for-economic-theorists-mathematicians-a-mini-series/",
    install_command: null,
    author_id: "ortoleva-sandomirskiy-workflow",
    author_name:
      "Inspired by P. Ortoleva & F. Sandomirskiy (Markus' Academy Ep. 166)",
    status: "PUBLISHED",
    view_count: 0,
    like_count: 0,
    created_at: "2026-11-28T00:00:00.000Z",
    skill_md: `# Minimal Economic Model Sketching (Fixed-Point Theory Construction)

> **Scholarly Attribution**: Workflow distilled from Pietro Ortoleva and Fedor Sandomirskiy, *"AI for Economic Theorists & Mathematicians, a Mini-Series"* (Princeton Bendheim Center for Finance / Markus' Academy, Episode 166).

Unlike textbook theorem proving where all assumptions are frozen in advance, **economic theory research is a joint fixed-point problem** over three coupled objects:

1. **Primitives & Assumptions** (preferences, information structure, market clearing, timing)
2. **Economic Mechanism** (why a wedge, distortion, equilibrium selection, or comparative static arises)
3. **Tractable Equilibrium & Propositions** (exact closed-form solution, comparative statics, or mechanism characterization)

Do NOT derive 10 pages of general $N$-agent algebra before verifying the core tension on a minimal solvable prototype. If the mechanism fails in the simplest setting, rewrite the primitives immediately—never patch algebra with hidden approximations.

---

## When to Use This Skill

- Translating a stylized empirical puzzle or policy question into a microeconomic, IO, macro, or information-design model
- Searching for the **minimal set of frictions** needed to overturn a Coase / Modigliani-Miller / First Welfare benchmark
- Tightening a bloated working-paper model by stripping redundant distributional or functional-form assumptions
- Preparing formal Proposition statements, intuition sketches, and SymPy/Python equilibrium checks

---

## 5-Stage Fixed-Point Workflow

### Stage 1: Frictionless Benchmark & Paradox Pinpointing

Before introducing any functional form, document cleanly in \`theory/01_primitives.tex\`:
- **Target Phenomenon**: What empirical regularity or strategic tension are we explaining?
- **Frictionless Benchmark**: Under complete markets / symmetric information / price-taking, what invariance or efficiency result holds (e.g., $\\tau^* = 0$)?
- **Single Minimal Wedge**: Name the *smallest* departure (asymmetric information, limited commitment, search friction, coarse attention, market power) candidate to break that benchmark.

### Stage 2: Minimal 2×2 Toy Model (Solve in Closed Form First)

Force every infinite-dimensional or $N$-type object down to its smallest non-trivial skeleton:
- Two states $\\omega \\in \\{\\omega_L, \\omega_H\\}$ with prior $\\mu_0 \\in (0, 1)$
- Two actions or two agent types $\\theta \\in \\{\\theta_L, \\theta_H\\}$
- Quadratic, CARA-normal, CRRA, or uniform-cost parameterization only if closed form fails under arbitrary strictly increasing smooth utilities

Requirement: solve **explicitly by hand and confirm numerically** in Python/SymPy across boundary grids ($\\mu_0 \\to 0$, $\\mu_0 \\to 1$, cost parameter $c \\to 0$ and $c \\to \\infty$).

### Stage 3: Sign-Check, Participation & Equilibrium Regimes

Verify whether equilibrium switches regimes across parameter space:
\`\`\`python
# scripts/verify_equilibrium.py — Parametric regime & sign audit
import sympy as sp

theta, mu, c, k = sp.symbols("theta mu c k", positive=True)
# Check cutoff condition & Comparative Statics sign before generalizing
eq_effort = sp.solve(sp.Eq(mu * theta - c * k, 0), k)[0]
assert sp.simplify(sp.diff(eq_effort, mu)) != 0
\`\`\`
Inspect every regime boundary:
- Does interior solution require $c < \\bar{c}$? Record the exact parameter region!
- Do participation (IR) or incentive compatibility (IC) constraints go slack at corners?
- Could off-equilibrium beliefs trigger multiplicity under PBE / D1 refinements?

### Stage 4: Structured Generalization Ladder

Once the 2×2 mechanism works cleanly, lift distributional and functional-form crutch assumptions one rung at a time:
1. Replace Uniform $[0, 1]$ with continuous log-concave / MLRP density $f(\\theta \\mid \\omega)$
2. Replace explicit derivatives with **Envelope Theorem** (Milgrom-Segal) and **Topkis Supermodularity** ($\\partial^2 U / \\partial x \\partial \\theta \\ge 0$)
3. Where the First-Order Approach (FOA) is invoked in principal-agent settings, check Convexity of Distribution Function Condition (CDFC) or switch cleanly to direct IC monotonicity

### Stage 5: Redundant Assumption Pruning (Minimality Stress Test)

Maintain an **Assumption Necessity Matrix**:
| Assumption | Role in Proof | What Breaks If Dropped? | Status |
|---|---|---|---|
| A1: Strict MLRP | Monotone posterior likelihood ratio | Single-crossing of $U_a$ fails | Necessary |
| A2: Quadratic cost | Closed-form FOC in §2 | Replace with convex $c'(0)=0$ | Replaceable |
| A3: Interior solution | Inada condition $\\lim_{x\\to 0} u'(x) = \\infty$ | Corner bunching at $x=0$ | Needed Patch |

---

## Anti-Patterns to Reject

- Writing "assume $u$ is smooth, concave, and well-behaved" without explicitly ruling out corner solutions
- Confusing endogenous equilibrium prices/cutoffs $p(\\theta)$ with exogenous parameters when taking comparative statics
- Proving a theorem for a single arbitrary numerical example ($c = 0.5, \\beta = 0.9$) and generalizing in prose without proof`,
  },
  {
    _id: "econagora/econ-frontier-workflows/prover-verifier-judge",
    title: "Adversarial Proof Attack & Repair",
    title_zh: "数理证明三角色对抗核验",
    description:
      "Decouple Prover, Adversarial Verifier, and Judge contexts to expose hidden assumptions, construct boundary counterexamples, and apply minimal mathematical patches.",
    description_zh:
      "基于 Prover—Verifier—Judge 三角色上下文隔离协议，杜绝单窗口自审奉承偏差，主动构造边界反例并给出最弱充分修补方案。",
    category: "理论",
    subcategory: "数理证明",
    workflow_stage: "analysis",
    platform: "claude-code,codex,cursor",
    source_repo: "econagora/econ-frontier-workflows",
    source_slug: "prover-verifier-judge",
    repo_folder: null,
    source_url:
      "https://bcf.princeton.edu/events/pietro-ortoleva-and-fedor-sandomirskiy-on-ai-for-economic-theorists-mathematicians-a-mini-series/",
    install_command: null,
    author_id: "ortoleva-sandomirskiy-workflow",
    author_name:
      "Inspired by P. Ortoleva & F. Sandomirskiy (Markus' Academy Ep. 166)",
    status: "PUBLISHED",
    view_count: 0,
    like_count: 0,
    created_at: "2026-11-28T00:00:00.000Z",
    skill_md: `# Adversarial Proof Attack & Repair (Prover–Verifier–Judge Protocol)

> **Scholarly Attribution**: Grounded in the multi-role proof auditing methodology presented by Pietro Ortoleva and Fedor Sandomirskiy (*AI for Economic Theorists & Mathematicians, a Mini-Series*, Princeton Markus' Academy Episode 166).

LLMs suffer from severe confirmation bias and sycophancy when asked *"check if this proof I just wrote is right"* inside the same conversation context. This skill enforces **structural context separation** among three distinct roles—**Prover**, **Adversarial Verifier**, and **Judge & Repairer**—before any mathematical claim enters a paper or online appendix.

---

## Core Protocol Rules

1. **Context Isolation**: Never let the Verifier see the Prover's internal chain-of-thought justification or desired conclusion framing. Give the Verifier *only* the formal Proposition statement, stated Assumptions, and numbered proof steps.
2. **Ban Evasive Filler**: Reject proof steps containing unverified *"clearly"*, *"without loss of generality"*, *"by symmetry"*, *"standard fixed-point theorem"*, or *"it is straightforward to check"* unless accompanied by the explicit hypotheses (e.g., compactness, convex-valuedness, upper hemicontinuity for Kakutani).
3. **Quantifier Hygiene**: Explicitly expand every $\\forall, \\exists$, expectation support, measurability condition, and tie-breaking rule before judging validity.

---

## Step-by-Step Pipeline

### Phase 1: Quantifier & Domain Normalization

Rewrite the target Proposition into a canonical verification packet:
- **Domain**: Exact topological/measure space of types $\\Theta$, actions $A$, and signals $S$ (finite vs compact metric vs arbitrary measurable)
- **Quantifiers**: Order of universal ($\\forall$) vs existential ($\\exists$) statements—catch illicit quantifier swaps ($\\forall \\theta \\, \\exists \\delta$ vs $\\exists \\delta \\, \\forall \\theta$)
- **Denominator / Boundary Guards**: Flag every division $1/D$, $\\log(\\cdot)$, $u'(0)$, and inverse correspondence $F^{-1}$

### Phase 2: Role 1 — Strict Stepwise Prover

Draft or refactor the proof into numbered atomic implications:
\`\`\`latex
% Step (k): [Target claim]
% Hypotheses used: [H1, H3]
% Justification: [Exact algebra / named theorem + verified conditions]
\`\`\`
Flag every step where an auxiliary assumption is implicitly used (e.g., strict concavity used for uniqueness when only concavity was stated).

### Phase 3: Role 2 — Adversarial Verifier (Counterexample Hunter)

Run an adversarial pass whose **sole objective is to falsify the statement or break a step**. Systematically attack across 6 classic failure modes in economic theory:

1. **Corner & Boundary Regimes**: What happens at $\\theta = 0$, $p = 1$, $x = 0$, or degenerate prior $\\mu_0 \\in \\{0, 1\\}$?
2. **Multiplicity & Ties**: When best responses are multi-valued ($\\text{argmax}$ is not a singleton), does equilibrium selection or measurable selection hold?
3. **Zero-Measure Conditioning**: Are Bayes' rule denominators $P(s) > 0$ guaranteed along all on-path and off-path signals?
4. **Kinks & Discontinuities**: Does Envelope Theorem / differentiation under the integral sign hold when the constraint boundary shifts non-smoothly?
5. **Non-Compactness / Unbounded Payoffs**: Can minimizing/maximizing sequences escape to infinity?
6. **Sign-Flip Numerical Probe**: Write a tiny brute-force counterexample search in Python over discretized $2\\text{-point}$, $3\\text{-point}$, and degenerate distributions:

\`\`\`python
import numpy as np

def search_counterexample(check_fn, n_trials=2000, seed=42):
    rng = np.random.default_rng(seed)
    for t in range(n_trials):
        # Deliberately oversample corners, ties, and skewed priors
        grid = rng.choice([0.0, 1e-6, 0.25, 0.5, 0.999999, 1.0], size=4)
        ok, info = check_fn(grid)
        if not ok:
            return {"status": "COUNTEREXAMPLE_FOUND", "trial": t, "params": grid, "info": info}
    return {"status": "NO_COUNTEREXAMPLE_IN_GRID"}
\`\`\`

### Phase 4: Role 3 — Judge & Minimal Repair Ledger

Adjudicate every Verifier objection and emit a severity-graded audit report:

| Step | Verifier Objection | Severity | Counterexample / Gap | Minimal Assumption Patch |
|---|---|---|---|---|
| Step 2 | $u'(0)$ may remain finite | \`FATAL GAP\` | $c'(x)=\\kappa > u'(0)$ gives $x^*=0$ | Add Inada $\\lim_{x\\to 0^+} u'(x) = \\infty$ or restrict to $\\mathcal{I}_{>0}$ |
| Step 4 | Differentiation under $\\int$ | \`MISSING HYP.\` | Unbounded $u'(\\cdot, \\theta)$ | Require integrable dominating function $g(\\theta)$ |
| Step 5 | Ambiguous off-path belief | \`EXPOSITIONAL\` | Zero-prob deviation $s \\notin \\text{supp}$ | Specify D1 / Intuitive Criterion tie-break |`,
  },
  {
    _id: "econagora/econ-frontier-workflows/duckdb-microdata-panel",
    title: "Out-of-Core DuckDB + Parquet Microdata",
    title_zh: "亿级微观面板 DuckDB 内存外管线",
    description:
      "Process 100M+ row administrative and microdata panels out-of-core on a laptop using DuckDB and ZSTD Parquet with schema-only AI inspection and attrition logs.",
    description_zh:
      "借鉴 Paul Goldsmith-Pinkham 实证工作流：基于 DuckDB + 分区 Parquet 在单机内存中流式处理亿级微观调查与行政面板，全程 Schema 脱敏检查并导出样本损耗瀑布表。",
    category: "数据",
    subcategory: "大数据面板",
    workflow_stage: "data",
    platform: "claude-code,codex,cursor",
    source_repo: "econagora/econ-frontier-workflows",
    source_slug: "duckdb-microdata-panel",
    repo_folder: null,
    source_url: "https://github.com/paulgp/claude-container",
    install_command: null,
    author_id: "paulgp-workflow",
    author_name:
      "Inspired by Paul Goldsmith-Pinkham (Claude Code for Applied Economists)",
    status: "PUBLISHED",
    view_count: 0,
    like_count: 0,
    created_at: "2026-11-28T00:00:00.000Z",
    skill_md: `# Out-of-Core DuckDB + Parquet Microdata Panel Pipeline

> **Scholarly Attribution**: Pattern distilled from Paul Goldsmith-Pinkham's *"Claude Code for Applied Economists"* workflow (Yale SOM / *A Causal Affair* and [\`paulgp/claude-container\`](https://github.com/paulgp/claude-container), [\`paulgp/ipeds-database\`](https://github.com/paulgp/ipeds-database)).

Traditional Stata \`use\` / pandas \`read_csv\` workflows crash or crawl on 50M–500M row administrative, Census, SEC EDGAR, or claims microdata—and naive AI workflows risk leaking unit-level PII records into model prompts. This skill structures data engineering around **DuckDB + ZSTD-partitioned Parquet** out-of-core SQL pipelines so both laptops and reproducible replication packages run cleanly in seconds.

---

## Non-Negotiable Privacy & Schema-Only Context Rule

**NEVER inspect or print raw unit-level records from confidential or PII microdata into an LLM context.**

When exploring unknown files in DuckDB, permit ONLY aggregate structural probes:
- \`DESCRIBE SELECT * FROM read_parquet('data/raw/*.parquet');\`
- \`SUMMARIZE SELECT * FROM ...;\` (returns column min/max/approx_unique/null_pct only—never IDs or names)
- Synthetic 5-row mock generators for unit-testing joins

---

## 4-Stage Out-of-Core Pipeline

### Stage 1: Raw Archive → Partitioned ZSTD Parquet Lakehouse

Convert heterogeneous raw CSVs, fixed-width ASCII, TSVs, or \`*.dta\` extracts once into strongly typed, partitioned Parquet:
\`\`\`sql
-- scripts/01_ingest_parquet.sql
COPY (
  SELECT
    CAST(TRIM(firm_id) AS VARCHAR)        AS firm_id,
    CAST(year AS SMALLINT)                AS year,
    NULLIF(TRIM(naics_6), '')             AS naics_6,
    CASE WHEN emp < 0 THEN NULL ELSE CAST(emp AS DOUBLE) END AS employment,
    CAST(wage_bill AS DECIMAL(18, 2))     AS wage_bill
  FROM read_csv('data/raw/qcew_*.csv.gz',
    auto_detect = true,
    nullstr = ['', '.', 'NA', '-9', '9999999']
  )
) TO 'data/parquet/micro_panel' (
  FORMAT PARQUET,
  PARTITION_BY (year),
  COMPRESSION ZSTD,
  OVERWRITE_OR_IGNORE true
);
\`\`\`

Checklist:
- Verify encoding (\`UTF-8\` vs \`latin1\`), leading-zero ID preservation (\`FIPS\`, \`CUSIP\`, \`PERMNO\`, \`NAICS\` MUST be \`VARCHAR\`, never \`INTEGER\`!)
- Decode survey sentinel values (\`-8\`, \`-9\`, \`999999\`) explicitly into \`NULL\`

### Stage 2: Entity Crosswalk & Windowed Panel Construction

Use DuckDB SQL window functions instead of memory-heavy Python \`groupby().shift()\` merges:
\`\`\`sql
-- scripts/02_build_panel.sql
CREATE OR REPLACE TEMP TABLE harmonized AS
SELECT
  b.firm_id,
  b.year,
  c.ind_2012 AS industry_harmonized,
  b.employment / NULLIF(AVG(b.employment) OVER (
    PARTITION BY b.firm_id ORDER BY b.year
    ROWS BETWEEN 3 PRECEDING AND 1 PRECEDING
  ), 0) AS emp_growth_pre3y
FROM read_parquet('data/parquet/micro_panel/year=*/data_*.parquet') AS b
LEFT JOIN read_parquet('data/crosswalks/naics_2012_2022.parquet') AS c
  ON b.naics_6 = c.ind_raw
QUALIFY COUNT(*) OVER (PARTITION BY b.firm_id) >= 3;
\`\`\`

Key guards:
- Run **1:1 / m:1 join multiplicity assertions** (\`SELECT COUNT(*), COUNT(DISTINCT (firm_id, year))\`) before saving so silent cartesian row explosions fail fast!
- Exclude singleton fixed-effect cells explicitly when constructing exact comparison samples

### Stage 3: Deterministic Sample-Attrition Waterfall Table

Every microdata paper requires an exact audit trail from raw rows to estimation $N$:
\`\`\`sql
-- scripts/03_attrition_waterfall.sql
COPY (
  SELECT '00_raw_records'      AS step, COUNT(*) AS n_obs, COUNT(DISTINCT firm_id) AS n_firms FROM raw_panel
  UNION ALL
  SELECT '01_valid_naics_id'   AS step, COUNT(*) AS n_obs, COUNT(DISTINCT firm_id) AS n_firms FROM valid_id_panel
  UNION ALL
  SELECT '02_sample_2010_2023' AS step, COUNT(*) AS n_obs, COUNT(DISTINCT firm_id) AS n_firms FROM in_window_panel
  UNION ALL
  SELECT '03_nonmissing_yx'    AS step, COUNT(*) AS n_obs, COUNT(DISTINCT firm_id) AS n_firms FROM estimation_ready
) TO 'output/tables/sample_attrition.csv' (HEADER, DELIMITER ',');
\`\`\`

### Stage 4: Pre-Aggregated Analytical Extract

Materialize the slim, analysis-ready Parquet extract (dropping descriptive strings and redundant lags) for downstream \`fixest::feols\`, Stata \`reghdfe\`, or \`pyblp\`:
- Zero absolute host filepaths—parameterize paths from project root \`DATA_DIR\`
- Keep a standalone \`just\` / \`Makefile\` rule rebuilding the entire panel deterministically from \`data/raw/\` with SHA-256 input verification`,
  },
  {
    _id: "econagora/econ-frontier-workflows/cross-artifact-referee-audit",
    title: "Cross-Artifact Math, Code & BibTeX Audit",
    title_zh: "跨文稿—公式—代码投稿前总审校",
    description:
      "Perform repository-wide pre-submission audits synchronizing notation across .tex body and online appendix, checking equation-to-code isomorphism, running Top-5 referee stress tests, and cleaning BibTeX entries.",
    description_zh:
      "借鉴 Ben Golub 全库一致性检验与 Refine.ink 审校范式：交叉核对正文与附录数学符号、检验 .tex 公式与计量/模拟脚本同构性、执行顶刊审稿人压力测试并清理 BibTeX 过时工作论文引用。",
    category: "投稿",
    subcategory: "复现审计",
    workflow_stage: "revision",
    platform: "claude-code,codex,cursor",
    source_repo: "econagora/econ-frontier-workflows",
    source_slug: "cross-artifact-referee-audit",
    repo_folder: null,
    source_url: "https://bcf.princeton.edu/markus-academy/",
    install_command: null,
    author_id: "golub-workflow",
    author_name:
      "Inspired by Ben Golub (Modern AI for Economics Research)",
    status: "PUBLISHED",
    view_count: 0,
    like_count: 0,
    created_at: "2026-11-28T00:00:00.000Z",
    skill_md: `# Cross-Artifact Math, Code & BibTeX Pre-Submission Audit

> **Scholarly Attribution**: Synthesized from Ben Golub's *"Modern AI for Economics Research: An Overview of Tools"* (Northwestern University / Markus' Academy) and pre-submission repository-wide manuscript coherence practices (*Refine.ink*).

Most painful desk rejections and R&R obstacles do not come from a single typo—they arise from **drift across artifacts inside the same research repository**: symbols redefined between Section 2 and Appendix B, regression clustering in \`.R\` / \`.do\` diverging from the equation written in \`.tex\`, structural parameter calibrations mismatched between code and tables, or stale working-paper BibTeX citations.

This skill treats the **entire paper repository** (\`paper/*.tex\`, \`appendix/*.tex\`, \`code/*.{R,do,py,mod}\`, \`bib/*.bib\`) as one coupled formal specification.

---

## When to Invoke

- **48 hours before submitting** to AER, QJE, JPE, Econometrica, REStud, JET, or top field journals
- **Before releasing an NBER / SSRN working paper**
- **After a major co-author merge** where equations, tables, or notation changed

---

## 4-Pass Repository Audit Protocol

### Pass 1: Global Notation & Proposition Ledger (\`.tex\` Main + Online Appendix)

Scan all \`\\input{...}\` files sequentially and extract a global symbol ledger:
- Detect **Symbol Collisions**: Same glyph overloaded for distinct meanings without scope separation (e.g., $\\theta$ used for consumer taste in §2 and Markov transition rate in §4; $i$ indexing both buyer and market)
- Detect **Proposition–Proof Drift**: Hypothesis $(H2)$ modified in main text Eq. (5) without updating Lemma A.3 in Online Appendix
- Verify every cross-reference (\`\\ref\`, \`\\eqref\`, \`\\label\`) resolves cleanly with zero \`??\` warnings in \`.log\`

### Pass 2: Equation-to-Code Isomorphism Check

Pair each structural equation, Bellman recursion, or estimating equation in \`paper/\` with its exact computational line in \`code/\`:

| Artifact Pair | Equation in \`.tex\` | Code Implementation | Audit Result |
|---|---|---|---|
| Eq. (4) TWFE | $\\tau_{it}$ w/ Firm $\\times$ Year Cluster | \`feols(..., cluster = ~firm_id^year)\` | \`MATCH\` |
| Eq. (7) BLP Share | Outside good $s_{0t} = 1 - \\sum_j s_{jt}$ | Omitted $m$-weight normalization in \`moments.py\` | \`DRIFT — FIX\` |
| Eq. (11) NK Euler | Timing $k_t$ Predetermined | \`k\` dated \`t+1\` in Dynare \`.mod\` | \`PASS\` |

Check silently overlooked discrepancies:
- Sample weights / population weights documented in text vs passed in regression call
- Log base ($\\ln$ vs $\\log_{10}$) and winsorization thresholds ($1\\%$ vs $0.5\\%$ two-sided)
- Numerical tolerances, random seed pinning, and standard-error clustering level

### Pass 3: Adversarial Top-5 Referee Stress Test (Refine.ink Style)

Adopt two independent referee personas (**Econometric/Identification Hawk** and **Theory/Exposition Critic**) reading the paper end-to-end strictly to find publishability blockers:
1. **Identification & Alternative Explanations**: Name the #1 unaddressed confounder, SUTVA violation, or observationally equivalent behavioral mechanism a hostile referee will raise.
2. **Contribution & Literature Positioning**: Spot overclaiming in Introduction vs actual Appendix robustness limits.
3. **Exhibition Readability**: Verify every main table and figure stands alone with explicit unit, sample $N$, SE specification, and period range in captions/notes.

### Pass 4: BibTeX Publication Status & Citation Hygiene

Scan all cited keys in \`.tex\` against \`.bib\`:
- Flag **Working Papers (\`NBER\`, \`CEPR\`, \`arXiv\`, \`SSRN\`, \`mimeo\`)** from $\\ge 2$ years ago that have likely been published in peer-reviewed journals (prompting human verification against CrossRef/DOI before upload)
- Detect unused \`@article\` bloat, duplicate author keys (\`Acemoglu2019\` vs \`Acemoglu_2019\`), missing diacritics (e.g., Sant’Anna, $P \\neq P.$), and unescaped \`&\` in journal titles.`,
  },
];

const GITHUB_SPECS = [
  {
    _id: "James-Traina/compound-science/structural-modeling",
    rawUrl:
      "https://raw.githubusercontent.com/James-Traina/compound-science/HEAD/skills/structural-modeling/SKILL.md",
    title: "Structural Econometric Modeling",
    title_zh: "结构计量建模（BLP / NFXP / MPEC）",
    description:
      "Build, estimate, and debug structural econometric models including BLP random-coefficients demand, dynamic discrete choice (NFXP / MPEC / CCP), and auction estimation.",
    description_zh:
      "面向 BLP 随机系数需求估计、动态离散选择（NFXP / MPEC / Hotz-Miller CCP）与拍卖模型，提供从均衡条件推导、矩条件构建到数值收敛排错的完整结构计量工作流。",
    category: "理论",
    subcategory: "结构估计",
    tags: ["结构估计", "BLP", "NFXP", "MPEC", "GMM", "动态离散选择"],
    workflow_stage: "analysis",
    platform: "claude-code,codex",
    source_repo: "James-Traina/compound-science",
    source_slug: "structural-modeling",
    install_command:
      "/plugin marketplace add James-Traina/science-plugins\n/plugin install compound-science@science-plugins",
    author_id: "James-Traina",
    author_name: "James Traina",
    created_at: "2026-11-28T00:00:00.000Z",
  },
  {
    _id: "James-Traina/compound-science/game-theory",
    rawUrl:
      "https://raw.githubusercontent.com/James-Traina/compound-science/HEAD/skills/game-theory/SKILL.md",
    title: "Game Theory & Empirical IO Equilibrium",
    title_zh: "博弈论与产业组织均衡",
    description:
      "Derive, compute, and identify game-theoretic structural models including Nash/BNE equilibria, entry games, conduct testing, multiple equilibria, and set identification.",
    description_zh:
      "覆盖纳什/贝叶斯纳什与子博弈精炼均衡计算、进入博弈、企业行为检验（Conduct Testing）、多重均衡选择与 Ciliberto-Tamer 部分识别框架。",
    category: "理论",
    subcategory: "博弈均衡",
    tags: ["博弈论", "纳什均衡", "产业组织", "进入博弈", "部分识别"],
    workflow_stage: "analysis",
    platform: "claude-code,codex",
    source_repo: "James-Traina/compound-science",
    source_slug: "game-theory",
    install_command:
      "/plugin marketplace add James-Traina/science-plugins\n/plugin install compound-science@science-plugins",
    author_id: "James-Traina",
    author_name: "James Traina",
    created_at: "2026-11-28T00:00:00.000Z",
  },
  {
    _id: "James-Traina/compound-science/identification-proofs",
    rawUrl:
      "https://raw.githubusercontent.com/James-Traina/compound-science/HEAD/skills/identification-proofs/SKILL.md",
    title: "Formal Identification Proofs",
    title_zh: "形式化参数识别证明",
    description:
      "Formalize identification propositions across structural and causal econometrics—verifying regularity conditions, rank/order conditions, completeness, and sharp identified sets.",
    description_zh:
      "按照“目标参数 → 模型原语 → 识别变异来源 → 秩与完备性条件 → 观测非等价性”七步范式撰写严谨计量与结构识别命题证明。",
    category: "理论",
    subcategory: "识别证明",
    tags: ["识别证明", "秩条件", "观测等价", "部分识别", "理论附录"],
    workflow_stage: "planning",
    platform: "claude-code,codex",
    source_repo: "James-Traina/compound-science",
    source_slug: "identification-proofs",
    install_command:
      "/plugin marketplace add James-Traina/science-plugins\n/plugin install compound-science@science-plugins",
    author_id: "James-Traina",
    author_name: "James Traina",
    created_at: "2026-11-28T00:00:00.000Z",
  },
  {
    _id: "James-Traina/compound-science/bayesian-estimation",
    rawUrl:
      "https://raw.githubusercontent.com/James-Traina/compound-science/HEAD/skills/bayesian-estimation/SKILL.md",
    title: "Bayesian Structural & Hierarchical MCMC",
    title_zh: "贝叶斯结构与层级估计",
    description:
      "Specify priors, run HMC/NUTS MCMC diagnostics (R-hat, ESS, posterior predictive checks), and build hierarchical or Bayesian structural models in Stan and PyMC.",
    description_zh:
      "指导构建贝叶斯层级模型与结构/DSGE 先验设定，诊断 HMC/NUTS 采样收敛性（R-hat、有效样本量 ESS 与后验预测检验），传递反事实不确定性。",
    category: "理论",
    subcategory: "贝叶斯估计",
    tags: ["贝叶斯估计", "MCMC", "Stan", "PyMC", "层级模型"],
    workflow_stage: "analysis",
    platform: "claude-code,codex",
    source_repo: "James-Traina/compound-science",
    source_slug: "bayesian-estimation",
    install_command:
      "/plugin marketplace add James-Traina/science-plugins\n/plugin install compound-science@science-plugins",
    author_id: "James-Traina",
    author_name: "James Traina",
    created_at: "2026-11-28T00:00:00.000Z",
  },
  {
    _id: "EconSolider/dynare-copilot/dynare-copilot",
    rawUrl:
      "https://raw.githubusercontent.com/EconSolider/dynare-copilot/HEAD/plugins/dynare-copilot/skills/dynare-copilot/SKILL.md",
    title: "Dynare DSGE / NK / HANK Modeling",
    title_zh: "Dynare 宏观 DSGE 建模与排错",
    description:
      "Write, verify, debug, and estimate Dynare .mod macro models (DSGE, RBC, NK, HANK, OccBin), guarding against timing-convention bugs and Blanchard-Kahn indeterminacy.",
    description_zh:
      "专精宏观 DSGE/RBC/NK/HANK 的 Dynare .mod 编写、复现与排错：前置锁定建模分叉、先推稳态后落笔、严防时序约定与 Blanchard-Kahn 静默错误，并输出顶刊规范 IRF 图。",
    category: "理论",
    subcategory: "宏观DSGE",
    tags: ["DSGE", "Dynare", "宏观经济", "Blanchard-Kahn", "脉冲响应", "HANK"],
    workflow_stage: "analysis",
    platform: "claude-code,codex",
    source_repo: "EconSolider/dynare-copilot",
    source_slug: "dynare-copilot",
    install_command:
      "/plugin marketplace add https://github.com/EconSolider/dynare-copilot\n/plugin install dynare-copilot",
    author_id: "EconSolider",
    author_name: "EconSolider",
    created_at: "2026-11-28T00:00:00.000Z",
  },
  {
    _id: "meleantonio/awesome-econ-ai-stuff/latex-econ-model",
    rawUrl:
      "https://raw.githubusercontent.com/meleantonio/awesome-econ-ai-stuff/main/_skills/theory/latex-econ-model/SKILL.md",
    title: "LaTeX Economic Model Specification",
    title_zh: "LaTeX 经济理论模型排版与推导",
    description:
      "Write and typeset microeconomic, macroeconomic, and game-theoretic models in LaTeX with consistent notation tables, optimization environments, and proposition-proof blocks.",
    description_zh:
      "在 LaTeX 中规范排版微观、宏观与博弈论数理模型，自动对齐符号定义表、最优化问题与定理—证明环境。",
    category: "理论",
    subcategory: "理论建模",
    tags: ["LaTeX", "经济理论", "数理模型", "定理排版", "最优化"],
    workflow_stage: "theory",
    platform: "claude-code,cursor,codex",
    source_repo: "meleantonio/awesome-econ-ai-stuff",
    source_slug: "latex-econ-model",
    install_command: null,
    author_id: "meleantonio",
    author_name: "Antonio Mele",
    created_at: "2026-11-28T00:00:00.000Z",
  },
  {
    _id: "meleantonio/awesome-econ-ai-stuff/general-equilibrium-model-builder",
    rawUrl:
      "https://raw.githubusercontent.com/meleantonio/awesome-econ-ai-stuff/main/_skills/theory/general-equilibrium-model-builder/SKILL.md",
    title: "Walrasian General Equilibrium Builder",
    title_zh: "瓦尔拉斯一般均衡建模与求解",
    description:
      "Derive household and firm optimality conditions, verify Walras' Law and market clearing, and solve quantitative Walrasian general equilibrium models with counterfactual welfare analysis.",
    description_zh:
      "推导家庭与厂商一阶条件、核验瓦尔拉斯定律与市场出清，并数值求解一般均衡价格体系与政策反事实福利变化。",
    category: "理论",
    subcategory: "理论建模",
    tags: ["一般均衡", "瓦尔拉斯均衡", "反事实福利", "市场出清", "Julia"],
    workflow_stage: "theory",
    platform: "claude-code,cursor,codex",
    source_repo: "meleantonio/awesome-econ-ai-stuff",
    source_slug: "general-equilibrium-model-builder",
    install_command: null,
    author_id: "meleantonio",
    author_name: "Antonio Mele",
    created_at: "2026-11-28T00:00:00.000Z",
  },
  {
    _id: "scunning1975/MixtapeTools/referee2",
    rawUrl:
      "https://raw.githubusercontent.com/scunning1975/MixtapeTools/main/.claude/skills/referee2/SKILL.md",
    title: "Referee 2 Code & Deck Audit",
    title_zh: "Referee 2 跨语言复现与计量审计",
    description:
      "Perform systematic Referee 2 econometric code audits via independent cross-language replication (R, Stata, Python) and rhetorical/visual audits of Beamer research decks.",
    description_zh:
      "以苛刻审稿人视角对实证代码执行跨语言（R / Stata / Python）独立复现与计量设定审计，并审校学术汇报讲稿逻辑。",
    category: "投稿",
    subcategory: "复现审计",
    tags: ["跨语言复现", "计量审计", "审稿人视角", "因果推断"],
    workflow_stage: "revision",
    platform: "claude-code,codex",
    source_repo: "scunning1975/MixtapeTools",
    source_slug: "referee2",
    install_command: null,
    author_id: "scunning1975",
    author_name: "Scott Cunningham",
    created_at: "2026-11-28T00:00:00.000Z",
  },
  {
    _id: "scunning1975/MixtapeTools/blindspot",
    rawUrl:
      "https://raw.githubusercontent.com/scunning1975/MixtapeTools/main/.claude/skills/blindspot/SKILL.md",
    title: "Empirical Blindspot & Peripheral Audit",
    title_zh: "实证盲点与遗漏机会诊断",
    description:
      "Run a peripheral-vision audit on empirical papers and output to uncover hidden threats in plain sight (vices) and overlooked analytical opportunities (virtues).",
    description_zh:
      "基于陌生化视角审视实证结果与论文初稿，挖掘作者习焉不察的识别隐患（Vices）与被忽略的机制/异质性亮点（Virtues）。",
    category: "分析",
    subcategory: "因果推断",
    tags: ["因果推断", "识别隐患", "异质性", "稳健性"],
    workflow_stage: "analysis",
    platform: "claude-code,codex",
    source_repo: "scunning1975/MixtapeTools",
    source_slug: "blindspot",
    install_command: null,
    author_id: "scunning1975",
    author_name: "Scott Cunningham",
    created_at: "2026-11-28T00:00:00.000Z",
  },
  {
    _id: "scunning1975/MixtapeTools/bibcheck",
    rawUrl:
      "https://raw.githubusercontent.com/scunning1975/MixtapeTools/main/.claude/skills/bibcheck/SKILL.md",
    title: "Multi-Agent BibTeX Citation Audit",
    title_zh: "多智能体 BibTeX 引文逐条核验",
    description:
      "Spawn focused verification agents per .bib entry to confirm DOIs/URLs and catch chimera citations where author, year, title, or journal fields belong to different papers.",
    description_zh:
      "按条目并发核验 .bib 文献库中的 DOI 与出版信息，精准捕获张冠李戴的拼接引文、年份错位与失效链接。",
    category: "文献",
    subcategory: "引用管理",
    tags: ["BibTeX", "引文核验", "DOI", "幻觉防范"],
    workflow_stage: "literature",
    platform: "claude-code,codex",
    source_repo: "scunning1975/MixtapeTools",
    source_slug: "bibcheck",
    install_command: null,
    author_id: "scunning1975",
    author_name: "Scott Cunningham",
    created_at: "2026-11-28T00:00:00.000Z",
  },
  {
    _id: "scunning1975/MixtapeTools/beautiful_deck",
    rawUrl:
      "https://raw.githubusercontent.com/scunning1975/MixtapeTools/main/.claude/skills/beautiful_deck/SKILL.md",
    title: "Rhetoric-Driven Beamer Deck Studio",
    title_zh: "经济学修辞学 Beamer 演示定制",
    description:
      "Design custom audience-tailored LaTeX Beamer themes, restructure talks around ethos/pathos/logos rhetoric, and compile collision-free academic presentation decks.",
    description_zh:
      "结合学术修辞框架（Ethos / Pathos / Logos）重构研究叙事，定制专属 LaTeX Beamer 主题并输出零排版溢出的高质量讲稿。",
    category: "展示",
    subcategory: "幻灯片",
    tags: ["Beamer", "LaTeX", "学术汇报", "幻灯片设计"],
    workflow_stage: "writing",
    platform: "claude-code,codex",
    source_repo: "scunning1975/MixtapeTools",
    source_slug: "beautiful_deck",
    install_command: null,
    author_id: "scunning1975",
    author_name: "Scott Cunningham",
    created_at: "2026-11-28T00:00:00.000Z",
  },
  {
    _id: "claesbackman/AI-research-feedback/review-paper",
    rawUrl:
      "https://raw.githubusercontent.com/claesbackman/AI-research-feedback/main/Skills/review-paper/SKILL.md",
    title: "7-Agent Verified Journal Referee Report",
    title_zh: "七智能体目标期刊预审稿与核实",
    description:
      "Run a 7-agent pre-submission referee report tailored to a target economics journal, followed by a verification pass that filters out false or marginal critiques.",
    description_zh:
      "针对目标经济学期刊并行运行 7 个专职审稿智能体，并通过独立核实环节剔除误报与琐碎意见，输出高信噪比预审报告。",
    category: "投稿",
    subcategory: "审稿回复",
    tags: ["同行评审", "多智能体", "预审稿", "期刊匹配"],
    workflow_stage: "revision",
    platform: "claude-code,codex",
    source_repo: "claesbackman/AI-research-feedback",
    source_slug: "review-paper",
    install_command:
      "git clone --depth 1 https://github.com/claesbackman/AI-research-feedback.git /tmp/airf && mkdir -p ~/.claude/skills && cp -R /tmp/airf/Skills/. ~/.claude/skills/ && rm -rf /tmp/airf",
    author_id: "claesbackman",
    author_name: "Claes Bäckman",
    created_at: "2026-11-28T00:00:00.000Z",
  },
  {
    _id: "claesbackman/AI-research-feedback/review-pap",
    rawUrl:
      "https://raw.githubusercontent.com/claesbackman/AI-research-feedback/main/Skills/review-pap/SKILL.md",
    title: "6-Agent Pre-Analysis Plan Review",
    title_zh: "六智能体预分析计划（PAP）预审",
    description:
      "Audit a pre-analysis plan (PAP) across 6 specialist agents before AEA/OSF registration to catch ambiguous estimands, underpowered splits, and missing attrition rules.",
    description_zh:
      "在提交 AEA / OSF 预注册前，从识别估计量、多重假设校正、样本流失规则与功效假设六个维度对预分析计划做系统体检。",
    category: "选题",
    subcategory: "研究规划",
    tags: ["预分析计划", "PAP", "预注册", "实验设计"],
    workflow_stage: "planning",
    platform: "claude-code,codex",
    source_repo: "claesbackman/AI-research-feedback",
    source_slug: "review-pap",
    install_command:
      "git clone --depth 1 https://github.com/claesbackman/AI-research-feedback.git /tmp/airf && mkdir -p ~/.claude/skills && cp -R /tmp/airf/Skills/. ~/.claude/skills/ && rm -rf /tmp/airf",
    author_id: "claesbackman",
    author_name: "Claes Bäckman",
    created_at: "2026-11-28T00:00:00.000Z",
  },
  {
    _id: "claesbackman/AI-research-feedback/review-grant",
    rawUrl:
      "https://raw.githubusercontent.com/claesbackman/AI-research-feedback/main/Skills/review-grant/SKILL.md",
    title: "6-Agent Grant Proposal Panel Review",
    title_zh: "六智能体科研基金申请书评审",
    description:
      "Simulate a 6-member funding panel review for academic grant proposals targeting NSF, ERC, or foundations, scoring feasibility, novelty, budget fit, and fatal risks.",
    description_zh:
      "模拟由 6 位评审专家组成的基金立项评审会（适配国家自科、NSF、ERC 等），评估创新贡献、可行性风险与预算合理性。",
    category: "选题",
    subcategory: "选题评估",
    tags: ["基金申请", "课题立项", "同行评议", "可行性评估"],
    workflow_stage: "planning",
    platform: "claude-code,codex",
    source_repo: "claesbackman/AI-research-feedback",
    source_slug: "review-grant",
    install_command:
      "git clone --depth 1 https://github.com/claesbackman/AI-research-feedback.git /tmp/airf && mkdir -p ~/.claude/skills && cp -R /tmp/airf/Skills/. ~/.claude/skills/ && rm -rf /tmp/airf",
    author_id: "claesbackman",
    author_name: "Claes Bäckman",
    created_at: "2026-11-28T00:00:00.000Z",
  },
  {
    _id: "claesbackman/AI-research-feedback/review-paper-code",
    rawUrl:
      "https://raw.githubusercontent.com/claesbackman/AI-research-feedback/main/Skills/review-paper-code/SKILL.md",
    title: "Empirical Claims-to-Code Review",
    title_zh: "社科论文实证声称与代码对照审查",
    description:
      "Extract main empirical claims from an economics paper, audit Stata/R/Python scripts for reproducibility and coding bugs, and verify paper-to-code alignment.",
    description_zh:
      "自动提取经济学论文核心实证结论，逐项比对 Stata / R / Python 代码中的样本筛选、固定效应与标准误实现是否与正文一致。",
    category: "投稿",
    subcategory: "复现审计",
    tags: ["代码审查", "文码一致", "可复现性", "实证核查"],
    workflow_stage: "revision",
    platform: "claude-code,codex",
    source_repo: "claesbackman/AI-research-feedback",
    source_slug: "review-paper-code",
    install_command:
      "git clone --depth 1 https://github.com/claesbackman/AI-research-feedback.git /tmp/airf && mkdir -p ~/.claude/skills && cp -R /tmp/airf/Skills/. ~/.claude/skills/ && rm -rf /tmp/airf",
    author_id: "claesbackman",
    author_name: "Claes Bäckman",
    created_at: "2026-11-28T00:00:00.000Z",
  },
  {
    _id: "chrisblattman/claudeblattman/research-council",
    rawUrl:
      "https://raw.githubusercontent.com/chrisblattman/claudeblattman/main/skills/research-council/SKILL.md",
    title: "Multi-Model Research Council",
    title_zh: "多模型独立调研与证据综合委员会",
    description:
      "Dispatch an economics or policy research question to Claude, Codex, and Gemini independently, cross-examine disagreements, and synthesize a decision-grade memo.",
    description_zh:
      "将研究问题并行派发给 Claude、Codex 与 Gemini 独立检索推理，交叉质询各模型分歧点并整合为有据可查的研究备忘录。",
    category: "文献",
    subcategory: "文献综述",
    tags: ["多模型协作", "文献调研", "交叉核验", "证据综合"],
    workflow_stage: "literature",
    platform: "claude-code,codex",
    source_repo: "chrisblattman/claudeblattman",
    source_slug: "research-council",
    install_command: null,
    author_id: "chrisblattman",
    author_name: "Chris Blattman",
    created_at: "2026-11-28T00:00:00.000Z",
  },
  {
    _id: "chrisblattman/claudeblattman/proposal-write",
    rawUrl:
      "https://raw.githubusercontent.com/chrisblattman/claudeblattman/main/skills/proposal-write/SKILL.md",
    title: "Research Grant & LOI Proposal Writer",
    title_zh: "研究资助申请书与立项书起草",
    description:
      "Draft structured research funding proposals, letters of intent (LOIs), and project summaries aligned with funder priorities, empirical design, and policy impact.",
    description_zh:
      "基于项目背景与识别设计起草结构清晰的课题申请书、立项意向书（LOI）与项目摘要，精准对齐资助方关切与学术贡献。",
    category: "选题",
    subcategory: "研究规划",
    tags: ["课题申请", "立项意向书", "研究设计", "政策影响"],
    workflow_stage: "planning",
    platform: "claude-code,codex",
    source_repo: "chrisblattman/claudeblattman",
    source_slug: "proposal-write",
    install_command: null,
    author_id: "chrisblattman",
    author_name: "Chris Blattman",
    created_at: "2026-11-28T00:00:00.000Z",
  },
  {
    _id: "worldbank/wb-reproducible-research-repository/wb-reproducibility-package",
    rawUrl:
      "https://raw.githubusercontent.com/worldbank/wb-reproducible-research-repository/main/ai-skills/reproducibility-skill/SKILL.md",
    title: "World Bank Reproducibility & PII Audit",
    title_zh: "世界银行官方复现包与隐私脱敏核查",
    description:
      "Official World Bank skill that scans research data for PII leaks, audits 14 common failure flags across Stata/R/Python/Julia/MATLAB, and assembles a compliant replication package.",
    description_zh:
      "世界银行官方出品：先执行微观数据个人隐私（PII）安全扫描，再按 14 项复现红线核查脚本路径、随机种子与外部数据源，组装合规复现包。",
    category: "投稿",
    subcategory: "复现包",
    tags: ["世界银行", "复现包", "隐私脱敏", "PII核查", "数据合规"],
    workflow_stage: "revision",
    platform: "claude-code,codex,cursor",
    source_repo: "worldbank/wb-reproducible-research-repository",
    source_slug: "wb-reproducibility-package",
    install_command:
      "npx skills add worldbank/wb-reproducible-research-repository --skill wb-reproducibility-package",
    author_id: "worldbank",
    author_name: "World Bank Reproducibility Team",
    created_at: "2026-11-28T00:00:00.000Z",
  },
  {
    _id: "hanlulong/econ-paper-review-skill/econ-review",
    rawUrl:
      "https://raw.githubusercontent.com/hanlulong/econ-paper-review-skill/main/econ-review/SKILL.md",
    title: "Referee-Grade Economics Paper Review",
    title_zh: "经济学顶刊级审稿报告与返修路线",
    description:
      "Write referee-grade reports on economics working papers with verified comments, inline editing notes, and a prioritized step-by-step revision plan for agents to execute.",
    description_zh:
      "对经济学工作论文出具顶刊审稿人标准的深度审稿报告，每条批评均经原文核实，并附带可直接交由 Agent 执行的分步修改计划。",
    category: "投稿",
    subcategory: "审稿回复",
    tags: ["审稿报告", "经济学论文", "修改计划", "同行评审"],
    workflow_stage: "revision",
    platform: "claude-code,codex",
    source_repo: "hanlulong/econ-paper-review-skill",
    source_slug: "econ-review",
    install_command: null,
    author_id: "hanlulong",
    author_name: "Hanlu Long",
    created_at: "2026-11-28T00:00:00.000Z",
  },
  {
    _id: "hanlulong/econ-slides-skill/econ-slides",
    rawUrl:
      "https://raw.githubusercontent.com/hanlulong/econ-slides-skill/main/skills/econ-slides/SKILL.md",
    title: "Economics Seminar & Job-Talk Beamer Slides",
    title_zh: "经济学 Seminar / Job Talk 幻灯片与讲稿",
    description:
      "Turn an economics paper into a compiled, visually inspected LaTeX Beamer deck for seminars, conferences, job-market talks, or discussant remarks with a timed speaker script.",
    description_zh:
      "将经济学论文转化为 Seminar、学术会议、Job Market Talk 或评论人（Discussant）专用的 LaTeX Beamer 幻灯片，附带逐页计时讲稿与编译版面自检。",
    category: "展示",
    subcategory: "幻灯片",
    tags: ["Beamer", "Job Talk", "学术讲座", "评论人讲稿", "LaTeX"],
    workflow_stage: "writing",
    platform: "claude-code,codex",
    source_repo: "hanlulong/econ-slides-skill",
    source_slug: "econ-slides",
    install_command: null,
    author_id: "hanlulong",
    author_name: "Hanlu Long",
    created_at: "2026-11-28T00:00:00.000Z",
  },
];

async function main() {
  const rows = [];

  for (const spec of GITHUB_SPECS) {
    const { body, desc } = await fetchGithubSkill(spec.rawUrl);
    if (!body || body.length < 500) {
      throw new Error(`Unexpectedly short SKILL.md for ${spec._id}: ${body.length}`);
    }
    rows.push({
      _id: spec._id,
      title: spec.title,
      title_zh: spec.title_zh,
      description: spec.description || desc,
      description_zh: spec.description_zh,
      category: spec.category,
      subcategory: spec.subcategory,
      tags: spec.tags,
      workflow_stage: spec.workflow_stage,
      platform: spec.platform,
      skill_md: body.slice(0, 45000),
      source_repo: spec.source_repo,
      source_slug: spec.source_slug,
      repo_folder: null,
      source_url: spec.rawUrl,
      install_command: spec.install_command,
      status: "PUBLISHED",
      author_id: spec.author_id,
      author_name: spec.author_name,
      view_count: 0,
      like_count: 0,
      created_at: spec.created_at,
    });
    console.log(`Fetched ${spec._id} (${body.length} chars)`);
  }

  for (const frontier of FRONTIER_SKILLS) {
    if (frontier.skill_md.length < 2400) {
      throw new Error(`Frontier SKILL.md too short for ${frontier._id}: ${frontier.skill_md.length}`);
    }
    rows.push(frontier);
    console.log(`Added curated ${frontier._id} (${frontier.skill_md.length} chars)`);
  }

  const outDataPath = resolve(ROOT, "src/data/curated-theory-skills.json");
  const outPayloadPath = resolve(__dirname, "payload.json");
  mkdirSync(dirname(outDataPath), { recursive: true });
  mkdirSync(dirname(outPayloadPath), { recursive: true });

  const jsonText = JSON.stringify(rows, null, 2) + "\n";
  writeFileSync(outDataPath, jsonText, "utf8");
  writeFileSync(outPayloadPath, jsonText, "utf8");
  console.log(`Wrote ${rows.length} skills to:\n  - ${outDataPath}\n  - ${outPayloadPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
