"use client";

import * as React from "react";
import { useLocale } from "next-intl";
import { ArrowRight, Search } from "lucide-react";
import { useRouter } from "@/i18n/navigation";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Kbd } from "@/components/ui/separator";
import { RESEARCH_STAGES, type ResearchStageKey } from "@/lib/research-stages";

interface SearchHit {
  id: string;
  kind: "prompt" | "skill" | "tool";
  title: string;
  description: string;
  stage: ResearchStageKey;
  href: string;
}

interface SearchPayload {
  prompts: SearchHit[];
  skills: SearchHit[];
  tools: SearchHit[];
}

export default function CommandSearch({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const locale = useLocale();
  const isEn = locale === "en";
  const router = useRouter();
  const [query, setQuery] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [results, setResults] = React.useState<SearchPayload>({
    prompts: [],
    skills: [],
    tools: [],
  });
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
    }
    function handleCustomOpen() {
      onOpenChange(true);
    }

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("econagora:open-search", handleCustomOpen);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("econagora:open-search", handleCustomOpen);
    };
  }, [open, onOpenChange]);

  React.useEffect(() => {
    if (!open) return;
    const id = setTimeout(() => {
      inputRef.current?.focus();
    }, 30);
    return () => clearTimeout(id);
  }, [open]);

  React.useEffect(() => {
    const q = query.trim();
    if (!open) return;
    if (!q) {
      setResults({ prompts: [], skills: [], tools: [] });
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
        if (!res.ok) throw new Error("Search failed");
        const payload = (await res.json()) as SearchPayload;
        if (!cancelled) {
          setResults({
            prompts: payload.prompts ?? [],
            skills: payload.skills ?? [],
            tools: payload.tools ?? [],
          });
        }
      } catch {
        if (!cancelled) {
          setResults({ prompts: [], skills: [], tools: [] });
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, 200);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query, open]);

  function navigateTo(href: string) {
    onOpenChange(false);
    router.push(href);
  }

  const totalHits =
    results.prompts.length + results.skills.length + results.tools.length;

  const groups: Array<{
    key: keyof SearchPayload;
    title: string;
    items: SearchHit[];
  }> = [
    {
      key: "skills",
      title: isEn ? "Skills" : "技能库",
      items: results.skills,
    },
    {
      key: "prompts",
      title: isEn ? "Prompts" : "提示词库",
      items: results.prompts,
    },
    {
      key: "tools",
      title: isEn ? "Open-Source Tools" : "开源工具",
      items: results.tools,
    },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showCloseButton={false} className="max-w-xl overflow-hidden p-0">
        <DialogTitle className="sr-only">
          {isEn ? "Search EconAgora" : "全站搜索"}
        </DialogTitle>
        <DialogDescription className="sr-only">
          {isEn
            ? "Search across prompts, agent skills, and open-source tools."
            : "搜索全站提示词、智能体技能与开源工具"}
        </DialogDescription>

        <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[var(--muted-foreground)]" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && query.trim()) {
                e.preventDefault();
                navigateTo(`/skills?search=${encodeURIComponent(query.trim())}`);
              }
            }}
            placeholder={
              isEn
                ? "Search DID, Stata, literature review, referee reply..."
                : "你想用 AI 做什么？（支持 双重差分 / 工具变量 / 返修 / 三线表…）"
            }
            className="w-full bg-transparent text-[14px] text-[var(--foreground)] placeholder:text-[var(--placeholder)] focus:outline-none"
          />
          <Kbd>ESC</Kbd>
        </div>

        <div className="max-h-[380px] overflow-y-auto p-3">
          {!query.trim() ? (
            <div className="space-y-3 p-1">
              <div className="text-[11px] font-medium text-[var(--muted-foreground)]">
                {isEn ? "Jump to Research Stage" : "按研究阶段直达"}
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {RESEARCH_STAGES.map((stage) => (
                  <button
                    key={stage.key}
                    type="button"
                    onClick={() =>
                      navigateTo(`/skills?category=${encodeURIComponent(stage.key)}`)
                    }
                    className="flex items-center justify-between rounded-[10px] border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-left text-[12.5px] font-medium text-[var(--foreground)] transition-colors hover:border-[var(--brand-border)] hover:bg-[var(--brand-soft)] cursor-pointer"
                  >
                    <span>
                      <span className="mr-1.5 font-mono text-[10.5px] text-[var(--muted-foreground)]">
                        {stage.index}
                      </span>
                      {isEn ? stage.labelEn : stage.labelZh}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-[var(--muted-foreground)]" />
                  </button>
                ))}
              </div>
              <div className="pt-1 text-[11px] text-[var(--muted-foreground)]">
                {isEn ? "Quick searches: " : "高频词："}
                {["DID", "Stata", "三线表", "审稿意见"].map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="mr-1.5 rounded-full border border-[var(--border)] bg-[var(--card)] px-2.5 py-0.5 text-[11px] text-[var(--foreground)] hover:border-[var(--brand-border)] cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : loading ? (
            <div className="py-8 text-center text-[13px] text-[var(--muted-foreground)]">
              {isEn ? "Searching..." : "检索中..."}
            </div>
          ) : totalHits === 0 ? (
            <div className="py-8 text-center">
              <p className="text-[13.5px] text-[var(--muted-foreground)]">
                {isEn
                  ? `No quick hits for "${query.trim()}".`
                  : `未直接命中「${query.trim()}」`}
              </p>
              <button
                type="button"
                onClick={() =>
                  navigateTo(`/skills?search=${encodeURIComponent(query.trim())}`)
                }
                className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--primary)] px-4 py-1.5 text-xs font-medium text-[var(--primary-foreground)] cursor-pointer"
              >
                <span>
                  {isEn ? "Search in Skills Archive" : "去技能库全文检索"}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {groups.map(
                (group) =>
                  group.items.length > 0 && (
                    <div key={group.key}>
                      <div className="mb-1.5 px-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
                        {group.title}
                      </div>
                      <div className="space-y-1">
                        {group.items.map((item) => (
                          <button
                            key={`${item.kind}-${item.id}`}
                            type="button"
                            onClick={() => navigateTo(item.href)}
                            className="flex w-full items-center justify-between gap-3 rounded-[10px] px-2.5 py-2 text-left transition-colors hover:bg-[var(--accent)] cursor-pointer"
                          >
                            <div className="min-w-0 flex-1">
                              <div className="truncate text-[13.5px] font-medium text-[var(--foreground)]">
                                {item.title}
                              </div>
                              {item.description && (
                                <div className="truncate text-[11.5px] text-[var(--muted-foreground)]">
                                  {item.description}
                                </div>
                              )}
                            </div>
                            <Badge variant="default">{item.stage}</Badge>
                          </button>
                        ))}
                      </div>
                    </div>
                  ),
              )}
              <div className="border-t border-[var(--border)] pt-2 text-right">
                <button
                  type="button"
                  onClick={() =>
                    navigateTo(`/skills?search=${encodeURIComponent(query.trim())}`)
                  }
                  className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-[var(--brand)] hover:underline cursor-pointer"
                >
                  <span>
                    {isEn ? "View all matching skills →" : "进入技能库查看全部结果 →"}
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
