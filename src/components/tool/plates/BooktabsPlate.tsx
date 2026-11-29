import type {
  SkillArtifactCellTone,
  SkillArtifactPreview,
} from "@/lib/skill-presenters";
import { ScientificPlotSvg } from "./ScientificPlotSvg";

type BooktabsArtifact = Extract<SkillArtifactPreview, { kind: "booktabs" }>;
type ChartArtifact = Extract<SkillArtifactPreview, { kind: "chart" }>;

function getBooktabsCellClass(tone?: SkillArtifactCellTone): string {
  if (tone === "bold") return "font-bold text-[#1f3a5f]";
  if (tone === "underline") {
    return "font-medium underline decoration-current/55 underline-offset-2 text-[var(--foreground)]";
  }
  if (tone === "pass") return "font-semibold text-[#2f7a5b]";
  if (tone === "fail") return "font-semibold text-[#b42318]";
  if (tone === "muted") return "text-[var(--muted-foreground)]";
  return "text-[var(--foreground)]";
}

const FULL_SHEET_CLASS =
  "w-full rounded-[8px] border border-[var(--border)] bg-[#fffefb] shadow-[0_1px_0_rgba(0,0,0,0.04),0_8px_24px_-12px_rgba(0,0,0,0.18)]";

const PEEK_SHEET_CLASS =
  "h-[118px] w-full overflow-hidden rounded-t-[9px] rounded-b-none border-t border-x border-b-0 border-black/[0.08] bg-[#fffefb] shadow-[0_1px_0_rgba(255,255,255,0.95)_inset,0_3px_10px_-4px_rgba(23,23,23,0.07)]";

export function BooktabsPlate({
  artifact,
  compact = false,
  peek = false,
}: {
  artifact: BooktabsArtifact;
  compact?: boolean;
  peek?: boolean;
}) {
  return (
    <div
      className={`${peek ? PEEK_SHEET_CLASS : FULL_SHEET_CLASS} ${
        peek ? "px-2.5 pt-2 pb-1" : compact ? "px-2.5 py-1.5" : "px-3.5 py-2"
      }`}
    >
      <div className="mb-1 flex items-baseline justify-between gap-2">
        <span className="truncate font-heading text-[10px] font-bold text-[var(--foreground)]">
          {artifact.caption}
        </span>
        {artifact.note && (
          <span className="shrink-0 truncate text-[8.5px] text-[var(--muted-foreground)]">
            {artifact.note}
          </span>
        )}
      </div>
      <div className="w-full border-t-[1.5px] border-b-[1.5px] border-[#171717]/75 py-1 font-mono text-[9px] leading-[1.32] tabular-nums">
        <div
          className="grid border-b border-[#171717]/20 pb-0.5 text-right font-medium text-[var(--muted-foreground)]"
          style={{
            gridTemplateColumns: `1.25fr repeat(${Math.max(1, artifact.headers.length - 1)}, minmax(0, 1fr))`,
          }}
        >
          {artifact.headers.map((h, i) => (
            <span key={i} className={`truncate ${i === 0 ? "text-left" : "text-right"}`}>
              {h}
            </span>
          ))}
        </div>
        <div className="divide-y divide-black/[0.06] pt-0.5">
          {artifact.rows.slice(0, compact || peek ? 3 : 4).map((row) => (
            <div
              key={row.label}
              className="grid items-start py-0.5 text-right"
              style={{
                gridTemplateColumns: `1.25fr repeat(${Math.max(1, row.cells.length)}, minmax(0, 1fr))`,
              }}
            >
              <span className="truncate text-left font-medium text-[var(--foreground)]">
                {row.label}
              </span>
              {row.cells.map((cell, idx) => (
                <div key={idx} className="flex flex-col items-end">
                  <span className={`truncate ${getBooktabsCellClass(cell.tone)}`}>
                    {cell.text}
                  </span>
                  {!compact && !peek && cell.sub && (
                    <span className="text-[8px] text-[var(--muted-foreground)]">
                      {cell.sub}
                    </span>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
        {(peek || !compact) && artifact.footerRows && artifact.footerRows.length > 0 && (
          <div className="mt-0.5 space-y-0.5 border-t border-black/15 pt-0.5 text-[8.5px] text-[var(--muted-foreground)]">
            {artifact.footerRows.slice(0, peek ? 1 : 2).map((f) => (
              <div
                key={f.label}
                className="grid text-right"
                style={{
                  gridTemplateColumns: `1.25fr repeat(${Math.max(1, f.values.length)}, minmax(0, 1fr))`,
                }}
              >
                <span className="truncate text-left">{f.label}</span>
                {f.values.map((v, i) => (
                  <span key={i} className="truncate">
                    {v}
                  </span>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function ChartPlate({
  artifact,
  peek = false,
}: {
  artifact: ChartArtifact;
  peek?: boolean;
}) {
  return (
    <div
      className={`${peek ? PEEK_SHEET_CLASS : FULL_SHEET_CLASS} ${
        peek ? "px-3 pt-2 pb-1" : "px-3 pt-2 pb-1.5"
      }`}
    >
      <div className="mb-0.5 flex items-baseline justify-between gap-2">
        <span className="truncate font-heading text-[10px] font-bold text-[var(--foreground)]">
          {artifact.figTitle}
        </span>
      </div>
      <ScientificPlotSvg variant={artifact.variant} compact={peek} />
      <div className="mt-0.5 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-1 text-[8.5px]">
        <span className="truncate font-mono text-[var(--muted-foreground)]">
          {artifact.captionLeft}
        </span>
        <span className="shrink-0 font-mono font-semibold text-[#1f3a5f] tabular-nums">
          {artifact.captionRight}
        </span>
      </div>
    </div>
  );
}
