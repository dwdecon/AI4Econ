"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Bot,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  Eye,
  Layers,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { getSessionUser, db } from "@/lib/cloudbase";
import LikeButton from "@/components/shared/LikeButton";
import TagBadge from "@/components/shared/TagBadge";
import { useToast } from "@/components/ui/toast";
import type { Skill } from "@/lib/skills";
import { SHOW_ENGAGEMENT_COUNTS } from "@/lib/research-stages";
import { recordBrowseHistory } from "@/components/account/LikesAndHistorySection";
import {
  buildAgentImportPrompt,
  enrichSkillForDisplay,
  getCategoryDisplayLabel,
  getSkillDownloadUrl,
  getSkillPackInfo,
  localizeSubcategory,
} from "@/lib/skill-presenters";

const AGENT_OPTIONS = [
  "Claude Code",
  "Codex",
  "Gemini CLI",
  "Cline",
  "VS Code",
  "Antigravity",
  "Cursor",
  "Windsurf",
  "GitHub Copilot",
  "RooCode",
  "Kiro",
  "Trae",
  "Qwen Code",
  "Aider",
  "OpenCode",
];

const i18n = {
  zh: {
    about: "关于",
    stats: "统计",
    lastUpdated: "最后更新",
    category: "研究阶段",
    suite: "所属套件",
    tags: "标签",
    workflowStage: "工作流阶段",
    sourceRepo: "源仓库",
    methodSource: "方法论来源",
    platform: "平台与工具栈",
    importSkill: "导入至 Agent",
    agentLabel: "选择 Agent",
    copyImportPrompt: "复制 Agent 导入提示词",
    copiedImportPrompt: "已复制，发给你的 Agent",
    viewSource: "查看源文件",
    views: "浏览",
    likes: "点赞",
  },
  en: {
    about: "About",
    stats: "Statistics",
    lastUpdated: "Last updated",
    category: "Research Stage",
    suite: "Suite",
    tags: "Tags",
    workflowStage: "Workflow Stage",
    sourceRepo: "Source Repository",
    methodSource: "Methodology Source",
    platform: "Platforms & Stack",
    importSkill: "Import to Agent",
    agentLabel: "Choose Agent",
    copyImportPrompt: "Copy agent import prompt",
    copiedImportPrompt: "Copied for your Agent",
    viewSource: "View source file",
    views: "Views",
    likes: "Likes",
  },
} as const;

interface SkillSidebarProps {
  skill: Skill;
  locale: string;
  trackView?: boolean;
  hideAbout?: boolean;
  className?: string;
}

function fallbackCopyText(text: string) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "absolute";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  document.body.removeChild(textarea);
}

async function copyToClipboard(text: string) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      fallbackCopyText(text);
    }
  } catch {
    fallbackCopyText(text);
  }
}

export default function SkillSidebar({
  skill,
  locale,
  trackView = true,
  hideAbout = false,
  className,
}: SkillSidebarProps) {
  const t = i18n[locale as keyof typeof i18n] || i18n.zh;
  const { showToast } = useToast();
  const enriched = useMemo(
    () => enrichSkillForDisplay(skill, skill.packCount ?? 0),
    [skill],
  );

  const [liked, setLiked] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState(AGENT_OPTIONS[0]);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const viewTracked = useRef(false);
  const promptTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchLikeStatus() {
      const sessionUser = await getSessionUser();
      if (cancelled) return;

      if (sessionUser) {
        const { data } = await db
          .from("user_like")
          .select("_id")
          .eq("user_id", sessionUser.id)
          .eq("target_type", "SKILL")
          .eq("target_id", skill.id)
          .single();

        if (!cancelled) setLiked(Boolean(data));
      }
    }

    fetchLikeStatus();
    return () => {
      cancelled = true;
    };
  }, [skill.id]);

  useEffect(() => {
    if (!trackView) return;
    recordBrowseHistory({
      targetType: "SKILL",
      targetId: skill.id,
      title: enriched.titleZh && locale === "zh" ? enriched.titleZh : enriched.title,
      category: enriched.category,
    });
  }, [trackView, skill.id, enriched.title, enriched.titleZh, enriched.category, locale]);

  useEffect(() => {
    return () => {
      if (promptTimerRef.current) clearTimeout(promptTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!dropdownOpen) return;
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [dropdownOpen]);

  useEffect(() => {
    if (!trackView || viewTracked.current) return;
    viewTracked.current = true;
    fetch(`/api/skills/${skill.id}/view`, { method: "POST" }).catch(() => {});
  }, [trackView, skill.id]);

  const downloadUrl = getSkillDownloadUrl(enriched);
  const showImportCard = Boolean(
    downloadUrl || enriched.sourceRepo || enriched.effectiveInstallCommand,
  );

  async function handleCopyImportPrompt() {
    if (!showImportCard) return;
    const prompt = buildAgentImportPrompt(enriched, locale, selectedAgent);
    await copyToClipboard(prompt);
    setCopiedPrompt(true);
    showToast(t.copiedImportPrompt);
    if (promptTimerRef.current) clearTimeout(promptTimerRef.current);
    promptTimerRef.current = setTimeout(() => setCopiedPrompt(false), 1800);
  }

  const formattedDate = enriched.createdAt
    ? new Date(enriched.createdAt).toLocaleDateString(
        locale === "en" ? "en-US" : "zh-CN",
        { year: "numeric", month: "short", day: "numeric" },
      )
    : "—";

  const stageLabel = getCategoryDisplayLabel(enriched.category, locale);
  const subLabel = localizeSubcategory(enriched.subcategory, locale);
  const packInfo = getSkillPackInfo(enriched.sourceRepo);
  const packLabel =
    locale === "en" ? enriched.packLabelEn : enriched.packLabelZh;
  const packAffiliation =
    locale === "en"
      ? packInfo?.affiliationEn || packInfo?.authorName
      : packInfo?.affiliationZh || packInfo?.authorName;
  const packSummary =
    locale === "en" ? packInfo?.summaryEn : packInfo?.summaryZh;

  return (
    <aside
      className={
        className ??
        "flex w-full flex-col gap-4 lg:w-[280px] lg:shrink-0 lg:self-start lg:sticky lg:top-24"
      }
    >
      {/* Agent import prompt */}
      {showImportCard && (
        <div className="rounded-[14px] border border-[var(--border)] bg-[var(--card)] p-4 shadow-[0_1px_0_rgba(0,0,0,0.04)]">
          <label className="mb-3 flex items-center gap-2 text-sm font-semibold text-[var(--color-text-primary)]">
            <Bot className="h-4 w-4 text-[var(--skill-accent)]" />
            {t.importSkill}
          </label>
          <div ref={dropdownRef} className="relative mb-2">
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-label={t.agentLabel}
              className="flex w-full items-center justify-between rounded-xl border border-[var(--skill-border)] bg-[var(--skill-stage-bg)]/50 px-3.5 py-2 text-[13px] text-[var(--color-text-primary)] transition-colors hover:border-[var(--skill-border-strong)] cursor-pointer"
            >
              <span>{selectedAgent}</span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 transition-transform ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {dropdownOpen && (
              <ul className="absolute z-10 mt-1 max-h-48 w-full overflow-y-auto rounded-xl border border-[var(--skill-border)] bg-[var(--card)] py-1 shadow-lg">
                {AGENT_OPTIONS.map((agent) => {
                  const isActive = agent === selectedAgent;
                  return (
                    <li key={agent}>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedAgent(agent);
                          setCopiedPrompt(false);
                          setDropdownOpen(false);
                        }}
                        className={`flex w-full items-center rounded-lg px-3.5 py-1.5 text-[13px] transition-colors cursor-pointer ${
                          isActive
                            ? "bg-[#171717] font-medium text-[#fafaf8]"
                            : "text-[var(--color-text-secondary)] hover:bg-[var(--skill-pill-bg)] hover:text-[var(--color-text-primary)]"
                        }`}
                      >
                        {agent}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
          <button
            type="button"
            onClick={handleCopyImportPrompt}
            className={`flex w-full items-center justify-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer ${
              copiedPrompt
                ? "bg-emerald-600 text-white"
                : "bg-[var(--skill-pill-bg)] text-[var(--color-text-primary)] hover:bg-[#171717] hover:text-[#fafaf8]"
            }`}
          >
            {copiedPrompt ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            <span>
              {copiedPrompt ? t.copiedImportPrompt : t.copyImportPrompt}
            </span>
          </button>
        </div>
      )}

      {/* Suite context micro-card (Position 2A: scholar/affiliation + suite workflow logic) */}
      {!hideAbout && enriched.sourceRepo && packLabel && (
        <div className="rounded-[14px] border border-[var(--border)] bg-[var(--card)] p-4 shadow-[0_1px_0_rgba(0,0,0,0.04)]">
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-text-primary)]">
              <Layers className="h-3.5 w-3.5 text-[var(--brand)]" />
              <span>{t.suite}</span>
            </span>
            {enriched.packCount > 1 && (
              <span className="rounded-full bg-black/[0.045] px-2 py-0.5 font-mono text-[10.5px] text-[var(--color-text-secondary)] tabular-nums">
                {locale === "en"
                  ? `${enriched.packCount} skills`
                  : `共 ${enriched.packCount} 个`}
              </span>
            )}
          </div>

          <Link
            href={`/skills?repo=${encodeURIComponent(enriched.sourceRepo)}`}
            className="block text-[13.5px] font-semibold leading-snug text-[var(--brand)] hover:underline"
          >
            {packLabel}
          </Link>

          {packAffiliation && (
            <p className="mt-1 text-[11.5px] font-medium leading-snug text-[var(--color-text-secondary)]">
              {packAffiliation}
            </p>
          )}

          {packSummary && (
            <p className="mt-2 text-[12px] leading-[1.6] text-[#4a4741]">
              {packSummary}
            </p>
          )}

          <Link
            href={`/skills?repo=${encodeURIComponent(enriched.sourceRepo)}`}
            className="mt-2.5 inline-flex items-center gap-1 text-[11.5px] font-medium text-[var(--brand)] transition-opacity hover:opacity-80"
          >
            <span>
              {enriched.packCount > 1
                ? locale === "en"
                  ? `Explore all ${enriched.packCount} skills →`
                  : `查看套件内全部 ${enriched.packCount} 个技能 →`
                : locale === "en"
                  ? "View suite in library →"
                  : "在技能库查看该套件 →"}
            </span>
          </Link>
        </div>
      )}

      {/* About card (desktop only when hideAbout is set) */}
      {!hideAbout && (
        <div className="rounded-[14px] border border-[var(--border)] bg-[var(--card)] p-4 shadow-[0_1px_0_rgba(0,0,0,0.04)]">
          <h3 className="mb-3 text-sm font-semibold text-[var(--color-text-primary)]">
            {t.about}
          </h3>
          <dl className="flex flex-col gap-3 text-sm">
            <div>
              <dt className="mb-1 text-xs text-[var(--color-text-secondary)]">
                {t.category}
              </dt>
              <dd className="flex flex-wrap items-center gap-1.5">
                <Link
                  href={`/skills?category=${encodeURIComponent(enriched.category)}`}
                  className="font-mono text-xs text-[var(--skill-accent)] hover:underline"
                >
                  {stageLabel}
                </Link>
                {subLabel && (
                  <Link
                    href={`/skills?category=${encodeURIComponent(enriched.category)}&subcategory=${encodeURIComponent(enriched.subcategory)}`}
                    className="font-mono text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:underline"
                  >
                    / {subLabel}
                  </Link>
                )}
              </dd>
            </div>

            {enriched.platforms.length > 0 && (
              <div>
                <dt className="mb-1 text-xs text-[var(--color-text-secondary)]">
                  {t.platform}
                </dt>
                <dd className="flex flex-wrap gap-1.5">
                  {enriched.platforms.map((p) => (
                    <Link
                      key={p}
                      href={`/skills?platform=${encodeURIComponent(p.toLowerCase().replace(/\s+/g, "-"))}`}
                      className="rounded-md bg-[var(--skill-pill-bg)] px-2 py-0.5 font-mono text-[11px] text-[var(--color-text-secondary)] transition hover:text-[var(--color-text-primary)]"
                    >
                      {p}
                    </Link>
                  ))}
                </dd>
              </div>
            )}

            {enriched.tags.length > 0 && (
              <div>
                <dt className="mb-1 text-xs text-[var(--color-text-secondary)]">
                  {t.tags}
                </dt>
                <dd className="flex flex-wrap gap-1">
                  {enriched.tags.slice(0, 6).map((tag) => (
                    <TagBadge key={tag} tag={tag} />
                  ))}
                </dd>
              </div>
            )}

            {enriched.sourceRepo && (
              <div>
                <dt className="mb-1 text-xs text-[var(--color-text-secondary)]">
                  {enriched.sourceRepo.startsWith("econagora/")
                    ? t.methodSource
                    : t.sourceRepo}
                </dt>
                <dd className="space-y-1.5">
                  {enriched.sourceRepo.startsWith("econagora/") ? (
                    <>
                      <p className="text-xs leading-relaxed text-[var(--color-text-primary)]">
                        {enriched.author.name}
                      </p>
                      {downloadUrl && (
                        <a
                          href={downloadUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-[var(--skill-accent)] underline underline-offset-2 transition-opacity hover:opacity-80"
                        >
                          <ExternalLink className="h-3 w-3 shrink-0" />
                          <span>{t.viewSource}</span>
                        </a>
                      )}
                    </>
                  ) : (
                    <>
                      <a
                        href={`https://github.com/${enriched.sourceRepo}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block break-all font-mono text-xs text-[var(--skill-accent)] underline underline-offset-2 transition-opacity hover:opacity-80"
                      >
                        {enriched.sourceRepo}
                      </a>
                      {downloadUrl && (
                        <a
                          href={downloadUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-[var(--color-text-secondary)] transition hover:text-[var(--color-text-primary)]"
                        >
                          <ExternalLink className="h-3 w-3" />
                          <span>{t.viewSource}</span>
                        </a>
                      )}
                    </>
                  )}
                </dd>
              </div>
            )}

            <div>
              <dt className="mb-1 text-xs text-[var(--color-text-secondary)]">
                {t.lastUpdated}
              </dt>
              <dd className="text-xs text-[var(--color-text-primary)]">
                {formattedDate}
              </dd>
            </div>
          </dl>
        </div>
      )}

      {/* Stats card */}
      {SHOW_ENGAGEMENT_COUNTS && (
        <div className="rounded-[14px] border border-[var(--border)] bg-[var(--card)] p-4 shadow-[0_1px_0_rgba(0,0,0,0.04)]">
          <h3 className="mb-3 text-sm font-semibold text-[var(--color-text-primary)]">
            {t.stats}
          </h3>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
              <Eye className="h-4 w-4 shrink-0" />
              <span>{t.views}</span>
              <span className="ml-auto font-medium text-[var(--color-text-primary)]">
                {(enriched.viewCount ?? 0).toLocaleString()}
              </span>
            </div>
            <LikeButton
              targetType="SKILL"
              targetId={skill.id}
              likeCount={enriched.likeCount ?? 0}
              liked={liked}
              variant="star"
            />
          </div>
        </div>
      )}
    </aside>
  );
}
