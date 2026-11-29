import {
  extractPromptVariables,
  getResearchStageLabel,
  RESEARCH_STAGE_MAP,
  type ResearchStageKey,
} from "@/lib/research-stages";
import type { SkillArtifactPreview } from "@/lib/skill-presenters";
import { FramePanel } from "@/components/ui/frame";
import { SkillArtifactPlateBody } from "./plates/SchematicStage";

interface ToolCoverProps {
  description: string;
  englishSubtitle?: string | null;
  copyText?: string | null;
  stage: ResearchStageKey;
  featured?: boolean;
  curatedArtifact?: SkillArtifactPreview | null;
  locale: string;
}

const STAGE_DOT_PALETTE: Record<
  ResearchStageKey,
  { dot: string; label: string; plateBg: string }
> = {
  选题: { dot: "#B07D3A", label: "#6B522B", plateBg: "#F3EFE6" },
  文献: { dot: "#4D7A58", label: "#334F3A", plateBg: "#EEF2EC" },
  理论与结构: { dot: "#5B4B8A", label: "#3F3363", plateBg: "#EFECF6" },
  数据: { dot: "#436B95", label: "#2C4663", plateBg: "#EDF1F5" },
  实证分析: { dot: "#1F3A5F", label: "#1F3A5F", plateBg: "#ECF0F6" },
  写作: { dot: "#A2574F", label: "#663631", plateBg: "#F4EDEB" },
  投稿与审稿: { dot: "#52504C", label: "#3D3B38", plateBg: "#F0EEE9" },
};

export default function ToolCover({
  description,
  englishSubtitle,
  copyText,
  stage,
  featured = false,
  curatedArtifact,
  locale,
}: ToolCoverProps) {
  const stageMeta = RESEARCH_STAGE_MAP[stage] ?? RESEARCH_STAGE_MAP["实证分析"];
  const palette = STAGE_DOT_PALETTE[stage] ?? STAGE_DOT_PALETTE["实证分析"];
  const stageLabel = getResearchStageLabel(stage, locale);
  const featuredLabel = locale === "en" ? "Featured" : "精选";
  const hasCuratedPlate = Boolean(curatedArtifact);
  const vars = copyText ? extractPromptVariables(copyText).slice(0, 2) : [];

  return (
    <FramePanel
      className={`aspect-[16/10] w-full overflow-hidden group-hover:border-black/[0.18] group-hover:shadow-[0_2px_6px_-1px_rgba(0,0,0,0.06)] ${
        hasCuratedPlate
          ? "bg-[#f3efe6]"
          : "bg-[#fdfcf9] group-hover:bg-[#fffefb]"
      }`}
    >
      {hasCuratedPlate && curatedArtifact ? (
        <>
          {featured && (
            <span className="absolute top-2.5 right-2.5 z-10 inline-flex items-center rounded-full border border-black/[0.08] bg-[#fffefb] px-2 py-0.5 text-[10px] font-medium text-[var(--muted-foreground)]">
              {featuredLabel}
            </span>
          )}
          <div className="flex h-full w-full items-center justify-center p-3.5">
            <SkillArtifactPlateBody artifact={curatedArtifact} compact />
          </div>
        </>
      ) : (
        <div
          className="flex h-full w-full flex-col justify-between p-4"
          style={{
            backgroundImage: `linear-gradient(180deg, ${palette.plateBg}70 0%, transparent 48%)`,
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex min-w-0 items-center gap-1.5">
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: palette.dot }}
              />
              <span
                className="truncate font-mono text-[10.5px] font-medium tracking-[0.02em]"
                style={{ color: palette.label }}
              >
                {stageMeta.index} · {stageLabel}
              </span>
            </div>

            {featured ? (
              <span className="inline-flex shrink-0 items-center rounded-full border border-black/[0.08] bg-[#fffefb] px-2 py-0.5 text-[10px] font-medium text-[var(--muted-foreground)]">
                {featuredLabel}
              </span>
            ) : englishSubtitle && englishSubtitle !== stage ? (
              <span className="max-w-[42%] truncate font-mono text-[10px] text-[var(--muted-foreground)] opacity-75">
                {englishSubtitle}
              </span>
            ) : null}
          </div>

          <p className="line-clamp-3 text-[13px] leading-[1.6] text-[#3a3833]">
            {description}
          </p>

          <div className="flex min-h-[20px] flex-wrap items-center gap-1.5">
            {vars.map((v) => (
              <span
                key={v}
                className="inline-flex max-w-[128px] truncate rounded-[5px] border border-[var(--brand)]/15 bg-[var(--brand-soft)] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[var(--brand)]"
              >
                {`{{${v}}}`}
              </span>
            ))}
          </div>
        </div>
      )}
    </FramePanel>
  );
}
