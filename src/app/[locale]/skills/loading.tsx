import PageShell from "@/components/layout/PageShell";
import { Skeleton } from "@/components/ui/skeleton";

export default function LibraryLoading() {
  return (
    <PageShell width="7xl" className="pb-20">
      <div className="flex flex-col lg:flex-row">
        <div className="hidden lg:block w-[228px] shrink-0 border-r border-[var(--border)] pr-4 mr-8 space-y-3">
          <Skeleton className="h-4 w-16" />
          {Array.from({ length: 7 }).map((_, i) => (
            <Skeleton key={i} className="h-7 w-full rounded-[7px]" />
          ))}
        </div>
        <div className="flex-1 space-y-8">
          <div className="flex items-start justify-between">
            <div className="space-y-2.5">
              <Skeleton className="h-8 w-48" />
              <Skeleton className="h-4 w-96 max-w-full" />
            </div>
            <Skeleton className="h-9 w-48 rounded-full" />
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="rounded-2xl border border-black/[0.055] bg-black/[0.025] p-1.5"
              >
                <Skeleton className="aspect-[16/10] w-full rounded-[11px]" />
                <div className="px-2 pt-2.5 pb-1">
                  <Skeleton className="h-4 w-2/3" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
