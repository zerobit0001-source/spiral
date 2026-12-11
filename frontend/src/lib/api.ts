import { API_URL } from "./config";

export type Category = {
  id: number | string;
  name: string;
  slug: string;
  image: string | null;
};

export type Product = {
  id: number | string;
  name: string;
  slug: string;
  short_description?: string | null;
  image: string | null;
  min_price: number | string | null;
  in_stock?: boolean;
};

type Paginated<T> = { results: T[] };
export type Result<T> = { ok: true; data: T[] } | { ok: false; data: [] };

async function getList<T>(path: string): Promise<Result<T>> {
  if (!API_URL) return { ok: false, data: [] };
  try {
    const res = await fetch(`${API_URL}${path}`, {
      next: { revalidate: 300 },
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return { ok: false, data: [] };
    const json = (await res.json()) as T[] | Paginated<T>;
    return { ok: true, data: Array.isArray(json) ? json : (json.results ?? []) };
  } catch {
    return { ok: false, data: [] };
  }
}

export const getCategories = () => getList<Category>("/api/v1/categories/");

export async function getFeaturedProducts(limit = 4): Promise<Result<Product>> {
  const r = await getList<Product>("/api/v1/products/");
  return r.ok ? { ok: true, data: r.data.slice(0, limit) } : r;
}

// مسیرهای دسته و محصول؛ در صورت تفاوت در پروژه همین‌جا اصلاح شود
export const categoryHref = (slug: string) => `/shop?category=${encodeURIComponent(slug)}`;
export const productHref = (slug: string) => `/shop/${encodeURIComponent(slug)}`;
