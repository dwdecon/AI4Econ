"use client";

import * as React from "react";
import { Check } from "lucide-react";

interface ToastItem {
  id: number;
  message: string;
  exiting?: boolean;
}

interface ToastContextValue {
  showToast: (message: string, durationMs?: number) => void;
}

const ToastContext = React.createContext<ToastContextValue>({
  showToast: () => {},
});

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<ToastItem[]>([]);
  const nextId = React.useRef(1);

  const showToast = React.useCallback((message: string, durationMs = 2200) => {
    const id = nextId.current++;
    const cleanMessage = message.replace(/^[✓✔]\s*|\s*[✓✔]$/g, "").trim();
    setToasts((prev) => [
      ...prev.slice(-2),
      { id, message: cleanMessage || message, exiting: false },
    ]);
    window.setTimeout(() => {
      setToasts((prev) =>
        prev.map((item) => (item.id === id ? { ...item, exiting: true } : item)),
      );
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 200);
    }, Math.max(400, durationMs - 200));
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed right-6 bottom-6 z-[100] flex flex-col items-end gap-2"
      >
        {toasts.map((item) => (
          <div
            key={item.id}
            className={`animate-toast-enter pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#171717]/95 px-4 py-2 text-[13px] font-medium text-[#fafaf8] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-md transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              item.exiting ? "translate-y-1.5 scale-95 opacity-0" : ""
            }`}
          >
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
              <Check className="animate-icon-pop h-3 w-3 stroke-[2.5]" />
            </span>
            <span>{item.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return React.useContext(ToastContext);
}
