"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

export interface SegmentedTabOption<T extends string> {
  value: T;
  label: string;
}

interface SegmentedTabsProps<T extends string> {
  options: ReadonlyArray<SegmentedTabOption<T>>;
  value: T;
  onChange: (value: T) => void;
  ariaLabel?: string;
  className?: string;
}

export function SegmentedTabs<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  className,
}: SegmentedTabsProps<T>) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const buttonRefs = React.useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicator, setIndicator] = React.useState<{
    left: number;
    width: number;
    ready: boolean;
  }>({ left: 0, width: 0, ready: false });
  const hasMeasuredRef = React.useRef(false);
  const [animateSlide, setAnimateSlide] = React.useState(false);

  const measure = React.useCallback(() => {
    const activeBtn = buttonRefs.current[value];
    if (!activeBtn) return;
    const nextLeft = activeBtn.offsetLeft;
    const nextWidth = activeBtn.offsetWidth;
    setIndicator((prev) => {
      if (
        prev.ready &&
        prev.left === nextLeft &&
        prev.width === nextWidth
      ) {
        return prev;
      }
      return { left: nextLeft, width: nextWidth, ready: true };
    });
    if (!hasMeasuredRef.current) {
      hasMeasuredRef.current = true;
      requestAnimationFrame(() => {
        setAnimateSlide(true);
      });
    }
  }, [value]);

  React.useLayoutEffect(() => {
    measure();
  }, [measure, options]);

  React.useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure]);

  return (
    <div
      ref={containerRef}
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        "relative inline-flex shrink-0 items-center rounded-full border border-black/[0.075] bg-[#fffefb]/90 p-1 shadow-[0_1px_2px_rgba(0,0,0,0.03),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-sm select-none",
        className,
      )}
    >
      {/* Sliding Active Pill */}
      <span
        aria-hidden="true"
        style={{
          transform: `translate3d(${indicator.left}px, 0, 0)`,
          width: `${indicator.width}px`,
          opacity: indicator.ready ? 1 : 0,
          transition: animateSlide
            ? "transform 320ms cubic-bezier(0.22, 1, 0.36, 1), width 320ms cubic-bezier(0.22, 1, 0.36, 1), opacity 150ms ease"
            : "none",
        }}
        className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full bg-[var(--primary)] shadow-[0_2px_8px_-2px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.16)]"
      />

      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            ref={(node) => {
              buttonRefs.current[opt.value] = node;
            }}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => {
              if (opt.value !== value) onChange(opt.value);
            }}
            className={cn(
              "relative z-10 rounded-full px-4 py-1.5 text-[12.5px] font-medium tracking-[-0.005em] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]/30",
              active
                ? "text-[var(--primary-foreground)]"
                : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]",
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
