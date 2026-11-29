import Image from "next/image";
import type {
  CanonicalSkillCategory,
  SkillArtifactPreview,
} from "@/lib/skill-presenters";
import { BooktabsPlate, ChartPlate } from "./BooktabsPlate";
import {
  CodePlate,
  DiagramPlate,
  DiffPlate,
  DocumentPlate,
  SlidePlate,
  TablePlate,
  TreePlate,
} from "./StructuredPlate";

export function SkillArtifactPlateBody({
  artifact,
  compact = false,
  peek = false,
}: {
  artifact: SkillArtifactPreview;
  compact?: boolean;
  peek?: boolean;
}) {
  switch (artifact.kind) {
    case "image":
      return (
        <div
          className={
            peek
              ? "relative h-[118px] w-full overflow-hidden rounded-t-[9px] rounded-b-none border-t border-x border-b-0 border-black/[0.08] bg-[#fffefb] shadow-[0_1px_0_rgba(255,255,255,0.95)_inset,0_3px_10px_-4px_rgba(23,23,23,0.07)]"
              : "relative h-full w-full overflow-hidden rounded-[8px] border border-[var(--border)] bg-[#fffefb] shadow-[0_1px_0_rgba(0,0,0,0.04),0_8px_24px_-12px_rgba(0,0,0,0.18)]"
          }
        >
          <Image
            src={artifact.src}
            alt={artifact.alt}
            fill
            unoptimized
            className="object-contain p-1.5"
          />
        </div>
      );
    case "booktabs":
      return <BooktabsPlate artifact={artifact} compact={compact} peek={peek} />;
    case "chart":
      return <ChartPlate artifact={artifact} peek={peek} />;
    case "diff":
      return <DiffPlate artifact={artifact} peek={peek} />;
    case "code":
      return <CodePlate artifact={artifact} peek={peek} />;
    case "slide":
      return <SlidePlate artifact={artifact} peek={peek} />;
    case "diagram":
      return <DiagramPlate artifact={artifact} peek={peek} />;
    case "document":
      return <DocumentPlate artifact={artifact} peek={peek} />;
    case "table":
      return <TablePlate artifact={artifact} peek={peek} />;
    case "tree":
      return <TreePlate artifact={artifact} peek={peek} />;
  }
}

export function SkillArtifactStage({
  artifact,
  category,
  commandSlug,
  compact = false,
}: {
  artifact: SkillArtifactPreview;
  category?: CanonicalSkillCategory;
  commandSlug?: string | null;
  locale?: string;
  compact?: boolean;
}) {
  void category;
  void commandSlug;

  return (
    <div
      className={`relative flex flex-col justify-center overflow-hidden bg-[#f3efe6] ${
        compact
          ? "h-[208px] rounded-[12px] border border-[var(--border)] p-4"
          : "h-[200px] border-b border-[var(--border)] p-4"
      }`}
    >
      <div className="mb-1.5 flex items-center justify-between gap-2 text-[10px]">
        <span className="truncate font-mono text-[var(--muted-foreground)]">
          {artifact.kind === "table"
            ? artifact.title
            : artifact.kind === "diff"
              ? artifact.fileLabel
              : artifact.badge}
        </span>
      </div>
      <div className="flex min-h-0 flex-1 items-center">
        <SkillArtifactPlateBody artifact={artifact} compact={compact} />
      </div>
    </div>
  );
}
