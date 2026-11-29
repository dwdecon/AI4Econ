import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "@/i18n/navigation";

function getPageNumbers(
  currentPage: number,
  totalPages: number,
): Array<number | "ellipsis"> {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  const pages: Array<number | "ellipsis"> = [1];
  if (currentPage > 3) pages.push("ellipsis");
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);
  for (let p = start; p <= end; p++) pages.push(p);
  if (currentPage < totalPages - 2) pages.push("ellipsis");
  pages.push(totalPages);
  return pages;
}

export default function Pagination({
  currentPage,
  totalPages,
  basePath,
  queryString = "",
  locale = "zh",
}: {
  currentPage: number;
  totalPages: number;
  basePath: string;
  queryString?: string;
  locale?: string;
}) {
  if (totalPages <= 1) return null;

  const isEn = locale === "en";
  const prevLabel = isEn ? "Previous" : "上一页";
  const nextLabel = isEn ? "Next" : "下一页";

  const hasPreviousPage = currentPage > 1;
  const hasNextPage = currentPage < totalPages;
  const pageNumbers = getPageNumbers(currentPage, totalPages);

  function buildHref(page: number) {
    const params = new URLSearchParams(queryString);
    if (page <= 1) {
      params.delete("page");
    } else {
      params.set("page", String(page));
    }
    const query = params.toString();
    return query ? `${basePath}?${query}` : basePath;
  }

  const navLinkClass =
    "inline-flex h-8.5 items-center gap-1 rounded-full border border-black/[0.09] bg-[#fffefb] px-3.5 text-[13px] font-medium text-[var(--foreground)] shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-[background-color,border-color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[1px] hover:border-black/20 hover:bg-white hover:shadow-[0_4px_10px_-3px_rgba(0,0,0,0.07)] active:scale-[0.97]";
  const disabledNavClass =
    "inline-flex h-8.5 cursor-not-allowed items-center gap-1 rounded-full border border-black/[0.05] bg-black/[0.025] px-3.5 text-[13px] text-[var(--muted-foreground)] opacity-55";

  return (
    <nav
      className="mt-10 flex flex-wrap items-center justify-center gap-2"
      aria-label="Pagination"
    >
      {hasPreviousPage ? (
        <Link href={buildHref(currentPage - 1)} className={navLinkClass}>
          <ChevronLeft className="h-3.5 w-3.5" />
          <span>{prevLabel}</span>
        </Link>
      ) : (
        <span className={disabledNavClass} aria-disabled="true">
          <ChevronLeft className="h-3.5 w-3.5" />
          <span>{prevLabel}</span>
        </span>
      )}

      <div className="hidden items-center gap-1 rounded-full border border-black/[0.06] bg-[#fffefb]/80 p-1 shadow-[0_1px_2px_rgba(0,0,0,0.02)] sm:flex">
        {pageNumbers.map((entry, idx) =>
          entry === "ellipsis" ? (
            <span
              key={`e-${idx}`}
              className="px-1.5 text-xs text-[var(--muted-foreground)]"
            >
              …
            </span>
          ) : (
            <Link
              key={entry}
              href={buildHref(entry)}
              aria-current={entry === currentPage ? "page" : undefined}
              className={`inline-flex h-7 min-w-7 items-center justify-center rounded-full px-2.5 text-[12.5px] tabular-nums transition-[background-color,color,box-shadow,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-95 ${
                entry === currentPage
                  ? "bg-[var(--primary)] font-semibold text-[var(--primary-foreground)] shadow-[0_2px_6px_-1px_rgba(0,0,0,0.22)]"
                  : "text-[var(--muted-foreground)] hover:bg-black/[0.045] hover:text-[var(--foreground)]"
              }`}
            >
              {entry}
            </Link>
          ),
        )}
      </div>

      <span className="px-2 text-xs text-[var(--muted-foreground)] sm:hidden">
        {isEn
          ? `Page ${currentPage} of ${totalPages}`
          : `第 ${currentPage} / ${totalPages} 页`}
      </span>

      {hasNextPage ? (
        <Link href={buildHref(currentPage + 1)} className={navLinkClass}>
          <span>{nextLabel}</span>
          <ChevronRight className="h-3.5 w-3.5" />
        </Link>
      ) : (
        <span className={disabledNavClass} aria-disabled="true">
          <span>{nextLabel}</span>
          <ChevronRight className="h-3.5 w-3.5" />
        </span>
      )}
    </nav>
  );
}
