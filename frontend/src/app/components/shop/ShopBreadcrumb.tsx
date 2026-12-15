import { Fragment } from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { shopContent as t } from "@/content/shop";
import { buildShopHref } from "@/lib/shop";
import {
  Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import type { Category } from "@/types";

export function ShopBreadcrumb({ category, searching }: { category?: Category; searching: boolean }) {
  // همه‌ی آیتم‌ها به‌جز آخری لینک هستند
  const trail: { label: string; href?: string }[] = [{ label: t.breadcrumb.home, href: "/" }];
  if (category || searching) trail.push({ label: t.breadcrumb.shop, href: "/shop" });
  if (category && searching) trail.push({ label: category.name, href: buildShopHref({ categorySlug: category.slug }) });
  trail.push({
    label: searching ? t.breadcrumb.search : category ? category.name : t.breadcrumb.shop,
  });

  return (
    <Breadcrumb aria-label={t.breadcrumb.label}>
      <BreadcrumbList>
        {trail.map((c, i) => (
          <Fragment key={c.label + i}>
            {i > 0 && (
              <BreadcrumbSeparator>
                <ChevronLeft className="size-4" />
              </BreadcrumbSeparator>
            )}
            <BreadcrumbItem>
              {c.href ? (
                <BreadcrumbLink asChild><Link href={c.href}>{c.label}</Link></BreadcrumbLink>
              ) : (
                <BreadcrumbPage>{c.label}</BreadcrumbPage>
              )}
            </BreadcrumbItem>
          </Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
