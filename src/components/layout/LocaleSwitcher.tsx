"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";

const LOCALES = [
  { code: "zh", label: "中文" },
  { code: "en", label: "English" },
] as const;

export default function LocaleSwitcher({
  isHome = false,
}: {
  isHome?: boolean;
}) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  function switchTo(code: string) {
    router.push(pathname, { locale: code });
    setOpen(false);
  }

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Switch language"
        className={`inline-flex h-8.5 w-8.5 items-center justify-center rounded-full border transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-94 cursor-pointer ${
          isHome
            ? "border-white/12 text-white/80 hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
            : "border-[var(--input)] bg-black/[0.02] text-[var(--muted-foreground)] hover:border-black/[0.18] hover:bg-[#fffefb] hover:text-[var(--foreground)] hover:shadow-[0_3px_10px_-3px_rgba(0,0,0,0.07)]"
        }`}
      >
        <svg
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      </button>

      <div
        className={`absolute right-0 mt-2.5 min-w-[144px] origin-top-right overflow-hidden rounded-[14px] border backdrop-blur-xl ${
          isHome
            ? "border-white/[0.08] bg-[#111113]/92 shadow-[0_16px_48px_rgba(0,0,0,0.6)]"
            : "border-black/[0.08] bg-[#fffefb]/96 shadow-[0_14px_36px_-10px_rgba(0,0,0,0.16)]"
        }`}
        style={{
          opacity: open ? 1 : 0,
          transform: open
            ? "scale(1) translateY(0)"
            : "scale(0.95) translateY(-6px)",
          transition:
            "opacity 220ms cubic-bezier(0.16, 1, 0.3, 1), transform 220ms cubic-bezier(0.16, 1, 0.3, 1)",
          pointerEvents: open ? "auto" : "none",
        }}
      >
        <div className="p-1.5">
          {LOCALES.map(({ code, label }) => {
            const active = locale === code;
            return (
              <button
                key={code}
                type="button"
                onClick={() => switchTo(code)}
                className={`flex w-full items-center gap-2.5 rounded-[10px] px-3 py-2 text-[13px] font-medium transition-colors duration-150 cursor-pointer ${
                  active
                    ? isHome
                      ? "bg-white/[0.1] text-white"
                      : "bg-[#171717]/[0.065] font-semibold text-[var(--foreground)]"
                    : isHome
                      ? "text-white/55 hover:bg-white/[0.05] hover:text-white"
                      : "text-[var(--muted-foreground)] hover:bg-black/[0.035] hover:text-[var(--foreground)]"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full transition-transform duration-200 ${
                    active
                      ? isHome
                        ? "scale-125 bg-white"
                        : "scale-125 bg-[var(--brand)]"
                      : isHome
                        ? "bg-white/20"
                        : "bg-black/20"
                  }`}
                />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
