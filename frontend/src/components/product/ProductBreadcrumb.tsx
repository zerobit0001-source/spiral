import { Fragment } from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { productContent as t } from "@/content/product";
import { buildShopHref } from "@/lib/shop";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import type { ProductDetail } from "@/types";

export function ProductBreadcrumb({ product }: { product: ProductDetail }) {
  const trail: { label: string; href?: string }[] = [
    { label: t.breadcrumb.home, href: "/" },
    { label: t.breadcrumb.shop, href: "/shop" },
    {
      label: product.category.name,
      href: buildShopHref({ categorySlug: product.category.slug }),
    },
    { label: product.name },
  ];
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
                <BreadcrumbLink href={c.href}>{c.label}</BreadcrumbLink>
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
