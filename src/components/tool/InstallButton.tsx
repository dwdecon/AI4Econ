"use client";

import * as React from "react";
import { Check, Terminal } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { writeClipboardText } from "./CopyButton";

interface InstallButtonProps extends Omit<ButtonProps, "children"> {
  copyText: string;
  label?: string;
  copiedLabel?: string;
  hideToast?: boolean;
  stopPropagation?: boolean;
  onCopiedChange?: (copied: boolean) => void;
}

export default function InstallButton({
  copyText,
  label = "一键安装",
  copiedLabel = "已复制",
  hideToast = false,
  stopPropagation = false,
  onCopiedChange,
  variant = "default",
  size = "sm",
  className,
  onClick,
  ...props
}: InstallButtonProps) {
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
    await writeClipboardText(copyText);
    setCopied(true);
    onCopiedChange?.(true);
    if (!hideToast) {
      showToast(copiedLabel);
    }
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setCopied(false);
      onCopiedChange?.(false);
    }, 2200);
    onClick?.(event);
  }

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
      {copied ? (
        <Check className="animate-icon-pop h-3.5 w-3.5" />
      ) : (
        <Terminal className="h-3.5 w-3.5" />
      )}
      <span>{copied ? copiedLabel : label}</span>
    </Button>
  );
}
