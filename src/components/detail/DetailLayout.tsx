import * as React from "react";
import PageShell from "@/components/layout/PageShell";
import { Breadcrumb, type BreadcrumbItem } from "@/components/ui/breadcrumb";

interface DetailLayoutProps {
  breadcrumbs: BreadcrumbItem[];
  header: React.ReactNode;
  toc?: React.ReactNode;
  children: React.ReactNode;
  sidebar: React.ReactNode;
}

export default function DetailLayout({
  breadcrumbs,
  header,
  toc,
  children,
  sidebar,
}: DetailLayoutProps) {
  return (
    <PageShell width="7xl" className="pb-20">
      <div className="mb-6">
        <Breadcrumb items={breadcrumbs} />
      </div>

      <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
        {toc && (
          <aside className="hidden xl:block w-[176px] shrink-0">
            <div className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto toc-scroll">
              {toc}
            </div>
          </aside>
        )}

        <div className="min-w-0 flex-1">
          {header}
          <div className="mt-6 space-y-8">{children}</div>
        </div>

        <aside className="w-full shrink-0 lg:w-72 lg:sticky lg:top-24">
          {sidebar}
        </aside>
      </div>
    </PageShell>
  );
}
