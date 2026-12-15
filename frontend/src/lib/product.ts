import { productContent as t } from "@/content/product";
import { productDetails, shopProducts } from "@/lib/mock-data";
import type { Product, ProductDetail, ProductImage, ProductWeight } from "@/types";

export const getProductDetail = (slug: string): ProductDetail | undefined =>
  productDetails.find((p) => p.slug === slug);

export const sortImages = (images: readonly ProductImage[]): ProductImage[] =>
  [...images].sort((a, b) => a.sort_order - b.sort_order);

/** هم‌دسته‌ها اول، بعد بقیه؛ خود محصول حذف می‌شود. */
export function getRelatedProducts(current: ProductDetail, limit = 4): Product[] {
  const others = shopProducts.filter((p) => p.slug !== current.slug);
  const same = others.filter((p) => p.category.slug === current.category.slug);
  const rest = others.filter((p) => p.category.slug !== current.category.slug);
  return [...same, ...rest].slice(0, limit);
}

/** اولین وزن موجود؛ اگر محصول ناموجود است یا وزنی موجود نیست، null. */
export function getDefaultWeightId(inStock: boolean, weights: readonly ProductWeight[]): number | null {
  if (!inStock) return null;
  return weights.find((w) => w.is_available)?.id ?? null;
}

export function formatWeight(grams: number): string {
  const nf = new Intl.NumberFormat("fa-IR");
  return grams >= 1000 && grams % 1000 === 0
    ? `${nf.format(grams / 1000)} ${t.weight.unitKg}`
    : `${nf.format(grams)} ${t.weight.unitGram}`;
}

export interface PurchaseInput {
  inStock: boolean;
  weight: ProductWeight | undefined;
  grindRequired: boolean;
  grindId: number | null;
  quantity: number;
}

/** null یعنی معتبر؛ در غیر این صورت متن خطا. یک منطق برای هر دو دکمه. */
export function validatePurchase(i: PurchaseInput): string | null {
  if (!i.inStock) return t.feedback.errors.unavailable;
  if (!i.weight || !i.weight.is_available) return t.feedback.errors.weight;
  if (i.grindRequired && i.grindId === null) return t.feedback.errors.grind;
  if (!Number.isInteger(i.quantity) || i.quantity < 1) return t.feedback.errors.quantity;
  return null;
}
