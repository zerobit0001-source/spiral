import type { Product } from "@/types";

export const PAGE_SIZE = 8;
export const ORDERINGS = ["default", "newest", "oldest", "name-asc", "name-desc"] as const;
export type Ordering = (typeof ORDERINGS)[number];

export interface ShopQuery {
  search: string;
  ordering: Ordering;
  inStock: boolean;
  page: number;
}
export type RawSearchParams = Record<string, string | string[] | undefined>;

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export function parseShopQuery(sp: RawSearchParams): ShopQuery {
  const rawPage = first(sp.page);
  const rawOrdering = first(sp.ordering);
  return {
    search: first(sp.search).trim().slice(0, 100),
    ordering: (ORDERINGS as readonly string[]).includes(rawOrdering) ? (rawOrdering as Ordering) : "default",
    inStock: first(sp.in_stock) === "1",
    page: /^\d{1,6}$/.test(rawPage) && Number(rawPage) >= 1 ? Number(rawPage) : 1,
  };
}

/** یکسان‌سازی حروف عربی/فارسی، ارقام و نیم‌فاصله برای جست‌وجو */
export function normalizeText(s: string): string {
  return s
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
    .replace(/\u200c/g, " ")
    .replace(/\s+/g, " ")
    .toLowerCase()
    .trim();
}

const time = (p: Product) => (p.created_at ? Date.parse(p.created_at) || 0 : 0);

export function filterAndSort(products: readonly Product[], categorySlug: string | undefined, q: ShopQuery): Product[] {
  const tokens = normalizeText(q.search).split(" ").filter(Boolean);
  let list = products.filter((p) => {
    if (categorySlug && p.category.slug !== categorySlug) return false;
    if (q.inStock && !p.in_stock) return false;
    if (tokens.length === 0) return true;
    const hay = normalizeText([p.name, p.slug, p.short_description, p.category.name].join(" "));
    return tokens.every((t) => hay.includes(t));
  });
  list = [...list];
  switch (q.ordering) {
    case "newest": list.sort((a, b) => time(b) - time(a) || Number(b.id) - Number(a.id)); break;
    case "oldest": list.sort((a, b) => time(a) - time(b) || Number(a.id) - Number(b.id)); break;
    case "name-asc": list.sort((a, b) => a.name.localeCompare(b.name, "fa")); break;
    case "name-desc": list.sort((a, b) => b.name.localeCompare(a.name, "fa")); break;
  }
  return list;
}

export function paginate<T>(items: readonly T[], page: number, size = PAGE_SIZE) {
  const totalPages = Math.max(1, Math.ceil(items.length / size));
  return { items: items.slice((page - 1) * size, page * size), totalPages, total: items.length };
}

export interface ShopHrefOptions {
  categorySlug?: string;
  search?: string;
  ordering?: Ordering;
  inStock?: boolean;
  page?: number;
}

export function buildShopHref(o: ShopHrefOptions): string {
  const path = o.categorySlug ? `/shop/category/${encodeURIComponent(o.categorySlug)}` : "/shop";
  const p = new URLSearchParams();
  if (o.search?.trim()) p.set("search", o.search.trim());
  if (o.ordering && o.ordering !== "default") p.set("ordering", o.ordering);
  if (o.inStock) p.set("in_stock", "1");
  if (o.page && o.page > 1) p.set("page", String(o.page));
  const qs = p.toString();
  return qs ? `${path}?${qs}` : path;
}

/** فهرست شماره‌صفحه‌ها با ... برای تعداد زیاد */
export function getPageItems(current: number, total: number): (number | "gap")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const set = new Set([1, total, current - 1, current, current + 1]);
  const nums = [...set].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
  const out: (number | "gap")[] = [];
  nums.forEach((n, i) => {
    if (i > 0 && n - nums[i - 1] > 1) out.push("gap");
    out.push(n);
  });
  return out;
}
