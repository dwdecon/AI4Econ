"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { ArrowUpRight } from "lucide-react";
import {
  getResearchStageLabel,
  RESEARCH_STAGE_MAP,
  type ResearchStageKey,
} from "@/lib/research-stages";
import type { SkillArtifactPreview } from "@/lib/skill-presenters";
import { FrameFooter } from "@/components/ui/frame";
import {
  SKILL_BRAND_META,
  SkillBrandIcon,
  resolveSkillPrimaryBrand,
  type SkillBrandKey,
} from "@/components/skills/SkillBrandIcon";
import CopyButton from "./CopyButton";
import InstallButton from "./InstallButton";
import ToolCover from "./ToolCover";
import { SkillArtifactPlateBody } from "./plates/SchematicStage";

export interface ToolCardItem {
  id: string;
  href: string;
  kind: "prompt" | "skill" | "tool";
  title: string;
  englishSubtitle?: string | null;
  description: string;
  stage: ResearchStageKey;
  subcategoryLabel?: string | null;
  sourceLabel?: string | null;
  featured?: boolean;
  platforms?: string[];
  primaryBrand?: SkillBrandKey | null;
  curatedArtifact?: SkillArtifactPreview | null;
  installCommand?: string | null;
  copyText?: string | null;
  externalUrl?: string | null;
}

const STAGE_SKILL_PALETTE: Record<
  ResearchStageKey,
  { dot: string; fg: string; plateBg: string; shortEn: string }
> = {
  选题: {
    dot: "#B07D3A",
    fg: "#6B522B",
    plateBg: "#F3EFE6",
    shortEn: "Topic",
  },
  文献: {
    dot: "#4D7A58",
    fg: "#334F3A",
    plateBg: "#EEF2EC",
    shortEn: "Literature",
  },
  理论与结构: {
    dot: "#5B4B8A",
    fg: "#3F3363",
    plateBg: "#EFECF6",
    shortEn: "Theory & Structural",
  },
  数据: {
    dot: "#436B95",
    fg: "#2C4663",
    plateBg: "#EDF1F5",
    shortEn: "Data",
  },
  实证分析: {
    dot: "#1F3A5F",
    fg: "#1F3A5F",
    plateBg: "#ECF0F6",
    shortEn: "Empirical",
  },
  写作: {
    dot: "#A2574F",
    fg: "#663631",
    plateBg: "#F4EDEB",
    shortEn: "Writing",
  },
  投稿与审稿: {
    dot: "#52504C",
    fg: "#3D3B38",
    plateBg: "#F0EEE9",
    shortEn: "Submission",
  },
};

const PLATFORM_ABBR: Array<[RegExp, string, string]> = [
  [/claude/i, "C", "Claude Code"],
  [/codex/i, "X", "Codex"],
  [/cursor/i, "U", "Cursor"],
  [/gemini/i, "G", "Gemini CLI"],
  [/stata/i, "S", "Stata"],
  [/^r$/i, "R", "R"],
  [/python/i, "P", "Python"],
  [/latex/i, "T", "LaTeX"],
];

function normalizePlatformDots(
  platforms: string[] = [],
): Array<{ code: string; name: string }> {
  const dots: Array<{ code: string; name: string }> = [];
  const seen = new Set<string>();
  for (const raw of platforms) {
    for (const [re, code, name] of PLATFORM_ABBR) {
      if (re.test(raw) && !seen.has(code)) {
        seen.add(code);
        dots.push({ code, name });
        break;
      }
    }
    if (dots.length >= 3) break;
  }
  return dots;
}

function shouldSkipNavigation(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    Boolean(target.closest("[data-prevent-navigation='true']"))
  );
}

const COSS_ACTION_PILL_CLASS =
  "h-6 border-black/[0.12] bg-[#fffefb] px-2.5 text-[11px] font-medium text-[var(--foreground)] shadow-[0_1px_2px_rgba(0,0,0,0.04)] hover:border-black/[0.24] hover:bg-white hover:shadow-none";

const SKILL_PEEK_INSTALL_PILL_CLASS =
  "h-[26px] border border-transparent bg-[var(--brand)] px-2.5 text-[11px] font-medium text-[#fafaf8] shadow-[0_2px_8px_-2px_rgba(31,58,95,0.38),inset_0_1px_0_rgba(255,255,255,0.16)] hover:bg-[#162b47] hover:shadow-[0_4px_12px_-2px_rgba(31,58,95,0.45),inset_0_1px_0_rgba(255,255,255,0.18)]";

export default function ToolCard({
  item,
  locale,
}: {
  item: ToolCardItem;
  locale: string;
}) {
  const router = useRouter();
  const [installCopied, setInstallCopied] = useState(false);

  function navigate() {
    router.push(item.href);
  }

  // ── Scheme 3B exclusively for Skills (/skills & skill detail recommendations) ──
  if (item.kind === "skill") {
    const stageMeta =
      RESEARCH_STAGE_MAP[item.stage] ?? RESEARCH_STAGE_MAP["实证分析"];
    const palette =
      STAGE_SKILL_PALETTE[item.stage] ?? STAGE_SKILL_PALETTE["实证分析"];
    const shortStage =
      locale === "en" ? palette.shortEn : stageMeta.labelZh;
    const sub = item.subcategoryLabel?.trim() || "";
    const eyebrowStageText =
      sub && sub.toLowerCase() !== shortStage.toLowerCase()
        ? `${shortStage} · ${sub}`
        : shortStage;

    const brand =
      item.primaryBrand !== undefined
        ? item.primaryBrand
        : resolveSkillPrimaryBrand({
            id: item.id,
            title: item.title,
            platforms: item.platforms,
            subcategory: item.subcategoryLabel,
          });

    const skillInstallBtn = item.installCommand ? (
      <InstallButton
        copyText={item.installCommand}
        label={locale === "en" ? "Install" : "一键安装"}
        copiedLabel={
          locale === "en"
            ? "Copied, send to your Agent"
            : "已复制，发给你的Agent"
        }
        hideToast
        onCopiedChange={setInstallCopied}
        stopPropagation
        size="xs"
        variant="brand"
        className={SKILL_PEEK_INSTALL_PILL_CLASS}
      />
    ) : null;

    return (
      <article
        data-slot="skill-card-3b"
        role="link"
        tabIndex={0}
        aria-label={item.title}
        onClick={(e) => {
          if (!shouldSkipNavigation(e.target)) navigate();
        }}
        onKeyDown={(e) => {
          if (shouldSkipNavigation(e.target)) return;
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            navigate();
          }
        }}
        className="group relative flex cursor-pointer flex-col justify-between rounded-[15px] border border-[var(--border)] bg-[var(--card)] p-1.5 shadow-[0_1px_0_rgba(0,0,0,0.04)] focus-visible:border-black/[0.20] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]/30"
      >
        {/* Top Stationary Card Header: Eyebrow + Title + 2-line Summary */}
        <div className="px-3 pt-2.5 pb-1.5">
          <div className="flex items-center justify-between gap-2">
            <span
              className="inline-flex min-w-0 items-center gap-1.5 rounded-[6px] px-2 py-0.5 text-[11.5px] font-semibold"
              style={{
                backgroundColor: palette.plateBg,
                color: palette.fg,
              }}
            >
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: palette.dot }}
              />
              <span className="truncate">{eyebrowStageText}</span>
            </span>

            {item.featured ? (
              <span className="inline-flex shrink-0 items-center gap-0.5 rounded-full border border-[var(--brand)]/16 bg-[var(--brand-soft)] px-2 py-0.5 text-[10.5px] font-semibold text-[var(--brand)]">
                ★ {locale === "en" ? "Featured" : "精选"}
              </span>
            ) : item.sourceLabel ? (
              <span className="max-w-[44%] truncate text-[11px] text-[#8f8b83]">
                {item.sourceLabel}
              </span>
            ) : null}
          </div>

          <div className="mt-2 mb-1.5 flex items-center gap-2">
            {brand && (
              <span
                title={SKILL_BRAND_META[brand].label}
                className="inline-flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-[6px] border border-black/[0.085] bg-[#fffefb] shadow-[0_1px_2px_rgba(0,0,0,0.045)]"
              >
                <SkillBrandIcon brand={brand} className="h-[14px] w-[14px]" />
              </span>
            )}
            <h3 className="min-w-0 flex-1 line-clamp-1 text-[16px] font-semibold leading-[1.35] tracking-[-0.01em] text-[var(--foreground)]">
              {item.title}
            </h3>
          </div>

          <p className="line-clamp-2 min-h-[41px] text-[13px] leading-[1.58] text-[#4a4741]">
            {item.description}
          </p>
        </div>

        {/* Bottom Letterpress Paper Slot: viscous damped glide, zero outer-card motion */}
        <div className="relative h-[130px] w-full overflow-hidden rounded-b-[11px]">
          {/* Layer 1: Quiet debossed paper slot well */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-2.5 top-[12px] bottom-[22px] z-[1] rounded-t-[10px] bg-[#f4f0e8]/75 ring-1 ring-inset ring-black/[0.045]"
          />

          {/* Layer 2: Parallel stacked backing sheet with heavier damping */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-[22px] top-0 z-[2] h-[116px] rounded-t-[8px] border-t border-x border-black/[0.055] bg-[#faf8f3] transform-gpu will-change-transform transition-transform duration-[560ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:duration-[700ms] group-hover:delay-[20ms] ${
              installCopied
                ? "translate-y-[9px]"
                : "translate-y-[17px] group-hover:translate-y-[9px] group-focus-within:translate-y-[9px]"
            }`}
          />

          {/* Layer 3: Primary letterhead sheet with viscous damping & ambient shadow bloom */}
          {item.curatedArtifact && (
            <div
              className={`absolute inset-x-[15px] top-0 z-[3] h-[118px] transform-gpu will-change-transform transition-transform duration-[520ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:duration-[640ms] group-hover:delay-[20ms] ${
                installCopied
                  ? "translate-y-0"
                  : "translate-y-[22px] group-hover:translate-y-0 group-focus-within:translate-y-0"
              }`}
            >
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 rounded-t-[9px] shadow-[0_14px_28px_-12px_rgba(23,23,23,0.18)] transition-opacity duration-[520ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:duration-[640ms] ${
                  installCopied
                    ? "opacity-100"
                    : "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100"
                }`}
              />
              <div className="relative h-full w-full">
                <SkillArtifactPlateBody
                  artifact={item.curatedArtifact}
                  compact
                  peek
                />
                {brand && (
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute right-3 top-[30px] z-[3] text-[#1f3a5f] transform-gpu transition-[opacity,transform] duration-[520ms] ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:duration-[640ms] ${
                      installCopied
                        ? "opacity-[0.13] scale-100 -rotate-6"
                        : "opacity-[0.065] scale-[0.94] -rotate-6 group-hover:opacity-[0.13] group-hover:scale-100 group-focus-within:opacity-[0.13] group-focus-within:scale-100"
                    }`}
                  >
                    <SkillBrandIcon
                      brand={brand}
                      variant="mono"
                      className="h-11 w-11"
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Layer 4: Whisper-soft contact shadow right at the envelope slit */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-3.5 bottom-[22px] z-[4] h-3.5 bg-gradient-to-t from-black/[0.05] via-black/[0.015] to-transparent transition-opacity duration-[520ms] ease-[cubic-bezier(0.32,0.72,0,1)] ${
              installCopied ? "opacity-100" : "opacity-55 group-hover:opacity-100"
            }`}
          />

          {/* Layer 5: Seamless card envelope lip with tapered letterpress slit */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[22px] bg-[var(--card)]"
          >
            <span className="absolute inset-x-2 top-0 h-px bg-gradient-to-r from-transparent via-black/[0.09] to-transparent" />
            <span className="absolute inset-x-3 top-px h-px bg-gradient-to-r from-transparent via-white/90 to-transparent" />
          </div>

          {/* Layer 6: Hover-only One-Click Agent Copy pill (clean at rest) */}
          {skillInstallBtn && (
            <div
              data-prevent-navigation="true"
              className={`absolute right-3.5 bottom-1.5 z-[6] inline-flex items-center transform-gpu transition-[opacity,transform] duration-[340ms] ease-[cubic-bezier(0.32,0.72,0,1)] ${
                installCopied
                  ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
                  : "pointer-events-none translate-y-[3px] scale-[0.97] opacity-0 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:scale-100 group-focus-within:opacity-100"
              }`}
            >
              {skillInstallBtn}
            </div>
          )}
        </div>
      </article>
    );
  }

  // ── Prompts & Open-Source Tools remain untouched ──
  const dots =
    item.kind === "prompt" ? [] : normalizePlatformDots(item.platforms);
  const stageLabel = getResearchStageLabel(item.stage, locale);

  const hoverAction =
    item.kind === "prompt" && item.copyText ? (
      <CopyButton
        text={item.copyText}
        label={locale === "en" ? "Copy" : "复制"}
        copiedLabel={locale === "en" ? "Copied ✓" : "已复制 ✓"}
        stopPropagation
        showIcon={false}
        size="xs"
        variant="outline"
        className={COSS_ACTION_PILL_CLASS}
      />
    ) : item.externalUrl ? (
      <a
        href={item.externalUrl}
        target="_blank"
        rel="noreferrer"
        data-prevent-navigation="true"
        onClick={(e) => e.stopPropagation()}
        className="inline-flex h-6 items-center gap-1 rounded-full border border-black/[0.12] bg-[#fffefb] px-2.5 text-[11px] font-medium text-[var(--foreground)] shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-colors duration-150 hover:border-black/[0.24] hover:bg-white"
      >
        <span>{locale === "en" ? "Repo" : "查看仓库"}</span>
        <ArrowUpRight className="h-3 w-3 opacity-70" />
      </a>
    ) : item.installCommand ? (
      <InstallButton
        copyText={item.installCommand}
        label={locale === "en" ? "Install" : "一键安装"}
        copiedLabel={locale === "en" ? "Copied" : "已复制"}
        stopPropagation
        size="xs"
        variant="outline"
        className={COSS_ACTION_PILL_CLASS}
      />
    ) : null;

  return (
    <article
      data-slot="frame"
      role="link"
      tabIndex={0}
      aria-label={item.title}
      onClick={(e) => {
        if (!shouldSkipNavigation(e.target)) navigate();
      }}
      onKeyDown={(e) => {
        if (shouldSkipNavigation(e.target)) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          navigate();
        }
      }}
      className="group relative flex cursor-pointer flex-col rounded-2xl border border-transparent bg-transparent p-1.5 transition-[border-color,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-black/[0.09] hover:bg-black/[0.025] focus-visible:border-black/[0.12] focus-visible:bg-black/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]/30"
    >
      <ToolCover
        description={item.description}
        englishSubtitle={item.englishSubtitle}
        copyText={item.copyText}
        stage={item.stage}
        featured={item.featured}
        curatedArtifact={item.curatedArtifact}
        locale={locale}
      />

      <FrameFooter className="min-h-[36px] px-1.5">
        <h3 className="min-w-0 flex-1 truncate text-[14px] font-medium leading-[1.4] text-[var(--foreground)] transition-colors duration-150 group-hover:text-[var(--brand)]">
          {item.title}
        </h3>

        {(dots.length > 0 || item.curatedArtifact || hoverAction) && (
          <div className="grid shrink-0 items-center justify-items-end [&>*]:col-start-1 [&>*]:row-start-1">
            {(dots.length > 0 || item.curatedArtifact) && (
              <div
                className={`flex items-center gap-1 ${
                  hoverAction
                    ? "md:transition-opacity md:duration-150 md:group-hover:opacity-0 md:group-focus-within:opacity-0"
                    : ""
                }`}
              >
                {dots.length > 0 ? (
                  <div
                    className="flex items-center gap-1"
                    aria-label="Supported runtimes"
                  >
                    {dots.map((dot) => (
                      <span
                        key={dot.code}
                        title={dot.name}
                        className="flex h-4.5 w-4.5 items-center justify-center rounded-full border border-black/[0.09] bg-[var(--card)] text-[9px] font-semibold text-[var(--muted-foreground)]"
                      >
                        {dot.code}
                      </span>
                    ))}
                  </div>
                ) : (
                  <span className="whitespace-nowrap text-[11.5px] text-[var(--muted-foreground)]">
                    {stageLabel}
                  </span>
                )}
              </div>
            )}

            {hoverAction && (
              <div
                data-prevent-navigation="true"
                className="hidden md:inline-flex items-center pointer-events-none opacity-0 transition-opacity duration-150 group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100"
              >
                {hoverAction}
              </div>
            )}
          </div>
        )}
      </FrameFooter>
    </article>
  );
}
