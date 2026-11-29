import PageShell from "@/components/layout/PageShell";
import { Skeleton } from "@/components/ui/skeleton";

export default function ToolDetailLoading() {
  return (
    <PageShell width="7xl" className="pb-20">
      {/* Breadcrumb skeleton */}
      <div className="mb-6 flex items-center gap-2">
        <Skeleton className="h-3.5 w-10 rounded-[5px]" />
        <Skeleton className="h-3.5 w-2 rounded-[3px] opacity-40" />
        <Skeleton className="h-3.5 w-20 rounded-[5px]" />
        <Skeleton className="h-3.5 w-2 rounded-[3px] opacity-40" />
        <Skeleton className="h-3.5 w-16 rounded-[5px]" />
        <Skeleton className="h-3.5 w-2 rounded-[3px] opacity-40" />
        <Skeleton className="h-3.5 w-32 rounded-[5px]" />
      </div>

      {/* Header skeleton */}
      <header className="mb-6">
        <div className="mb-4 flex flex-wrap items-center gap-2.5">
          <Skeleton className="h-6 w-20 rounded-full" />
          <Skeleton className="h-5 w-16 rounded-full" />
          <Skeleton className="h-5 w-16 rounded-full" />
        </div>
        <Skeleton className="h-10 w-2/3 max-w-lg rounded-[8px]" />
        <div className="mt-4 space-y-2 max-w-2xl">
          <Skeleton className="h-4 w-full rounded-[6px]" />
          <Skeleton className="h-4 w-4/5 rounded-[6px]" />
        </div>
        <div className="mt-5 flex items-center gap-2.5">
          <Skeleton className="h-6 w-6 rounded-full" />
          <Skeleton className="h-4 w-28 rounded-[5px]" />
        </div>
      </header>

      {/* Safety notice bar */}
      <Skeleton className="h-12 w-full rounded-[12px] border border-[var(--border)] bg-[var(--card)]/70" />

      {/* 3-column body skeleton */}
      <div className="mt-6 flex gap-6 xl:gap-8">
        <aside className="hidden lg:block flex-shrink-0 w-[130px] xl:w-[150px] space-y-2.5 pt-1">
          <Skeleton className="mb-3 h-3.5 w-14 rounded-[5px]" />
          <Skeleton className="h-3.5 w-28 rounded-[5px]" />
          <Skeleton className="h-3.5 w-24 rounded-[5px]" />
          <Skeleton className="h-3.5 w-28 rounded-[5px]" />
          <Skeleton className="h-3.5 w-20 rounded-[5px]" />
        </aside>

        <div className="flex-1 min-w-0 space-y-4 rounded-[14px] border border-[var(--border)] bg-[var(--card)] p-6 shadow-[0_1px_0_rgba(0,0,0,0.04)] md:p-8">
          <Skeleton className="h-6 w-1/3 rounded-[6px]" />
          <div className="space-y-2.5">
            <Skeleton className="h-4 w-full rounded-[5px]" />
            <Skeleton className="h-4 w-11/12 rounded-[5px]" />
            <Skeleton className="h-4 w-4/5 rounded-[5px]" />
          </div>
          <Skeleton className="h-28 w-full rounded-[10px]" />
          <div className="space-y-2.5">
            <Skeleton className="h-4 w-full rounded-[5px]" />
            <Skeleton className="h-4 w-3/4 rounded-[5px]" />
          </div>
        </div>

        <aside className="hidden xl:block flex-shrink-0 w-[240px] space-y-4">
          <div className="space-y-3 rounded-[14px] border border-[var(--border)] bg-[var(--card)] p-4 shadow-[0_1px_0_rgba(0,0,0,0.04)]">
            <Skeleton className="h-4 w-24 rounded-[5px]" />
            <Skeleton className="h-9 w-full rounded-full" />
          </div>
          <div className="space-y-3 rounded-[14px] border border-[var(--border)] bg-[var(--card)] p-4 shadow-[0_1px_0_rgba(0,0,0,0.04)]">
            <Skeleton className="h-4 w-20 rounded-[5px]" />
            <Skeleton className="h-3.5 w-full rounded-[5px]" />
            <Skeleton className="h-3.5 w-4/5 rounded-[5px]" />
            <Skeleton className="h-3.5 w-3/4 rounded-[5px]" />
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
