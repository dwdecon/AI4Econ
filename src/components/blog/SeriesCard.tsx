"use client";

import { Link } from "@/i18n/navigation";
import { ArrowRight } from "lucide-react";

interface SeriesCardProps {
  id: string;
  name: string;
  nameEn?: string;
  description: string;
  descriptionEn?: string;
  updateFrequency?: string;
  updateFrequencyEn?: string;
  cover?: string;
  color?: string;
  locale: string;
}

export default function SeriesCard({
  id,
  name,
  nameEn,
  description,
  descriptionEn,
  cover,
  color,
  locale,
}: SeriesCardProps) {
  const isEn = locale === "en";
  const displayName = isEn ? nameEn || name : name;
  const displayDescription = isEn ? descriptionEn || description : description;

  return (
    <Link
      href={`/series/${id}`}
      className="group flex h-full flex-col overflow-hidden rounded-[14px] border border-[var(--border)] bg-[var(--card)] shadow-[0_1px_0_rgba(0,0,0,0.04)] transition-all duration-200 hover:border-black/20"
    >
      <div
        className="relative h-44 w-full overflow-hidden border-b border-[var(--border)]"
        style={{
          background: color
            ? `linear-gradient(135deg, ${color}1f 0%, ${color}0a 100%)`
            : "var(--muted)",
        }}
      >
        {cover ? (
          <img
            src={cover}
            alt={displayName}
            className="h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center px-6 text-center">
            <span className="font-heading text-base font-bold text-[var(--muted-foreground)]">
              {displayName}
            </span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h2 className="font-heading text-[20px] font-bold leading-[1.25] tracking-[-0.01em] text-[var(--foreground)] transition group-hover:text-[var(--brand)]">
          {displayName}
        </h2>
        <p className="mt-2.5 flex-1 text-[14.5px] leading-[1.65] text-[var(--muted-foreground)]">
          {displayDescription}
        </p>
        <div className="mt-5 flex items-center justify-end">
          <span className="inline-flex items-center gap-1 text-[13.5px] font-medium text-[var(--brand)] transition group-hover:gap-2">
            {isEn ? "View series" : "查看系列"}
            <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
