import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { blogContent } from "@/content/blog";
import { formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";

interface BlogPaginationProps {
  page: number;
  totalPages: number;
  /** Path without query, e.g. "/blog" or "/blog/category/x". */
  basePath: string;
  /** Other query params to keep on every link (never includes `page`). */
  query?: Record<string, string>;
}

function pageItems(current: number, total: number): (number | "gap-start" | "gap-end")[] {
  const pages = new Set<number>([1, total, current - 1, current, current + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const items: (number | "gap-start" | "gap-end")[] = [];
  sorted.forEach((p, index) => {
    const prev = sorted[index - 1];
    if (prev !== undefined && p - prev > 1) {
      items.push(index === 1 ? "gap-start" : "gap-end");
    }
    items.push(p);
  });
  return items;
}

const control =
  "font-persian inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-lg px-3 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring";

export function BlogPagination({
  page,
  totalPages,
  basePath,
  query = {},
}: BlogPaginationProps) {
  if (totalPages <= 1) return null;

  const t = blogContent.pagination;

  function href(target: number): string {
    const params = new URLSearchParams(query);
    if (target > 1) params.set("page", String(target));
    const qs = params.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  }

  const hasPrev = page > 1;
  const hasNext = page < totalPages;

  return (
    <nav aria-label={t.label} className="mt-14 flex items-center justify-between gap-3 md:mt-16 md:justify-center">
      {/* In RTL, "previous" sits on the right and points right. */}
      {hasPrev ? (
        <Link
          href={href(page - 1)}
          rel="prev"
          className={cn(control, "ring-1 ring-foreground/15 hover:bg-secondary")}
        >
          <ChevronRight aria-hidden="true" className="size-4" />
          {t.previous}
        </Link>
      ) : (
        <span aria-disabled="true" className={cn(control, "pointer-events-none opacity-40 ring-1 ring-foreground/15")}>
          <ChevronRight aria-hidden="true" className="size-4" />
          {t.previous}
        </span>
      )}

      {/* Phones: compact status. */}
      <p className="font-persian text-sm text-muted-foreground sm:hidden" aria-current="page">
        {t.pageOf(page, totalPages)}
      </p>

      {/* Tablet and up: numbered pages. */}
      <ul className="hidden items-center gap-1 sm:flex">
        {pageItems(page, totalPages).map((item) =>
          typeof item === "number" ? (
            <li key={item}>
              {item === page ? (
                <span
                  aria-current="page"
                  className={cn(control, "bg-primary text-primary-foreground")}
                >
                  {formatNumber(item)}
                </span>
              ) : (
                <Link
                  href={href(item)}
                  aria-label={t.goToPage(item)}
                  className={cn(control, "hover:bg-secondary")}
                >
                  {formatNumber(item)}
                </Link>
              )}
            </li>
          ) : (
            <li key={item} aria-hidden="true" className="px-1 text-muted-foreground">
              …
            </li>
          )
        )}
      </ul>

      {hasNext ? (
        <Link
          href={href(page + 1)}
          rel="next"
          className={cn(control, "ring-1 ring-foreground/15 hover:bg-secondary")}
        >
          {t.next}
          <ChevronLeft aria-hidden="true" className="size-4" />
        </Link>
      ) : (
        <span aria-disabled="true" className={cn(control, "pointer-events-none opacity-40 ring-1 ring-foreground/15")}>
          {t.next}
          <ChevronLeft aria-hidden="true" className="size-4" />
        </span>
      )}
    </nav>
  );
}
