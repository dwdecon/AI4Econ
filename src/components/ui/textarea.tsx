import * as React from "react";
import { cn } from "@/lib/cn";

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "flex min-h-[96px] w-full rounded-[8px] border border-[var(--input)] bg-black/[0.025] px-3 py-2 text-[13px] leading-relaxed text-[var(--foreground)] placeholder:text-[var(--placeholder)] transition-colors duration-150 focus:border-[var(--brand)] focus:bg-[#fffefb] focus:outline-none focus:ring-3 focus:ring-[var(--brand)]/15 disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  ),
);
Textarea.displayName = "Textarea";
