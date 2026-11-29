import * as React from "react";
import { cn } from "@/lib/cn";

export function Empty({
  icon,
  title,
  description,
  actions,
  footer,
  className,
}: {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  actions?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-[14px] border border-dashed border-black/[0.14] bg-[var(--card)] px-6 py-12 text-center",
        className,
      )}
    >
      {icon && (
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-[12px] border border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)]">
          {icon}
        </div>
      )}
      <h3 className="font-heading text-lg font-bold text-[var(--foreground)]">
        {title}
      </h3>
      {description && (
        <p className="mt-1.5 max-w-md text-[13.5px] leading-relaxed text-[var(--muted-foreground)]">
          {description}
        </p>
      )}
      {actions && (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
          {actions}
        </div>
      )}
      {footer && (
        <div className="mt-4 text-xs text-[var(--muted-foreground)]">
          {footer}
        </div>
      )}
    </div>
  );
}
