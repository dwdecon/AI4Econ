import type {
  SkillArtifactCellTone,
  SkillArtifactPreview,
} from "@/lib/skill-presenters";

type SlideArtifact = Extract<SkillArtifactPreview, { kind: "slide" }>;
type DiagramArtifact = Extract<SkillArtifactPreview, { kind: "diagram" }>;
type DocumentArtifact = Extract<SkillArtifactPreview, { kind: "document" }>;
type TableArtifact = Extract<SkillArtifactPreview, { kind: "table" }>;
type DiffArtifact = Extract<SkillArtifactPreview, { kind: "diff" }>;
type CodeArtifact = Extract<SkillArtifactPreview, { kind: "code" }>;
type TreeArtifact = Extract<SkillArtifactPreview, { kind: "tree" }>;

const FULL_WHITE_SHEET =
  "w-full rounded-[8px] border border-[var(--border)] bg-[#fffefb] shadow-[0_1px_0_rgba(0,0,0,0.04),0_8px_24px_-12px_rgba(0,0,0,0.18)]";

const PEEK_WHITE_SHEET =
  "h-[118px] w-full overflow-hidden rounded-t-[9px] rounded-b-none border-t border-x border-b-0 border-black/[0.08] bg-[#fffefb] shadow-[0_1px_0_rgba(255,255,255,0.95)_inset,0_3px_10px_-4px_rgba(23,23,23,0.07)]";

const FULL_CODE_SHEET =
  "w-full rounded-[8px] border border-[var(--border)] bg-[#fcfbf8] shadow-[0_1px_0_rgba(0,0,0,0.04),0_8px_24px_-12px_rgba(0,0,0,0.16)]";

const PEEK_CODE_SHEET =
  "h-[118px] w-full overflow-hidden rounded-t-[9px] rounded-b-none border-t border-x border-b-0 border-black/[0.08] bg-[#fcfbf8] shadow-[0_1px_0_rgba(255,255,255,0.95)_inset,0_3px_10px_-4px_rgba(23,23,23,0.07)]";

const ACADEMIC_CODE_KW_RE =
  /^(\s*)(reghdfe|csdid|esttab|xtset|bysort|gen|egen|replace|assert|merge|feols|sunab|modelsummary|ggplot|library|set\.seed|import|from|def|class|return|for|with|async|await|pdflatex|bibtex|latexmk|git|uv|pytest|Rscript|stata-mp|\\begin|\\end|\\toprule|\\midrule|\\bottomrule)\b(.*)$/;

function getTonePillClass(tone?: SkillArtifactCellTone): string | null {
  if (tone === "pass") {
    return "inline-flex items-center rounded-full bg-[#2f7a5b]/12 px-1.5 py-0.5 text-[8px] font-semibold leading-none text-[#2f7a5b]";
  }
  if (tone === "warn") {
    return "inline-flex items-center rounded-full bg-[#a86a12]/12 px-1.5 py-0.5 text-[8px] font-semibold leading-none text-[#a86a12]";
  }
  if (tone === "fail") {
    return "inline-flex items-center rounded-full bg-[#b42318]/12 px-1.5 py-0.5 text-[8px] font-semibold leading-none text-[#b42318]";
  }
  if (tone === "accent") {
    return "inline-flex items-center rounded-full bg-[#1f3a5f]/10 px-1.5 py-0.5 text-[8px] font-semibold leading-none text-[#1f3a5f]";
  }
  return null;
}

function splitTreePrefix(line: string): { prefix: string; name: string } {
  const match = line.match(/^([│├└─\s]+)(.+)$/);
  if (!match) return { prefix: "", name: line };
  return { prefix: match[1], name: match[2] };
}

function renderAcademicCodeLine(line: string) {
  const trimmed = line.trimStart();
  if (
    trimmed.startsWith("#") ||
    trimmed.startsWith("//") ||
    trimmed.startsWith("*") ||
    trimmed.startsWith("%")
  ) {
    return <span className="text-[#8a857c]">{line}</span>;
  }

  const kwMatch = line.match(ACADEMIC_CODE_KW_RE);
  if (kwMatch) {
    const [, indent, kw, rest] = kwMatch;
    return (
      <>
        <span>{indent}</span>
        <span className="font-semibold text-[#1f3a5f]">{kw}</span>
        <span className="text-[#262522]">{rest}</span>
      </>
    );
  }

  return <span className="text-[#262522]">{line}</span>;
}

export function DiffPlate({
  artifact,
  peek = false,
}: {
  artifact: DiffArtifact;
  peek?: boolean;
}) {
  return (
    <div
      className={`${
        peek ? `${PEEK_WHITE_SHEET} px-2.5 pt-2 pb-1` : `${FULL_WHITE_SHEET} px-3 py-2`
      } font-mono text-[9px]`}
    >
      {peek && (
        <div className="mb-1 flex items-center justify-between gap-2 border-b border-black/[0.07] pb-1">
          <span className="truncate text-[8.2px] text-[var(--muted-foreground)]">
            {artifact.fileLabel}
          </span>
          <span className="shrink-0 rounded-[4px] bg-[var(--brand-soft)] px-1.5 py-0.5 text-[7.5px] font-semibold uppercase tracking-wider text-[var(--brand)]">
            DIFF
          </span>
        </div>
      )}
      <div className="rounded-[5px] border-l-2 border-[#b42318]/75 bg-[#b42318]/[0.055] px-2 py-0.5">
        {!peek && (
          <div className="truncate text-[8.5px] font-semibold text-[#b42318]">
            {artifact.wrongLabel}
          </div>
        )}
        <div
          className={`truncate ${
            peek ? "text-[#b42318]" : "text-[var(--foreground)] opacity-85"
          }`}
        >
          {peek ? `✗ ${artifact.wrongCode}` : artifact.wrongCode}
        </div>
      </div>
      <div className="mt-1 rounded-[5px] border-l-2 border-[#2f7a5b]/80 bg-[#2f7a5b]/[0.065] px-2 py-0.5">
        {!peek && (
          <div className="truncate text-[8.5px] font-semibold text-[#2f7a5b]">
            {artifact.rightLabel}
          </div>
        )}
        <div
          className={`truncate font-medium ${
            peek ? "text-[#2f7a5b]" : "text-[var(--foreground)]"
          }`}
        >
          {peek ? `✓ ${artifact.rightCode}` : artifact.rightCode}
        </div>
      </div>
      {(artifact.footerCmd || (peek ? artifact.rightLabel : null)) && (
        <div className="mt-1.5 truncate border-t border-black/[0.07] pt-1 text-[8.3px] text-[var(--muted-foreground)]">
          {artifact.footerCmd ? `$ ${artifact.footerCmd}` : artifact.rightLabel}
        </div>
      )}
    </div>
  );
}

export function CodePlate({
  artifact,
  peek = false,
}: {
  artifact: CodeArtifact;
  peek?: boolean;
}) {
  return (
    <div
      className={`${
        peek ? `${PEEK_CODE_SHEET} px-3 pt-2 pb-1` : `${FULL_CODE_SHEET} px-3 py-2`
      } text-[#262522]`}
    >
      <div className="mb-1 flex items-center justify-between gap-2 border-b border-black/[0.07] pb-1">
        <span className="truncate font-mono text-[8.5px] text-[var(--muted-foreground)]">
          {artifact.fileLabel}
        </span>
        <span className="shrink-0 rounded-[4px] bg-[var(--brand-soft)] px-1.5 py-0.5 font-mono text-[7.8px] font-semibold uppercase tracking-wider text-[var(--brand)]">
          {artifact.lang}
        </span>
      </div>
      <div className="space-y-0.5 font-mono text-[8.8px] leading-[1.42]">
        {artifact.lines.slice(0, 4).map((line, i) => (
          <div key={i} className="truncate">
            {renderAcademicCodeLine(line)}
          </div>
        ))}
      </div>
      {artifact.outputLine && (
        <div className="mt-1 truncate border-t border-black/[0.07] pt-1 font-mono text-[8.5px] font-medium text-[#2f7a5b]">
          {artifact.outputLine}
        </div>
      )}
    </div>
  );
}

export function SlidePlate({
  artifact,
  peek = false,
}: {
  artifact: SlideArtifact;
  peek?: boolean;
}) {
  return (
    <div
      className={
        peek
          ? PEEK_WHITE_SHEET
          : "w-full overflow-hidden rounded-[8px] border border-[var(--border)] bg-[#fffefb] shadow-[0_1px_0_rgba(0,0,0,0.04),0_8px_24px_-12px_rgba(0,0,0,0.18)]"
      }
    >
      <div className="flex items-center justify-between gap-2 bg-[#1f3a5f] px-3 py-1.5 text-[#f4f1ea]">
        <span className="truncate text-[9.5px] font-semibold">
          {artifact.slideTitle}
        </span>
        <span className="shrink-0 font-mono text-[8px] opacity-80">
          {artifact.deckTheme}
        </span>
      </div>
      <div className="grid grid-cols-[1.45fr_0.85fr] items-center gap-2 px-3 py-1.5">
        <ul className="space-y-0.5 text-[8.8px] leading-[1.35] text-[var(--muted-foreground)]">
          {artifact.bullets.map((b, i) => (
            <li key={i} className="flex items-start gap-1.5 truncate">
              <span className="mt-0.5 shrink-0 text-[8px] text-[#1f3a5f]">▪</span>
              <span className="truncate">{b}</span>
            </li>
          ))}
        </ul>
        <div className="rounded-[6px] border border-[var(--border)] bg-[#f8f6f1] px-2 py-1 text-center">
          <div className="font-mono text-[7.5px] uppercase text-[var(--muted-foreground)]">
            {artifact.miniMetric.label}
          </div>
          <div className="mt-0.5 font-mono text-[10px] font-bold text-[#1f3a5f]">
            {artifact.miniMetric.value}
          </div>
        </div>
      </div>
      {peek && (
        <div className="flex items-center justify-between border-t border-black/[0.06] px-3 py-1 font-mono text-[7.8px] text-[var(--muted-foreground)]">
          <span>16:10 Academic Deck</span>
          <span>Slide 01</span>
        </div>
      )}
    </div>
  );
}

export function DiagramPlate({
  artifact,
  peek = false,
}: {
  artifact: DiagramArtifact;
  peek?: boolean;
}) {
  return (
    <div
      className={
        peek ? `${PEEK_WHITE_SHEET} px-2.5 pt-2 pb-1` : `${FULL_WHITE_SHEET} px-3 py-2`
      }
    >
      <div className="mb-1 flex items-center justify-between border-b border-black/[0.07] pb-1">
        <span className="truncate font-mono text-[8.5px] text-[var(--muted-foreground)]">
          {artifact.title}
        </span>
      </div>
      <div className="space-y-1">
        {artifact.nodes.slice(0, peek ? 4 : 3).map((node) => (
          <div
            key={node.tag}
            className="flex items-center justify-between gap-2 rounded-[5px] bg-[#f8f6f1] px-2 py-0.5 text-[8.8px]"
          >
            <div className="flex min-w-0 items-center gap-1.5">
              <span
                className={`shrink-0 rounded px-1 font-mono text-[7.5px] font-semibold ${
                  node.status === "accent"
                    ? "bg-[#1f3a5f]/10 text-[#1f3a5f]"
                    : node.status === "done"
                      ? "bg-[#2f7a5b]/12 text-[#2f7a5b]"
                      : "bg-black/[0.06] text-[var(--muted-foreground)]"
                }`}
              >
                {node.tag}
              </span>
              <span className="truncate font-medium text-[var(--foreground)]">
                {node.title}
              </span>
            </div>
            <span className="max-w-[44%] shrink-0 truncate font-mono text-[8px] text-[var(--muted-foreground)]">
              {node.detail}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DocumentPlate({
  artifact,
  peek = false,
}: {
  artifact: DocumentArtifact;
  peek?: boolean;
}) {
  return (
    <div
      className={
        peek ? `${PEEK_WHITE_SHEET} px-3 pt-2 pb-1` : `${FULL_WHITE_SHEET} px-3 py-2`
      }
    >
      <div
        className={`mb-1 flex items-baseline justify-between gap-2 pb-1 ${
          artifact.variant === "algorithm"
            ? "border-t-[1.4px] border-b border-[#171717]/55 pt-1"
            : "border-b border-black/[0.07]"
        }`}
      >
        <span className="truncate font-mono text-[9px] font-semibold text-[var(--foreground)]">
          {artifact.headerLeft}
        </span>
        {artifact.headerRight && (
          <span className="shrink-0 font-mono text-[8px] text-[var(--muted-foreground)]">
            {artifact.headerRight}
          </span>
        )}
      </div>
      <div className="space-y-1 text-[8.8px] leading-[1.38]">
        {artifact.lines.slice(0, 4).map((line, i) => {
          const pill = getTonePillClass(line.tone);
          return (
            <div
              key={i}
              className={`flex items-baseline gap-1.5 truncate ${
                artifact.variant === "rebuttal" && i === 0
                  ? "border-l-2 border-[#1f3a5f] pl-1.5 italic"
                  : ""
              }`}
            >
              {line.prefix && (
                <span
                  className={
                    pill ||
                    "shrink-0 font-mono text-[8px] font-semibold text-[#1f3a5f]"
                  }
                >
                  {line.prefix}
                </span>
              )}
              <span className="truncate text-[var(--foreground)]">{line.text}</span>
            </div>
          );
        })}
      </div>
      {artifact.footer && (
        <div className="mt-1 truncate border-t border-black/[0.06] pt-1 font-mono text-[8px] text-[var(--muted-foreground)]">
          {artifact.footer}
        </div>
      )}
    </div>
  );
}

export function TablePlate({
  artifact,
  peek = false,
}: {
  artifact: TableArtifact;
  peek?: boolean;
}) {
  return (
    <div
      className={
        peek ? `${PEEK_WHITE_SHEET} px-2.5 pt-2 pb-1` : `${FULL_WHITE_SHEET} px-3 py-2`
      }
    >
      <table className="w-full table-fixed border-collapse font-mono text-[8.8px] tabular-nums">
        <thead>
          <tr>
            {artifact.headers.map((header) => (
              <th
                key={header}
                className="truncate border-b border-black/14 px-1 py-0.5 text-left font-medium text-[var(--muted-foreground)]"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {artifact.rows.slice(0, peek ? 4 : 3).map((row, rowIdx) => (
            <tr
              key={rowIdx}
              className="border-b border-black/[0.055] last:border-b-0"
            >
              {row.map((cell, cellIdx) => {
                const pillClass = getTonePillClass(cell.tone);
                return (
                  <td
                    key={cellIdx}
                    className="truncate px-1 py-1 text-[var(--foreground)]"
                  >
                    {pillClass ? (
                      <span className={pillClass}>{cell.text}</span>
                    ) : (
                      cell.text
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function TreePlate({
  artifact,
  peek = false,
}: {
  artifact: TreeArtifact;
  peek?: boolean;
}) {
  return (
    <div
      className={`${
        peek ? `${PEEK_CODE_SHEET} px-3 pt-2 pb-1` : `${FULL_CODE_SHEET} px-3 py-2`
      } text-[#262522]`}
    >
      <div className="mb-1 flex items-center justify-between gap-2 border-b border-black/[0.07] pb-1">
        <span className="truncate font-mono text-[8.5px] font-medium text-[var(--muted-foreground)]">
          {artifact.title}
        </span>
        <span className="shrink-0 rounded-[4px] bg-[var(--brand-soft)] px-1.5 py-0.5 font-mono text-[7.8px] font-semibold uppercase tracking-wider text-[var(--brand)]">
          TREE
        </span>
      </div>
      <div className="space-y-0.5 font-mono text-[8.8px] leading-[1.42]">
        {artifact.lines.slice(0, 4).map((line, idx) => {
          const { prefix, name } = splitTreePrefix(line.tree);
          return (
            <div key={idx} className="flex items-baseline gap-2 truncate">
              <span className="shrink-0 whitespace-pre">
                <span className="text-[#a39e93]">{prefix}</span>
                <span className="font-medium text-[#1f3a5f]">{name}</span>
              </span>
              {line.comment && (
                <span className="truncate text-[#8a857c]">{line.comment}</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
