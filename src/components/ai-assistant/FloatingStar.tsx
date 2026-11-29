"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { useMounted } from "@/hooks/useMounted";

interface FloatingStarProps {
  onClick: () => void;
}

export default function FloatingStar({ onClick }: FloatingStarProps) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const t = useTranslations("aiAssistant");
  const mounted = useMounted();
  const [hoverBubble, setHoverBubble] = useState(false);

  if (!mounted) return null;

  return (
    <div
      className="fixed bottom-6 right-6 flex items-center gap-2.5"
      style={{ zIndex: 2147483647 }}
    >
      {hoverBubble && (
        <div
          className="px-3 py-1.5 rounded-full text-xs whitespace-nowrap"
          style={{
            background: isDark
              ? "rgba(24,24,24,0.92)"
              : "rgba(255,254,251,0.95)",
            border: isDark
              ? "1px solid rgba(255,255,255,0.12)"
              : "1px solid rgba(0,0,0,0.08)",
            boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
            backdropFilter: "blur(12px)",
            color: isDark ? "rgba(255,255,255,0.85)" : "rgba(23,23,23,0.8)",
          }}
        >
          {t("hoverHint")}
        </div>
      )}

      <button
        type="button"
        onClick={onClick}
        onMouseEnter={() => setHoverBubble(true)}
        onMouseLeave={() => setHoverBubble(false)}
        className="flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-150 hover:scale-105 active:scale-95 cursor-pointer select-none"
        style={{
          fontSize: 18,
          backgroundColor: isDark ? "rgba(24,24,24,0.85)" : "#fffefb",
          borderColor: isDark ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.09)",
          color: isDark ? "#fff" : "#1f3a5f",
          boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
        }}
        aria-label="AI Assistant"
      >
        ✦
      </button>
    </div>
  );
}
