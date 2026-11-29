import PageShell from "@/components/layout/PageShell";
import { Skeleton } from "@/components/ui/skeleton";

export default function SkillDetailLoading() {
  return (
    <PageShell width="7xl" className="pb-20">
      {/* Breadcrumb skeleton */}
      <div className="mb-6 flex items-center gap-2">
        <Skeleton className="h-3.5 w-10 rounded-[5px]" />
        <Skeleton className="h-3.5 w-2 rounded-[3px] opacity-40" />
        <Skeleton className="h-3.5 w-20 rounded-[5px]" />
        <Skeleton className="h-3.5 w-2 rounded-[3px] opacity-40" />
        <Skeleton className="h-3.5 w-14 rounded-[5px]" />
        <Skeleton className="h-3.5 w-2 rounded-[3px] opacity-40" />
        <Skeleton className="h-3.5 w-32 rounded-[5px]" />
      </div>

      <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
        {/* Left Sticky TOC skeleton */}
        <aside className="hidden xl:block w-[176px] shrink-0 space-y-2.5 pt-1">
          <Skeleton className="mb-3 h-3.5 w-16 rounded-[5px]" />
          <Skeleton className="h-3.5 w-36 rounded-[5px]" />
          <Skeleton className="h-3.5 w-28 rounded-[5px]" />
          <Skeleton className="h-3.5 w-32 rounded-[5px]" />
          <Skeleton className="h-3.5 w-24 rounded-[5px]" />
          <Skeleton className="h-3.5 w-36 rounded-[5px]" />
          <Skeleton className="h-3.5 w-28 rounded-[5px]" />
        </aside>

        {/* Center Main Workbench */}
        <div className="min-w-0 flex-1">
          {/* Header card matching SkillDetailPage */}
          <header className="mb-6 rounded-[14px] border border-[var(--border)] bg-[var(--card)] p-6 shadow-[0_1px_0_rgba(0,0,0,0.04)] md:p-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1fr)_316px] md:items-center">
              <div>
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <Skeleton className="h-6 w-28 rounded-full" />
                  <Skeleton className="h-6 w-24 rounded-full" />
                  <Skeleton className="h-6 w-24 rounded-full" />
                </div>

                <Skeleton className="h-8 w-3/4 rounded-[8px]" />
                <Skeleton className="mt-2.5 h-3.5 w-44 rounded-[5px]" />

                <div className="mt-4 space-y-2">
                  <Skeleton className="h-4 w-full rounded-[6px]" />
                  <Skeleton className="h-4 w-5/6 rounded-[6px]" />
                </div>

                <div className="mt-5 flex items-center gap-2.5">
                  <Skeleton className="h-6 w-6 rounded-full" />
                  <Skeleton className="h-4 w-28 rounded-[5px]" />
                </div>
              </div>

              <div>
                <Skeleton className="mb-1.5 h-3 w-16 rounded-[4px]" />
                <div className="h-[208px] rounded-[12px] border border-[var(--border)] bg-[#f3efe6]/75 p-4">
                  <Skeleton className="h-full w-full rounded-[8px] border border-black/[0.05] bg-[#fffefb]/85" />
                </div>
              </div>
            </div>
          </header>

          {/* Safety notice bar */}
          <Skeleton className="h-12 w-full rounded-[12px] border border-[var(--border)] bg-[var(--card)]/70" />

          {/* SKILL.md document card */}
          <section className="mt-6 mb-12">
            <Skeleton className="mb-4 h-3.5 w-40 rounded-[5px]" />
            <div className="space-y-4 rounded-[14px] border border-[var(--border)] bg-[var(--card)] p-6 shadow-[0_1px_0_rgba(0,0,0,0.04)] md:p-9">
              <Skeleton className="h-6 w-1/3 rounded-[6px]" />
              <div className="space-y-2.5">
                <Skeleton className="h-4 w-full rounded-[5px]" />
                <Skeleton className="h-4 w-11/12 rounded-[5px]" />
                <Skeleton className="h-4 w-4/5 rounded-[5px]" />
              </div>
              <Skeleton className="h-28 w-full rounded-[10px]" />
              <Skeleton className="h-5 w-1/4 rounded-[6px]" />
              <div className="space-y-2.5">
                <Skeleton className="h-4 w-full rounded-[5px]" />
                <Skeleton className="h-4 w-5/6 rounded-[5px]" />
                <Skeleton className="h-4 w-2/3 rounded-[5px]" />
              </div>
            </div>
          </section>
        </div>

        {/* Right sticky sidebar (desktop) */}
        <aside className="hidden lg:flex lg:w-[280px] lg:shrink-0 flex-col gap-4">
          <div className="space-y-3 rounded-[14px] border border-[var(--border)] bg-[var(--card)] p-4 shadow-[0_1px_0_rgba(0,0,0,0.04)]">
            <Skeleton className="h-4 w-28 rounded-[5px]" />
            <Skeleton className="h-9 w-full rounded-xl" />
            <Skeleton className="h-9 w-full rounded-full" />
          </div>
          <div className="space-y-3 rounded-[14px] border border-[var(--border)] bg-[var(--card)] p-4 shadow-[0_1px_0_rgba(0,0,0,0.04)]">
            <Skeleton className="h-4 w-20 rounded-[5px]" />
            <Skeleton className="h-3.5 w-full rounded-[5px]" />
            <Skeleton className="h-3.5 w-5/6 rounded-[5px]" />
            <Skeleton className="h-3.5 w-4/5 rounded-[5px]" />
            <Skeleton className="h-3.5 w-3/4 rounded-[5px]" />
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
