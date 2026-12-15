import type { Metadata } from "next";
import { shopContent as t } from "@/content/shop";
import {
  buildShopHref,
  parseShopQuery,
  type RawSearchParams,
} from "@/lib/shop";
import type { Category } from "@/types";

export function buildShopMetadata(
  category: Category | undefined,
  raw: RawSearchParams,
): Metadata {
  const q = parseShopQuery(raw);
  const title = category
    ? `${category.name} | ${t.metadata.siteName}`
    : `${t.metadata.title} | ${t.metadata.siteName}`;
  const description =
    category?.description?.split("\n")[0] || t.metadata.description;
  const filtered = q.search !== "" || q.ordering !== "default" || q.inStock;
  return {
    title: { absolute: title },
    description,
    // نتایج جست‌وجو و فیلتر، صفحه‌ی فرود قابل‌ایندکس نیستند
    robots: filtered
      ? { index: false, follow: true }
      : { index: true, follow: true },
    alternates: {
      canonical: buildShopHref({
        categorySlug: category?.slug,
        page: filtered ? 1 : q.page,
      }),
    },
    openGraph: { type: "website", locale: "fa_IR", title, description },
  };
}
