import { ChevronLeft, ChevronRight } from "lucide-react";
import { shopContent as t } from "@/content/shop";
import { buildShopHref, getPageItems, type ShopHrefOptions } from "@/lib/shop";
import {
  Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink,
} from "@/components/ui/pagination";

const nf = new Intl.NumberFormat("fa-IR");
const disabled = "inline-flex size-9 items-center justify-center text-muted-foreground opacity-40";

export function ShopPagination({
  current, totalPages, base,
}: { current: number; totalPages: number; base: Omit<ShopHrefOptions, "page"> }) {
  if (totalPages <= 1) return null;
  const href = (page: number) => buildShopHref({ ...base, page });
  return (
    <Pagination aria-label={t.pagination.label} className="mt-10">
      <PaginationContent>
        <PaginationItem>
          {current > 1 ? (
            <PaginationLink href={href(current - 1)} aria-label={t.pagination.previous}>
              <ChevronRight className="size-4" />
            </PaginationLink>
          ) : (
            <span aria-disabled="true" className={disabled}><ChevronRight className="size-4" /></span>
          )}
        </PaginationItem>
        {getPageItems(current, totalPages).map((p, i) =>
          p === "gap" ? (
            <PaginationItem key={`gap-${i}`}><PaginationEllipsis /></PaginationItem>
          ) : (
            <PaginationItem key={p}>
              <PaginationLink href={href(p)} isActive={p === current}
                aria-label={`${t.pagination.page} ${nf.format(p)}`}>
                {nf.format(p)}
              </PaginationLink>
            </PaginationItem>
          ),
        )}
        <PaginationItem>
          {current < totalPages ? (
            <PaginationLink href={href(current + 1)} aria-label={t.pagination.next}>
              <ChevronLeft className="size-4" />
            </PaginationLink>
          ) : (
            <span aria-disabled="true" className={disabled}><ChevronLeft className="size-4" /></span>
          )}
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
