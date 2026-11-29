import * as React from "react";
import { cn } from "@/lib/cn";

export function Frame({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="frame"
      className={cn(
        "relative flex flex-col rounded-2xl border border-black/[0.055] bg-black/[0.025] p-1.5 transition-colors duration-150",
        className,
      )}
      {...props}
    />
  );
}

export function FrameHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <header
      data-slot="frame-header"
      className={cn("flex flex-col gap-1 px-2.5 py-2", className)}
      {...props}
    />
  );
}

export function FrameTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      data-slot="frame-title"
      className={cn("text-sm font-medium text-[var(--foreground)]", className)}
      {...props}
    />
  );
}

export function FrameDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      data-slot="frame-description"
      className={cn("text-xs text-[var(--muted-foreground)]", className)}
      {...props}
    />
  );
}

export function FramePanel({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="frame-panel"
      className={cn(
        "relative rounded-[11px] border border-black/[0.08] bg-[var(--card)] bg-clip-padding shadow-[0_1px_2px_rgba(0,0,0,0.035)] transition-[border-color,background-color,box-shadow] duration-150",
        className,
      )}
      {...props}
    />
  );
}

export function FrameFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <footer
      data-slot="frame-footer"
      className={cn(
        "flex items-center justify-between gap-2 px-2 pt-2.5 pb-1",
        className,
      )}
      {...props}
    />
  );
}
