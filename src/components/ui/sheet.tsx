"use client";

import * as React from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";

export const Sheet = BaseDialog.Root;
export const SheetTrigger = BaseDialog.Trigger;
export const SheetClose = BaseDialog.Close;

export const SheetContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof BaseDialog.Popup> & {
    side?: "bottom" | "right" | "left";
    showCloseButton?: boolean;
  }
>(({ className, children, side = "bottom", showCloseButton = true, ...props }, ref) => (
  <BaseDialog.Portal>
    <BaseDialog.Backdrop className="fixed inset-0 z-50 bg-[#171717]/26 backdrop-blur-[3px] transition-opacity duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
    <BaseDialog.Viewport
      className={cn(
        "fixed inset-0 z-50 flex",
        side === "bottom" && "items-end justify-center",
        side === "right" && "items-stretch justify-end",
        side === "left" && "items-stretch justify-start",
      )}
    >
      <BaseDialog.Popup
        ref={ref}
        className={cn(
          "relative bg-[var(--card)] text-[var(--card-foreground)] shadow-[0_-12px_40px_-10px_rgba(0,0,0,0.28)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none",
          side === "bottom" &&
            "max-h-[82vh] w-full overflow-y-auto rounded-t-[18px] border-t border-[var(--border)] px-5 pt-3 pb-6 data-[ending-style]:translate-y-full data-[starting-style]:translate-y-full",
          side === "right" &&
            "h-full w-full max-w-sm overflow-y-auto border-l border-[var(--border)] p-5 data-[ending-style]:translate-x-full data-[starting-style]:translate-x-full",
          side === "left" &&
            "h-full w-full max-w-sm overflow-y-auto border-r border-[var(--border)] p-5 data-[ending-style]:-translate-x-full data-[starting-style]:-translate-x-full",
          className,
        )}
        {...props}
      >
        {side === "bottom" && (
          <div className="mx-auto mb-3 h-1 w-9 rounded-full bg-black/15" />
        )}
        {showCloseButton && (
          <BaseDialog.Close
            aria-label="Close"
            className="absolute top-3.5 right-3.5 inline-flex h-7 w-7 items-center justify-center rounded-full text-[var(--muted-foreground)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--foreground)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </BaseDialog.Close>
        )}
        {children}
      </BaseDialog.Popup>
    </BaseDialog.Viewport>
  </BaseDialog.Portal>
));
SheetContent.displayName = "SheetContent";
