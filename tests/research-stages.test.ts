import assert from "node:assert/strict";
import { test } from "node:test";
import {
  expandSearchSynonyms,
  extractPromptVariables,
  interpolatePromptVariables,
  mapToResearchStage,
  matchesStageFilter,
  RESEARCH_STAGE_KEYS,
  resolveStageFilter,
} from "../src/lib/research-stages";

test("mapToResearchStage and matchesStageFilter normalize categories into 7 stages", () => {
  assert.equal(RESEARCH_STAGE_KEYS.length, 7);
  assert.equal(mapToResearchStage("选题", "研究规划"), "选题");
  assert.equal(mapToResearchStage("文献", "检索"), "文献");
  assert.equal(mapToResearchStage("综述", "文献综述"), "文献");
  assert.equal(mapToResearchStage("理论", "结构估计"), "理论与结构");
  assert.equal(mapToResearchStage("分析", "DSGE"), "理论与结构");
  assert.equal(mapToResearchStage("数据", "清洗"), "数据");
  assert.equal(mapToResearchStage("分析", "Stata"), "实证分析");
  assert.equal(mapToResearchStage("展示", "幻灯片"), "写作");
  assert.equal(mapToResearchStage("写作", "论文润色"), "写作");
  assert.equal(mapToResearchStage("投稿", "审稿回复"), "投稿与审稿");
  assert.equal(mapToResearchStage("综合", "研究流程"), "投稿与审稿");

  assert.equal(resolveStageFilter("structural"), "理论与结构");
  assert.equal(resolveStageFilter("03"), "理论与结构");
  assert.equal(resolveStageFilter("05"), "实证分析");
  assert.equal(resolveStageFilter("分析"), "实证分析");
  assert.equal(resolveStageFilter("展示"), "写作");
  assert.equal(resolveStageFilter("投稿"), "投稿与审稿");
  assert.equal(resolveStageFilter("literature"), "文献");
  assert.equal(matchesStageFilter("理论", "宏观DSGE", "理论与结构"), true);
  assert.equal(matchesStageFilter("展示", "幻灯片", "写作"), true);
  assert.equal(matchesStageFilter("分析", "计量", "实证分析"), true);
  assert.equal(matchesStageFilter("数据", "API", "实证分析"), false);
});

test("extractPromptVariables and interpolatePromptVariables extract placeholders safely", () => {
  const tpl =
    "你是{{目标期刊}}的审稿人。研究问题：{{研究问题}}；方法：{{研究问题}}；样本【数据来源】；公式 \\frac{{1}}{{2}}。";
  const vars = extractPromptVariables(tpl);
  assert.deepEqual(vars, ["目标期刊", "研究问题", "数据来源"]);

  const out = interpolatePromptVariables(tpl, {
    目标期刊: "AER",
    研究问题: "最低工资对就业的影响",
  });
  assert.ok(out.includes("你是AER的审稿人"));
  assert.ok(out.includes("方法：最低工资对就业的影响"));
  assert.ok(out.includes("【数据来源】"));
  assert.ok(out.includes("\\frac{{1}}{{2}}"));
});

test("expandSearchSynonyms expands Chinese and English econometrics terms", () => {
  const didTerms = expandSearchSynonyms("双重差分");
  assert.ok(didTerms.some((term) => term.toLowerCase() === "did"));
  assert.ok(didTerms.includes("双重差分"));

  const rrTerms = expandSearchSynonyms("返修");
  assert.ok(rrTerms.includes("referee"));
  assert.ok(rrTerms.includes("rebuttal"));

  const plainTerms = expandSearchSynonyms("macro");
  assert.ok(plainTerms.includes("macro"));

  const structuralTerms = expandSearchSynonyms("结构模型");
  assert.ok(structuralTerms.some((term) => term.toLowerCase() === "blp"));

  const dsgeTerms = expandSearchSynonyms("dsge");
  assert.ok(dsgeTerms.some((term) => term.toLowerCase() === "dynare"));
});
