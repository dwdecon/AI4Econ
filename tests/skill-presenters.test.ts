import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import assert from "node:assert/strict";
import { test } from "node:test";
import { mapToResearchStage } from "../src/lib/research-stages";
import { resolveSkillPrimaryBrand } from "../src/components/skills/SkillBrandIcon";
import {
  buildAgentImportPrompt,
  buildSkillInstallAction,
  buildSuiteAgentImportPrompt,
  CANONICAL_SKILL_CATEGORIES,
  enrichSkillForDisplay,
  extractSkillArtifact,
  formatSkillRuntimeSummary,
  formatSkillShowcasePreview,
  isFlagshipSkill,
  normalizeSkillTaxonomy,
  resolveCategoryFilterParam,
  resolveSkillRelativeHref,
  SKILL_PACK_REGISTRY,
  sortSkills,
  STAGE_SALON_META,
  type SkillPresenterInput,
} from "../src/lib/skill-presenters";

function makeSkill(
  overrides: Partial<SkillPresenterInput> = {},
): SkillPresenterInput {
  return {
    id: "custom/repo/sample-skill",
    title: "sample-skill",
    titleZh: null,
    description: "A test skill for empirical research.",
    descriptionZh: null,
    category: "分析",
    subcategory: "计量",
    tags: [],
    skillMd: "# Sample Skill\n\nRuns clean empirical checks.",
    workflowStage: "analysis",
    platform: "claude-code",
    sourceRepo: "custom/repo",
    sourceSlug: "sample-skill",
    repoFolder: null,
    sourceUrl: "https://raw.githubusercontent.com/custom/repo/main/skills/sample-skill/SKILL.md",
    installCommand: null,
    likeCount: 0,
    viewCount: 0,
    author: { id: "imported", name: "Unknown", avatar: null },
    createdAt: "2026-10-01T00:00:00Z",
    ...overrides,
  };
}

test("normalizeSkillTaxonomy maps all 14 raw categories into 8 canonical categories across 7 stages", () => {
  const cases: Array<{
    input: Parameters<typeof normalizeSkillTaxonomy>[0];
    expectedCategory: string;
    expectedSub?: string;
  }> = [
    { input: { category: "选题", subcategory: "研究规划" }, expectedCategory: "选题", expectedSub: "研究规划" },
    { input: { category: "literature", subcategory: "检索" }, expectedCategory: "文献", expectedSub: "检索" },
    { input: { category: "literature", subcategory: "审稿回复" }, expectedCategory: "投稿", expectedSub: "审稿回复" },
    { input: { category: "literature", subcategory: "研究规划" }, expectedCategory: "选题", expectedSub: "研究规划" },
    { input: { category: "综述", subcategory: "文献综述" }, expectedCategory: "文献", expectedSub: "文献综述" },
    { input: { category: "数据", subcategory: "清洗" }, expectedCategory: "数据", expectedSub: "清洗" },
    { input: { category: "Stata", subcategory: "计量" }, expectedCategory: "分析", expectedSub: "Stata" },
    { input: { category: "R", subcategory: "计量" }, expectedCategory: "分析", expectedSub: "R" },
    { input: { category: "coding", subcategory: "研究规划" }, expectedCategory: "选题", expectedSub: "研究规划" },
    { input: { category: "coding", subcategory: "编程" }, expectedCategory: "分析", expectedSub: "编程" },
    { input: { category: "writing", subcategory: "起草" }, expectedCategory: "写作", expectedSub: "起草" },
    { input: { category: "writing", subcategory: "审稿回复" }, expectedCategory: "投稿", expectedSub: "审稿回复" },
    { input: { category: "展示", subcategory: "幻灯片" }, expectedCategory: "展示", expectedSub: "幻灯片" },
    { input: { category: "投稿", subcategory: "投稿指南" }, expectedCategory: "投稿", expectedSub: "投稿指南" },
    { input: { category: "research-tools", subcategory: "引用管理" }, expectedCategory: "文献", expectedSub: "引用管理" },
    { input: { category: "research-tools", subcategory: "选题评估" }, expectedCategory: "选题", expectedSub: "选题评估" },
    { input: { category: "research-tools", subcategory: "因果推断" }, expectedCategory: "分析", expectedSub: "因果推断" },
    { input: { category: "research", subcategory: "econometrics" }, expectedCategory: "分析", expectedSub: "计量" },
    { input: { category: "research", subcategory: "verification" }, expectedCategory: "投稿", expectedSub: "复现审计" },
    { input: { id: "brycewang-stanford/Awesome-Journal-Skills", category: "综合", subcategory: "研究流程" }, expectedCategory: "投稿", expectedSub: "期刊定制" },
    { input: { id: "pedrohcgs/claude-code-my-workflow/capture-environment", category: "综合", subcategory: "研究流程" }, expectedCategory: "投稿", expectedSub: "复现包" },
  ];

  for (const c of cases) {
    const res = normalizeSkillTaxonomy(c.input);
    assert.ok((CANONICAL_SKILL_CATEGORIES as readonly string[]).includes(res.category));
    assert.equal(res.category, c.expectedCategory);
    if (c.expectedSub) assert.equal(res.subcategory, c.expectedSub);
  }

  assert.equal(resolveCategoryFilterParam("literature"), "文献");
  assert.equal(resolveCategoryFilterParam("theory"), "理论");
  assert.equal(resolveCategoryFilterParam("structural"), "理论");
  assert.equal(resolveCategoryFilterParam("理论与结构"), "理论");
  assert.equal(resolveCategoryFilterParam("Stata"), "分析");
  assert.equal(resolveCategoryFilterParam("Discovery"), "选题");
  assert.equal(resolveCategoryFilterParam("综合"), "投稿");
});

test("enrichSkillForDisplay cleans folded '>' descriptions, mechanical zh boilerplate, and Unknown authors", () => {
  const brokenStata = enrichSkillForDisplay(
    makeSkill({
      id: "dylantmoore/stata-skill/stata",
      title: "stata",
      description: ">",
      sourceRepo: "dylantmoore/stata-skill",
      sourceSlug: "stata",
      category: "分析",
      subcategory: "Stata",
    }),
    4,
  );
  assert.equal(brokenStata.title, "Stata Econometrics & Causal Inference");
  assert.equal(brokenStata.titleZh, "Stata 计量与因果推断");
  assert.ok(brokenStata.description && !brokenStata.description.startsWith(">"));
  assert.equal(brokenStata.author.name, "Dylan T. Moore");
  assert.ok(brokenStata.platforms.includes("Stata"));
  assert.ok(brokenStata.tags.length > 0);

  const boilerplatePedro = enrichSkillForDisplay(
    makeSkill({
      id: "pedrohcgs/claude-code-my-workflow/lit-review",
      title: "Lit Review",
      titleZh: "结构化文献综述",
      description: "Structured literature search + synthesis with citation extraction.",
      descriptionZh: "结构化文献综述——来自 pedrohcgs/claude-code-my-workflow 的学术工作流技能。",
      sourceRepo: "pedrohcgs/claude-code-my-workflow",
      sourceSlug: "lit-review",
      category: "综述",
      subcategory: "文献综述",
    }),
    16,
  );
  assert.equal(boilerplatePedro.category, "文献");
  assert.ok(
    boilerplatePedro.descriptionZh &&
      !boilerplatePedro.descriptionZh.includes("的学术工作流技能"),
  );
  assert.equal(boilerplatePedro.packShortLabel, "Sant'Anna 套件");
  assert.equal(boilerplatePedro.packCount, 16);

  const fallbackProse = enrichSkillForDisplay(
    makeSkill({
      id: "someone/other-repo/unknown-tool",
      title: "unknown-tool",
      description: ">-",
      sourceRepo: "someone/other-repo",
      sourceSlug: "unknown-tool",
      skillMd: "---\nname: unknown-tool\n---\n\n# Overview\n\nSynthesize empirical policy briefs directly from raw tabular outputs.",
    }),
  );
  assert.equal(fallbackProse.title, "Unknown Tool");
  assert.equal(fallbackProse.author.name, "someone");
  assert.match(fallbackProse.description || "", /Synthesize empirical policy briefs/);
});

test("extractSkillArtifact produces bespoke content-driven schematics and prioritizes SKILL.md figures", () => {
  // 1. Direct image extraction from SKILL.md (resolving relative GitHub raw URLs, ignoring shields)
  const embeddedImg = extractSkillArtifact(
    makeSkill({
      id: "org/repo/with-figure",
      sourceSlug: "with-figure",
      sourceUrl:
        "https://raw.githubusercontent.com/org/repo/main/skills/with-figure/SKILL.md",
      skillMd: [
        "![CI](https://img.shields.io/badge/build-passing-green)",
        "![Three-line Table Schematic](./assets/booktabs_demo.png)",
      ].join("\n"),
    }),
    "zh",
  );
  assert.equal(embeddedImg.kind, "image");
  if (embeddedImg.kind === "image") {
    assert.equal(
      embeddedImg.src,
      "https://raw.githubusercontent.com/org/repo/main/skills/with-figure/assets/booktabs_demo.png",
    );
  }

  // 2. Stata skill shows Stata's missing-value gotcha diff + reghdfe
  const stataDiff = extractSkillArtifact(
    makeSkill({
      id: "dylantmoore/stata-skill/stata",
      sourceRepo: "dylantmoore/stata-skill",
      sourceSlug: "stata",
    }),
    "zh",
  );
  assert.equal(stataDiff.kind, "diff");
  if (stataDiff.kind === "diff") {
    assert.match(stataDiff.rightCode, /!missing\(income\)/);
  }

  // 3. Publication LaTeX table-generation renders multi-row bold/underline/checkmark booktabs
  const pubTable = extractSkillArtifact(
    makeSkill({
      id: "lingzhi227/agent-research-skills/table-generation",
      sourceRepo: "lingzhi227/agent-research-skills",
      sourceSlug: "table-generation",
    }),
    "zh",
  );
  assert.equal(pubTable.kind, "booktabs");
  if (pubTable.kind === "booktabs") {
    assert.equal(pubTable.rows.length, 3);
    assert.equal(pubTable.rows[1].cells[1].tone, "underline");
    assert.equal(pubTable.rows[2].cells[1].tone, "bold");
  }

  // 4. Distinct SVG plot variants across empirical & scientific skills
  const pedroChart = extractSkillArtifact(
    makeSkill({
      id: "pedrohcgs/claude-code-my-workflow/data-analysis",
      sourceRepo: "pedrohcgs/claude-code-my-workflow",
      sourceSlug: "data-analysis",
    }),
    "zh",
  );
  assert.equal(pedroChart.kind, "chart");
  if (pedroChart.kind === "chart") {
    assert.equal(pedroChart.variant, "event-study");
  }

  const matplotFig = extractSkillArtifact(
    makeSkill({
      id: "lingzhi227/agent-research-skills/figure-generation",
      sourceSlug: "figure-generation",
    }),
    "zh",
  );
  assert.equal(matplotFig.kind, "chart");
  if (matplotFig.kind === "chart") {
    assert.equal(matplotFig.variant, "matplot-grid");
  }

  const lingzhiMatrix = extractSkillArtifact(
    makeSkill({
      id: "lingzhi227/agent-research-skills/data-analysis",
      sourceRepo: "lingzhi227/agent-research-skills",
      sourceSlug: "data-analysis",
    }),
    "zh",
  );
  assert.equal(lingzhiMatrix.kind, "table");

  const tableFromCurated = extractSkillArtifact(
    makeSkill({
      id: "pedrohcgs/claude-code-my-workflow/audit-reproducibility",
      sourceSlug: "audit-reproducibility",
    }),
    "zh",
  );
  assert.equal(tableFromCurated.kind, "table");
  if (tableFromCurated.kind === "table") {
    assert.equal(tableFromCurated.rows[0][3].tone, "pass");
    assert.equal(tableFromCurated.rows[1][3].tone, "warn");
    assert.equal(tableFromCurated.rows[2][3].tone, "fail");
  }

  const dynamicTable = extractSkillArtifact(
    makeSkill({
      id: "org/repo/dynamic-table",
      sourceSlug: "dynamic-table",
      skillMd: [
        "## Audit Summary",
        "",
        "| Check | Reported | Computed | Status |",
        "| --- | --- | --- | --- |",
        "| ATT | 0.12 | 0.12 | PASS |",
        "| SE | 0.04 | 0.09 | FAIL |",
      ].join("\n"),
    }),
    "en",
  );
  assert.equal(dynamicTable.kind, "table");
  if (dynamicTable.kind === "table") {
    assert.equal(dynamicTable.rows[0][3].tone, "pass");
    assert.equal(dynamicTable.rows[1][3].tone, "fail");
  }

  const ignoredJunkTable = extractSkillArtifact(
    makeSkill({
      id: "org/repo/junk-table",
      sourceSlug: "junk-table",
      skillMd: [
        "## Cost Warning",
        "",
        "| What | Approximate cost |",
        "| --- | --- |",
        "| Single task | $0.50 |",
        "| All tasks | $12 |",
      ].join("\n"),
    }),
    "zh",
  );
  assert.equal(ignoredJunkTable.kind, "document");

  const dynamicTree = extractSkillArtifact(
    makeSkill({
      id: "org/repo/dynamic-tree",
      sourceSlug: "dynamic-tree",
      skillMd: [
        "## Output Layout",
        "",
        "```text",
        "project/",
        "├── 01_clean.do   # clean raw survey",
        "├── 02_model.do   # run reghdfe",
        "└── 99_all.do     # master script",
        "```",
      ].join("\n"),
    }),
    "zh",
  );
  assert.equal(dynamicTree.kind, "tree");
  if (dynamicTree.kind === "tree") {
    assert.equal(dynamicTree.title, "project/");
    assert.equal(dynamicTree.lines.length, 3);
    assert.equal(dynamicTree.lines[0].comment, "# clean raw survey");
  }

  // Uncurated skills with code blocks extract an authentic code snippet schematic
  const dynamicCode = extractSkillArtifact(
    makeSkill({
      id: "org/repo/code-heavy",
      sourceSlug: "code-heavy",
      category: "分析",
      skillMd: [
        "## Example",
        "",
        "```stata",
        "reghdfe y treated#post, absorb(id year) vce(cluster id)",
        "esttab using out.tex",
        "```",
      ].join("\n"),
    }),
    "zh",
  );
  assert.equal(dynamicCode.kind, "code");
  if (dynamicCode.kind === "code") {
    assert.equal(dynamicCode.lang, "STATA");
    assert.equal(dynamicCode.fileLabel, "code-heavy.do");
  }

  // Bilingual curation for lingzhi227 & fcakyon
  const lingzhiEnriched = enrichSkillForDisplay(
    makeSkill({
      id: "lingzhi227/agent-research-skills/data-analysis",
      title: "data-analysis",
      sourceRepo: "lingzhi227/agent-research-skills",
      sourceSlug: "data-analysis",
    }),
  );
  assert.equal(lingzhiEnriched.titleZh, "统计分析与四轮审阅");
  assert.match(lingzhiEnriched.descriptionZh || "", /四轮审查/);

  const fcakyonEnriched = enrichSkillForDisplay(
    makeSkill({
      id: "fcakyon/phd-skills/debug",
      title: "debug",
      sourceRepo: "fcakyon/phd-skills",
      sourceSlug: "debug",
    }),
  );
  assert.equal(fcakyonEnriched.titleZh, "GPU 训练故障取证诊断");
});

test("resolveSkillRelativeHref maps sibling skills internally and rules/templates to GitHub blob URLs", () => {
  const ctx = {
    locale: "zh",
    sourceRepo: "pedrohcgs/claude-code-my-workflow",
    sourceUrl:
      "https://raw.githubusercontent.com/pedrohcgs/claude-code-my-workflow/main/.claude/skills/stata-replication/SKILL.md",
    siblingSlugs: ["stata-replication", "data-analysis", "audit-reproducibility"],
  };

  assert.deepEqual(resolveSkillRelativeHref("../data-analysis/SKILL.md", ctx), {
    href: "/skills/pedrohcgs/claude-code-my-workflow/data-analysis",
    internal: true,
  });

  assert.deepEqual(
    resolveSkillRelativeHref("../../rules/stata-code-conventions.md#section-6", ctx),
    {
      href: "https://github.com/pedrohcgs/claude-code-my-workflow/blob/main/.claude/rules/stata-code-conventions.md#section-6",
      internal: false,
    },
  );

  assert.deepEqual(resolveSkillRelativeHref("https://aeadataeditor.github.io/", ctx), {
    href: "https://aeadataeditor.github.io/",
    internal: false,
  });
});

test("sortSkills enforces featured diversity and view/like/newest ordering", () => {
  const items = [
    enrichSkillForDisplay(makeSkill({ id: "repoA/1", sourceRepo: "repo/a", sourceSlug: "audit-reproducibility", viewCount: 2, likeCount: 1, createdAt: "2026-10-01" })),
    enrichSkillForDisplay(makeSkill({ id: "repoA/2", sourceRepo: "repo/a", sourceSlug: "stata-replication", viewCount: 5, likeCount: 0, createdAt: "2026-10-02" })),
    enrichSkillForDisplay(makeSkill({ id: "repoA/3", sourceRepo: "repo/a", sourceSlug: "replication-package", viewCount: 4, likeCount: 0, createdAt: "2026-10-03" })),
    enrichSkillForDisplay(makeSkill({ id: "repoB/1", sourceRepo: "repo/b", sourceSlug: "econ-write", viewCount: 10, likeCount: 3, createdAt: "2026-09-01" })),
    enrichSkillForDisplay(makeSkill({ id: "repoB/2", sourceRepo: "repo/b", sourceSlug: "deep-research", viewCount: 1, likeCount: 0, createdAt: "2026-10-04" })),
    enrichSkillForDisplay(makeSkill({ id: "repoC/1", sourceRepo: "repo/c", sourceSlug: "lit-review", viewCount: 1, likeCount: 0, createdAt: "2026-10-05" })),
  ];

  const featured = sortSkills(items, "featured");
  // No 3 consecutive items in top slots should come from the exact same sourceRepo
  for (let i = 2; i < featured.length; i++) {
    const tripleSame =
      featured[i].sourceRepo === featured[i - 1].sourceRepo &&
      featured[i].sourceRepo === featured[i - 2].sourceRepo;
    assert.equal(tripleSame, false);
  }

  assert.equal(sortSkills(items, "views")[0].id, "repoB/1");
  assert.equal(sortSkills(items, "likes")[0].id, "repoB/1");
  assert.equal(sortSkills(items, "newest")[0].id, "repoC/1");
});

test("formatSkillShowcasePreview never returns empty string and buildSkillInstallAction respects locale", () => {
  const skill = enrichSkillForDisplay(
    makeSkill({
      id: "pedrohcgs/claude-code-my-workflow/lit-review",
      title: "Lit Review",
      titleZh: "结构化文献综述",
      sourceRepo: "pedrohcgs/claude-code-my-workflow",
      sourceSlug: "lit-review",
      installCommand: null,
    }),
  );

  const preview = formatSkillShowcasePreview(skill);
  assert.ok(preview.length > 20);

  const zhAction = buildSkillInstallAction(skill, "zh", "Claude Code");
  assert.equal(zhAction.mode, "prompt");
  assert.match(zhAction.copyText, /结构化文献综述/);

  const enAction = buildSkillInstallAction(skill, "en", "Codex");
  assert.equal(enAction.mode, "prompt");
  assert.match(enAction.copyText, /Please install the "Structured Literature Review"/);
  assert.match(enAction.copyText, /Codex/);

  const zhPromptDirect = buildAgentImportPrompt(skill, "zh", "Cursor");
  assert.match(zhPromptDirect, /Cursor/);

  const cliSkill = enrichSkillForDisplay(
    makeSkill({
      id: "hanlulong/econ-writing-skill/econ-write",
      installCommand: "curl -fsSL https://example.com/install.sh | bash",
    }),
  );
  const cliAction = buildSkillInstallAction(cliSkill, "en");
  assert.equal(cliAction.mode, "command");
  assert.equal(cliAction.copyText, "curl -fsSL https://example.com/install.sh | bash");
});

test("STAGE_SALON_META covers all canonical categories and bespoke curated artifacts resolve cleanly", () => {
  for (const cat of CANONICAL_SKILL_CATEGORIES) {
    const meta = STAGE_SALON_META[cat];
    assert.ok(meta.index.length === 2);
    assert.ok(meta.shortZh.length > 0 && meta.shortEn.length > 0);
    assert.ok(meta.dotColor.startsWith("#"));
  }

  const accounting = extractSkillArtifact(
    makeSkill({
      id: "dylantmoore/stata-skill/stata-accounting-research",
      sourceRepo: "dylantmoore/stata-skill",
      sourceSlug: "stata-accounting-research",
    }),
    "zh",
  );
  assert.equal(accounting.kind, "booktabs");

  const bisect = extractSkillArtifact(
    makeSkill({
      id: "pedrohcgs/claude-code-my-workflow/diagnose",
      sourceSlug: "diagnose",
    }),
    "en",
  );
  assert.equal(bisect.kind, "table");

  const apiFetcher = extractSkillArtifact(
    makeSkill({
      id: "data/api-data-fetcher",
      sourceSlug: "api-data-fetcher",
    }),
    "zh",
  );
  assert.equal(apiFetcher.kind, "code");

  const slides = extractSkillArtifact(
    makeSkill({
      id: "lingzhi227/agent-research-skills/slide-generation",
      sourceSlug: "slide-generation",
    }),
    "zh",
  );
  assert.equal(slides.kind, "slide");

  const excalidraw = extractSkillArtifact(
    makeSkill({
      id: "lingzhi227/agent-research-skills/excalidraw-skill",
      sourceSlug: "excalidraw-skill",
    }),
    "zh",
  );
  assert.equal(excalidraw.kind, "diagram");

  assert.equal(
    isFlagshipSkill({
      id: "pedrohcgs/claude-code-my-workflow/audit-reproducibility",
      likeCount: 0,
    }),
    true,
  );
  assert.equal(
    isFlagshipSkill({ id: "someone/other-repo/ordinary-skill", likeCount: 0 }),
    false,
  );
  assert.equal(
    formatSkillRuntimeSummary(["Claude Code", "Codex", "Stata"]),
    "Claude Code · Stata",
  );
  assert.equal(
    formatSkillRuntimeSummary(["Claude Code", "Codex"]),
    "Claude Code · Codex",
  );
});

test("audit fixes: curated zh/en copy overrides raw machine translation, strips agent trigger tails, and fixes stage eyebrows", () => {
  const releasePrep = enrichSkillForDisplay(
    makeSkill({
      id: "fcakyon/phd-skills/research-publishing",
      title: "research-publishing",
      sourceRepo: "fcakyon/phd-skills",
      sourceSlug: "research-publishing",
      category: "投稿",
      subcategory: "投稿指南",
    }),
  );
  assert.equal(releasePrep.titleZh, "论文代码开源发布整理");
  assert.equal(releasePrep.title, "Research Code Release Prep");
  assert.equal(releasePrep.subcategory, "复现包");
  assert.doesNotMatch(releasePrep.descriptionZh || "", /投稿信|Cover Letter/);
  assert.doesNotMatch(releasePrep.description || "", /cover letters/i);

  const paperWriter = enrichSkillForDisplay(
    makeSkill({
      id: "writing/academic-paper-writer",
      title: "Academic Paper Writing",
      titleZh: "经济学学术论文写作",
      descriptionZh:
        "帮助撰写、结构与润色经济学实证论文，采用 IMRAD 结构、清晰的因果语言与期刊 ready 的各章节写作。",
      sourceRepo: "meleantonio/awesome-econ-ai-stuff",
      category: "写作",
      subcategory: "起草",
    }),
  );
  assert.equal(paperWriter.title, "Empirical Economics Paper Writing");
  assert.doesNotMatch(paperWriter.descriptionZh || "", /期刊 ready|帮助撰写、结构/);
  assert.match(paperWriter.descriptionZh || "", /IMRAD 结构/);

  const ajs = enrichSkillForDisplay(
    makeSkill({
      id: "brycewang-stanford/Awesome-Journal-Skills",
      title: "Awesome Journal Skills",
      descriptionZh:
        "按期刊组织的 Claude Code/Codex 技能包索引，覆盖 744 本期刊与会议（300 个 pack、4166 个 skill）——包括 AER、QJE、Econometrica、《经济研究》《管理世界》等经济学主力刊物。每个 pack 单独编码一本期刊的编委偏好、格式红线、识别标准与审稿文化，覆盖选题、识别策略、表格图件、投稿与审稿回复全流程。由斯坦福 REAP 实证方法论团队（CoPaper.AI）维护，MIT 许可。",
      sourceRepo: "brycewang-stanford/Awesome-Journal-Skills",
      category: "综合",
      subcategory: "研究流程",
    }),
  );
  assert.ok((ajs.descriptionZh || "").length < 65);
  assert.match(ajs.descriptionZh || "", /选刊阶梯与全流程自检/);

  const taxonomyChecks: Array<{
    id: string;
    rawCat: string;
    rawSub: string;
    expectedCat: string;
    expectedSub: string;
    expectedStage: string;
  }> = [
    {
      id: "pedrohcgs/claude-code-my-workflow/diagnose",
      rawCat: "数据",
      rawSub: "清洗",
      expectedCat: "分析",
      expectedSub: "编程",
      expectedStage: "实证分析",
    },
    {
      id: "fcakyon/phd-skills/launch",
      rawCat: "选题",
      rawSub: "研究规划",
      expectedCat: "分析",
      expectedSub: "编程",
      expectedStage: "实证分析",
    },
    {
      id: "fcakyon/phd-skills/reproduce",
      rawCat: "分析",
      rawSub: "因果推断",
      expectedCat: "分析",
      expectedSub: "编程",
      expectedStage: "实证分析",
    },
    {
      id: "lingzhi227/agent-research-skills/backward-traceability",
      rawCat: "分析",
      rawSub: "因果推断",
      expectedCat: "投稿",
      expectedSub: "复现审计",
      expectedStage: "投稿与审稿",
    },
    {
      id: "fcakyon/phd-skills/paper-verification",
      rawCat: "投稿",
      rawSub: "审稿回复",
      expectedCat: "投稿",
      expectedSub: "复现审计",
      expectedStage: "投稿与审稿",
    },
    {
      id: "pedrohcgs/claude-code-my-workflow/replication-package",
      rawCat: "投稿",
      rawSub: "投稿指南",
      expectedCat: "投稿",
      expectedSub: "复现包",
      expectedStage: "投稿与审稿",
    },
    {
      id: "lingzhi227/agent-research-skills/atomic-decomposition",
      rawCat: "选题",
      rawSub: "选题评估",
      expectedCat: "理论",
      expectedSub: "理论建模",
      expectedStage: "理论与结构",
    },
    {
      id: "lingzhi227/agent-research-skills/math-reasoning",
      rawCat: "分析",
      rawSub: "计量",
      expectedCat: "理论",
      expectedSub: "数理证明",
      expectedStage: "理论与结构",
    },
    {
      id: "lingzhi227/agent-research-skills/table-generation",
      rawCat: "分析",
      rawSub: "三线表",
      expectedCat: "展示",
      expectedSub: "三线表",
      expectedStage: "写作",
    },
  ];

  for (const tc of taxonomyChecks) {
    const res = enrichSkillForDisplay(
      makeSkill({
        id: tc.id,
        category: tc.rawCat,
        subcategory: tc.rawSub,
      }),
    );
    assert.equal(res.category, tc.expectedCat, `category mismatch for ${tc.id}`);
    assert.equal(res.subcategory, tc.expectedSub, `subcategory mismatch for ${tc.id}`);
    assert.equal(
      mapToResearchStage(res.category, res.subcategory),
      tc.expectedStage,
      `stage mismatch for ${tc.id}`,
    );
  }

  const triggerStripped = enrichSkillForDisplay(
    makeSkill({
      id: "custom/repo/trigger-tail-skill",
      title: "trigger-tail-skill",
      description:
        'Structured literature search + synthesis with citation extraction. Use when user says "find papers on X", "do a lit review". Uses WebSearch/WebFetch.',
    }),
  );
  assert.equal(
    triggerStripped.description,
    "Structured literature search + synthesis with citation extraction.",
  );
});

test("buildAgentImportPrompt generates Agent-ready prompts with universal fallback", () => {
  const githubSkill = enrichSkillForDisplay(
    makeSkill({
      id: "dylantmoore/stata-skill/stata",
      title: "stata",
      sourceRepo: "dylantmoore/stata-skill",
      sourceSlug: "stata",
      sourceUrl:
        "https://raw.githubusercontent.com/dylantmoore/stata-skill/main/skills/stata/SKILL.md",
      installCommand: "npx skills add dylantmoore/stata-skill --skill stata",
    }),
  );

  const universalZh = buildAgentImportPrompt(githubSkill, "zh");
  assert.match(universalZh, /当前 AI Agent（如 Claude Code \/ Codex \/ Cursor）/);
  assert.match(universalZh, /https:\/\/github\.com\/dylantmoore\/stata-skill/);
  assert.match(universalZh, /SKILL\.md/);
  assert.match(universalZh, /npx skills add dylantmoore\/stata-skill --skill stata/);

  const explicitSidebarZh = buildAgentImportPrompt(githubSkill, "zh", "Cursor");
  assert.match(explicitSidebarZh, /Cursor/);
  assert.doesNotMatch(explicitSidebarZh, /当前 AI Agent/);

  const universalEn = buildAgentImportPrompt(githubSkill, "en");
  assert.match(universalEn, /your AI coding agent \(e\.g\., Claude Code, Codex, or Cursor\)/);
  assert.match(universalEn, /Official install command:/);

  const builtinSkill = enrichSkillForDisplay(
    makeSkill({
      id: "analysis/r-econometrics",
      title: "r-econometrics",
      titleZh: "R 计量实证工作流",
      sourceRepo: null,
      sourceUrl: null,
      skillMd: "# R Econometrics\n\nUse fixest::feols for panel TWFE.",
    }),
  );
  const builtinZh = buildAgentImportPrompt(builtinSkill, "zh");
  assert.match(builtinZh, /https:\/\/econagora\.com\/zh\/skills\/analysis\/r-econometrics/);
  assert.match(builtinZh, /```markdown\n# R Econometrics/);
});

test("extractSkillArtifact avoids raw JSON code blocks for both curated and dynamic skills", () => {
  const ideaArt = extractSkillArtifact(
    makeSkill({
      id: "lingzhi227/agent-research-skills/idea-generation",
      sourceSlug: "idea-generation",
    }),
    "zh",
  );
  assert.equal(ideaArt.kind, "table");

  const planArt = extractSkillArtifact(
    makeSkill({
      id: "lingzhi227/agent-research-skills/research-planning",
      sourceSlug: "research-planning",
    }),
    "zh",
  );
  assert.equal(planArt.kind, "diagram");

  const jsonOnlySkill = extractSkillArtifact(
    makeSkill({
      id: "org/repo/json-only-skill",
      sourceSlug: "json-only-skill",
      category: "选题",
      subcategory: "选题评估",
      skillMd: [
        "## Output Schema",
        "",
        "```json",
        '{ "hypothesis": "Minimum wage increases automation", "score": 8.7 }',
        "```",
      ].join("\n"),
    }),
    "zh",
  );
  assert.equal(jsonOnlySkill.kind, "document");
});

test("resolveSkillPrimaryBrand maps single-tool stacks accurately and leaves multi-language or general skills unbadged", () => {
  assert.equal(resolveSkillPrimaryBrand({ id: "dylantmoore/stata-skill/stata" }), "stata");
  assert.equal(resolveSkillPrimaryBrand({ id: "pedrohcgs/claude-code-my-workflow/data-analysis" }), "r");
  assert.equal(resolveSkillPrimaryBrand({ id: "pedrohcgs/claude-code-my-workflow/simulation-study" }), "r");
  assert.equal(resolveSkillPrimaryBrand({ id: "analysis/python-panel-data" }), "python");
  assert.equal(resolveSkillPrimaryBrand({ id: "lingzhi227/agent-research-skills/table-generation" }), "latex");
  assert.equal(resolveSkillPrimaryBrand({ id: "fcakyon/phd-skills/reproduce" }), "arxiv");
  assert.equal(resolveSkillPrimaryBrand({ id: "lingzhi227/agent-research-skills/excalidraw-skill" }), "excalidraw");
  assert.equal(resolveSkillPrimaryBrand({ id: "lingzhi227/agent-research-skills/github-research" }), "github");
  assert.equal(resolveSkillPrimaryBrand({ id: "pedrohcgs/claude-code-my-workflow/power-analysis" }), null);
  assert.equal(resolveSkillPrimaryBrand({ id: "pedrohcgs/claude-code-my-workflow/differential-audit" }), null);
  assert.equal(resolveSkillPrimaryBrand({ id: "data/stata-data-cleaning" }), null);
  assert.equal(resolveSkillPrimaryBrand({ id: "hanlulong/econ-writing-skill/econ-write" }), null);
  assert.equal(resolveSkillPrimaryBrand({ id: "lingzhi227/agent-research-skills/deep-research" }), null);
  assert.equal(resolveSkillPrimaryBrand({ id: "pedrohcgs/claude-code-my-workflow/replication-package" }), null);
  assert.equal(
    resolveSkillPrimaryBrand({
      id: "custom/repo/multi-lang-skill",
      platforms: ["Claude Code", "Stata", "R", "Python"],
    }),
    null,
  );
});

test("curated theory, structural, DSGE, and frontier workflows enrich cleanly with 7-stage mapping", () => {
  const rows = JSON.parse(
    readFileSync(
      resolve(process.cwd(), "src/data/curated-theory-skills.json"),
      "utf8",
    ),
  ) as Array<Record<string, any>>;

  assert.equal(rows.length, 24);

  const expectedStageById: Record<string, string> = {
    "James-Traina/compound-science/structural-modeling": "理论与结构",
    "James-Traina/compound-science/game-theory": "理论与结构",
    "James-Traina/compound-science/identification-proofs": "理论与结构",
    "James-Traina/compound-science/bayesian-estimation": "理论与结构",
    "EconSolider/dynare-copilot/dynare-copilot": "理论与结构",
    "meleantonio/awesome-econ-ai-stuff/latex-econ-model": "理论与结构",
    "meleantonio/awesome-econ-ai-stuff/general-equilibrium-model-builder": "理论与结构",
    "scunning1975/MixtapeTools/referee2": "投稿与审稿",
    "scunning1975/MixtapeTools/blindspot": "实证分析",
    "scunning1975/MixtapeTools/bibcheck": "文献",
    "scunning1975/MixtapeTools/beautiful_deck": "写作",
    "claesbackman/AI-research-feedback/review-paper": "投稿与审稿",
    "claesbackman/AI-research-feedback/review-pap": "选题",
    "claesbackman/AI-research-feedback/review-grant": "选题",
    "claesbackman/AI-research-feedback/review-paper-code": "投稿与审稿",
    "chrisblattman/claudeblattman/research-council": "文献",
    "chrisblattman/claudeblattman/proposal-write": "选题",
    "worldbank/wb-reproducible-research-repository/wb-reproducibility-package": "投稿与审稿",
    "hanlulong/econ-paper-review-skill/econ-review": "投稿与审稿",
    "hanlulong/econ-slides-skill/econ-slides": "写作",
    "econagora/econ-frontier-workflows/theory-model-sketching": "理论与结构",
    "econagora/econ-frontier-workflows/prover-verifier-judge": "理论与结构",
    "econagora/econ-frontier-workflows/duckdb-microdata-panel": "数据",
    "econagora/econ-frontier-workflows/cross-artifact-referee-audit": "投稿与审稿",
  };

  const latexBrandedIds = new Set([
    "meleantonio/awesome-econ-ai-stuff/latex-econ-model",
    "scunning1975/MixtapeTools/bibcheck",
    "scunning1975/MixtapeTools/beautiful_deck",
    "hanlulong/econ-slides-skill/econ-slides",
  ]);

  for (const row of rows) {
    const input = makeSkill({
      id: row._id,
      title: row.title,
      titleZh: row.title_zh,
      description: row.description,
      descriptionZh: row.description_zh,
      category: row.category,
      subcategory: row.subcategory,
      tags: row.tags,
      skillMd: row.skill_md,
      workflowStage: row.workflow_stage,
      platform: row.platform,
      sourceRepo: row.source_repo,
      sourceSlug: row.source_slug,
      sourceUrl: row.source_url,
      installCommand: row.install_command,
    });

    const enriched = enrichSkillForDisplay(input, 4);
    assert.equal(
      mapToResearchStage(enriched.category, enriched.subcategory),
      expectedStageById[row._id],
      `unexpected stage for ${row._id}`,
    );

    const artifact = extractSkillArtifact(enriched, "zh");
    assert.ok(artifact.kind !== "document" || artifact.variant !== "memo" || row._id === "chrisblattman/claudeblattman/proposal-write", `expected bespoke artifact for ${row._id}`);
    if (artifact.kind === "code") {
      assert.notEqual(artifact.lang.toUpperCase(), "JSON");
    }

    assert.equal(
      resolveSkillPrimaryBrand({
        id: enriched.id,
        title: enriched.titleZh || enriched.title,
        platforms: enriched.platforms,
        tags: enriched.tags,
        subcategory: enriched.subcategory,
      }),
      latexBrandedIds.has(row._id) ? "latex" : null,
      `unexpected single-language icon for ${row._id}`,
    );

    if (String(row.source_repo).startsWith("econagora/")) {
      const promptZh = buildAgentImportPrompt(enriched, "zh");
      assert.doesNotMatch(promptZh, /https:\/\/github\.com\/econagora/);
      assert.match(promptZh, /```markdown\n/);
      assert.match(promptZh, new RegExp(row.skill_md.slice(0, 32).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
    }
  }
});

test("all 17 curated skill suites provide scholar affiliations, suite workflow summaries, and valid suite install prompts", () => {
  const entries = Object.entries(SKILL_PACK_REGISTRY);
  assert.equal(entries.length, 17);

  for (const [repo, pack] of entries) {
    assert.ok(pack.affiliationZh && pack.affiliationZh.length >= 6, `missing affiliationZh for ${repo}`);
    assert.ok(pack.affiliationEn && pack.affiliationEn.length >= 6, `missing affiliationEn for ${repo}`);
    assert.ok(pack.summaryZh && pack.summaryZh.length >= 25, `missing summaryZh for ${repo}`);
    assert.ok(pack.summaryEn && pack.summaryEn.length >= 25, `missing summaryEn for ${repo}`);

    const zhSuitePrompt = buildSuiteAgentImportPrompt(repo, pack, "zh");
    if (repo.startsWith("econagora/")) {
      assert.equal(zhSuitePrompt, null);
      assert.ok(pack.referenceUrl?.startsWith("https://"));
    } else {
      assert.ok(zhSuitePrompt && zhSuitePrompt.includes(`https://github.com/${repo}`));
    }
  }
});
