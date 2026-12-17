import { Fragment } from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { checkoutContent as t } from "@/content/checkout";
import {
  Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

const trail = [
  { label: t.breadcrumb.home, href: "/" },
  { label: t.breadcrumb.shop, href: "/shop" },
  { label: t.breadcrumb.cart, href: "/cart" },
  { label: t.breadcrumb.current },
];

export function CheckoutBreadcrumb() {
  return (
    <Breadcrumb aria-label={t.breadcrumb.label}>
      <BreadcrumbList>
        {trail.map((c, i) => (
          <Fragment key={c.label}>
            {i > 0 && <BreadcrumbSeparator><ChevronLeft className="size-4" /></BreadcrumbSeparator>}
            <BreadcrumbItem>
              {"href" in c ? (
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
