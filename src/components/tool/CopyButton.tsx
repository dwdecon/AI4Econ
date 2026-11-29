"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

export function fallbackCopyText(text: string) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "absolute";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  document.body.removeChild(textarea);
}

export async function writeClipboardText(text: string) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return;
    }
  } catch {
    // Fallback below
  }
  fallbackCopyText(text);
}

interface CopyButtonProps extends Omit<ButtonProps, "onCopy"> {
  text: string;
  label?: string;
  copiedLabel?: string;
  toastMessage?: string;
  stopPropagation?: boolean;
  onCopied?: () => void;
  showIcon?: boolean;
}

export default function CopyButton({
  text,
  label = "复制",
  copiedLabel = "已复制",
  toastMessage,
  stopPropagation = false,
  onCopied,
  showIcon = true,
  variant = "outline",
  size = "sm",
  className,
  onClick,
  ...props
}: CopyButtonProps) {
  const [copied, setCopied] = React.useState(false);
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const { showToast } = useToast();

  React.useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
    if (stopPropagation) {
      event.stopPropagation();
      event.preventDefault();
    }
    await writeClipboardText(text);
    setCopied(true);
    showToast(toastMessage || copiedLabel);
    onCopied?.();
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2000);
    onClick?.(event);
  }

  const displayCopiedLabel = showIcon
    ? copiedLabel.replace(/^[✓✔]\s*|\s*[✓✔]$/g, "").trim()
    : copiedLabel;

  return (
    <Button
      type="button"
      variant={copied ? "brand" : variant}
      size={size}
      data-prevent-navigation={stopPropagation ? "true" : undefined}
      onClick={handleClick}
      className={className}
      {...props}
    >
      {showIcon && (
        copied ? (
          <Check className="animate-icon-pop h-3.5 w-3.5" />
        ) : (
          <Copy className="h-3.5 w-3.5" />
        )
      )}
      <span>{copied ? displayCopiedLabel : label}</span>
    </Button>
  );
}
