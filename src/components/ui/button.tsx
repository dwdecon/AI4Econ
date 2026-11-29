import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full font-medium transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]/30",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--primary)] text-[var(--primary-foreground)] shadow-[0_1px_2px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.16)] hover:bg-[#262626] hover:shadow-[0_4px_12px_-2px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.16)]",
        outline:
          "border border-[var(--input)] bg-[var(--card)] text-[var(--foreground)] shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:bg-[#fffefb] hover:border-black/20 hover:shadow-[0_3px_10px_-3px_rgba(0,0,0,0.08)]",
        ghost:
          "bg-transparent text-[var(--muted-foreground)] hover:bg-black/[0.045] hover:text-[var(--foreground)]",
        brand:
          "bg-[var(--brand)] text-[#f4f1ea] shadow-[0_1px_2px_rgba(31,58,95,0.2),inset_0_1px_0_rgba(255,255,255,0.16)] hover:bg-[#19304f] hover:shadow-[0_4px_12px_-2px_rgba(31,58,95,0.3)]",
        destructive:
          "border border-[var(--destructive)]/25 bg-[var(--destructive)]/8 text-[var(--destructive)] hover:bg-[var(--destructive)]/14",
      },
      size: {
        xs: "h-6 px-2.5 text-[11px]",
        sm: "h-8 px-3.5 text-xs",
        default: "h-9 px-4 text-[13px]",
        lg: "h-10 px-5 text-sm",
        icon: "h-8 w-8 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  ),
);
Button.displayName = "Button";
