import * as React from "react";
import { cn } from "@/lib/cn";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      className={cn(
        "flex h-9 w-full rounded-[8px] border border-[var(--input)] bg-black/[0.025] px-3 py-1.5 text-[13px] text-[var(--foreground)] placeholder:text-[var(--placeholder)] transition-colors duration-150 focus:border-[var(--brand)] focus:bg-[#fffefb] focus:outline-none focus:ring-3 focus:ring-[var(--brand)]/15 disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = "Input";
