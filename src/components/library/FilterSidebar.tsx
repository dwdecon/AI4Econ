"use client";

import * as React from "react";
import { PanelLeftClose } from "lucide-react";

export interface FilterOption {
  value: string;
  label: string;
  count: number;
  badgePrefix?: string;
}

export interface FilterGroup {
  id: string;
  title: string;
  paramKey: string;
  includeAllOption?: boolean;
  allLabel?: string;
  allCount?: number;
  collapsibleLimit?: number;
  options: FilterOption[];
}

function renderRadioRow({
  opt,
  selected,
  onSelect,
  paramKey,
}: {
  opt: FilterOption;
  selected: boolean;
  onSelect: (paramKey: string, value: string | null) => void;
  paramKey: string;
}) {
  return (
    <button
      key={opt.value}
      type="button"
      onClick={() => onSelect(paramKey, selected ? null : opt.value)}
      className={`flex w-full items-center gap-2.5 rounded-[7px] px-1.5 py-1.5 text-left text-[13px] transition-colors duration-150 cursor-pointer ${
        selected
          ? "bg-[var(--brand-soft)] font-semibold text-[var(--brand)]"
          : "text-[#2a2926] hover:bg-[var(--accent)]"
      }`}
    >
      <span
        className={`h-3.5 w-3.5 shrink-0 rounded-full transition-[border-color,border-width] duration-150 ${
          selected
            ? "border-[4.5px] border-[var(--brand)] bg-[var(--card)]"
            : "border border-black/20 bg-[var(--card)]"
        }`}
      />
      <span className="flex-1 truncate">
        {opt.badgePrefix && (
          <span className="mr-1.5 font-mono text-[10.5px] opacity-60">
            {opt.badgePrefix}
          </span>
        )}
        {opt.label}
      </span>
      <span className="font-mono text-[11px] text-[var(--muted-foreground)] tabular-nums">
        {opt.count}
      </span>
    </button>
  );
}

export function FilterSidebar({
  groups,
  activeValues,
  onSelect,
  onToggleCollapse,
  locale,
  inSheet = false,
}: {
  groups: FilterGroup[];
  activeValues: Record<string, string>;
  onSelect: (paramKey: string, value: string | null) => void;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
  locale: string;
  inSheet?: boolean;
}) {
  const isEn = locale === "en";
  const [expandedGroups, setExpandedGroups] = React.useState<
    Record<string, boolean>
  >({});

  return (
    <aside className={inSheet ? "w-full" : "w-[228px] shrink-0 pr-4"}>
      {!inSheet && (
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[13px] font-semibold text-[var(--foreground)]">
            {isEn ? "Filters" : "筛选"}
          </span>
          {onToggleCollapse && (
            <button
              type="button"
              onClick={onToggleCollapse}
              title={isEn ? "Collapse filters" : "收起筛选栏"}
              aria-label={isEn ? "Collapse filters" : "收起筛选栏"}
              className="inline-flex h-7 w-7 items-center justify-center rounded-[7px] text-[var(--muted-foreground)] transition-colors duration-150 hover:bg-[var(--accent)] hover:text-[var(--foreground)] cursor-pointer"
            >
              <PanelLeftClose className="h-4 w-4" />
            </button>
          )}
        </div>
      )}

      <div className="divide-y divide-[var(--border)]">
        {groups.map((group) => {
          const activeVal = activeValues[group.paramKey] || "";
          const isExpanded = Boolean(expandedGroups[group.id]);
          const limit = group.collapsibleLimit;
          const primaryOptions = limit
            ? group.options.slice(0, limit)
            : group.options;
          const extraOptions =
            limit && group.options.length > limit
              ? group.options.slice(limit)
              : [];

          if (group.options.length === 0 && !group.includeAllOption) {
            return null;
          }

          return (
            <div key={group.id} className="py-3 first:pt-2">
              <div className="mb-1.5 flex items-center justify-between text-[11px] font-medium text-[var(--muted-foreground)]">
                <span>{group.title}</span>
              </div>

              <div className="space-y-0.5">
                {group.includeAllOption && (
                  <button
                    type="button"
                    onClick={() => onSelect(group.paramKey, null)}
                    className={`flex w-full items-center gap-2.5 rounded-[7px] px-1.5 py-1.5 text-left text-[13px] transition-colors duration-150 cursor-pointer ${
                      !activeVal
                        ? "bg-[var(--brand-soft)] font-semibold text-[var(--brand)]"
                        : "text-[#2a2926] hover:bg-[var(--accent)]"
                    }`}
                  >
                    <span
                      className={`h-3.5 w-3.5 shrink-0 rounded-full transition-[border-color,border-width] duration-150 ${
                        !activeVal
                          ? "border-[4.5px] border-[var(--brand)] bg-[var(--card)]"
                          : "border border-black/20 bg-[var(--card)]"
                      }`}
                    />
                    <span className="flex-1 truncate">
                      {group.allLabel || (isEn ? "All" : "全部")}
                    </span>
                    {typeof group.allCount === "number" && (
                      <span className="font-mono text-[11px] text-[var(--muted-foreground)] tabular-nums">
                        {group.allCount}
                      </span>
                    )}
                  </button>
                )}

                {primaryOptions.map((opt) =>
                  renderRadioRow({
                    opt,
                    selected: activeVal === opt.value,
                    onSelect,
                    paramKey: group.paramKey,
                  }),
                )}

                {extraOptions.length > 0 && (
                  <>
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isExpanded
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="space-y-0.5 pt-0.5">
                          {extraOptions.map((opt) =>
                            renderRadioRow({
                              opt,
                              selected: activeVal === opt.value,
                              onSelect,
                              paramKey: group.paramKey,
                            }),
                          )}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setExpandedGroups((prev) => ({
                          ...prev,
                          [group.id]: !isExpanded,
                        }))
                      }
                      className="mt-1 px-1.5 py-1 text-[11.5px] font-medium text-[var(--muted-foreground)] transition-colors duration-150 hover:text-[var(--foreground)] cursor-pointer"
                    >
                      {isExpanded
                        ? isEn
                          ? "Show less"
                          : "收起部分标签"
                        : isEn
                          ? `Show all (${group.options.length})`
                          : `展开全部 ${group.options.length} 个标签`}
                    </button>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
