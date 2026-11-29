import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

export const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold leading-4 tracking-[0.01em] whitespace-nowrap transition-colors duration-150",
  {
    variants: {
      variant: {
        default:
          "border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)]",
        brand:
          "border-[var(--brand-border)] bg-[var(--brand-soft)] text-[var(--brand)]",
        muted:
          "border-transparent bg-[var(--muted)] text-[var(--muted-foreground)]",
        dark:
          "border-transparent bg-[var(--primary)] text-[var(--primary-foreground)]",
        warning:
          "border-[var(--warning)]/25 bg-[var(--warning)]/10 text-[var(--warning-foreground)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
