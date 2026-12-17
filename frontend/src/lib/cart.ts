import { productDetails } from "@/lib/mock-data";
import { sortImages } from "@/lib/product";
import type { CartItem, CartLine, ProductDetail } from "@/types";

/** ردیف‌های سبد را به داده‌ی نمایشی تبدیل می‌کند. ردیف نامعتبر (محصول/وزن/آسیاب ناموجود) حذف می‌شود. */
export function resolveCartItems(
  items: readonly CartItem[],
  details: readonly ProductDetail[] = productDetails,
): CartLine[] {
  const lines: CartLine[] = [];
  for (const item of items) {
    const product = details.find((p) => p.slug === item.product_slug);
    const weight = product?.weights.find((w) => w.id === item.weight_id);
    if (!product || !weight) continue;
    const grind = item.grind_id === null ? null : product.grinds.find((g) => g.id === item.grind_id);
    if (item.grind_id !== null && !grind) continue;
    // اگر محصول آسیاب دارد ولی ردیف انتخاب ندارد، ردیف معتبر نیست
    if (product.grinds.length > 0 && !grind) continue;
    const image = sortImages(product.images)[0];
    lines.push({
      id: item.id,
      slug: product.slug,
      name: product.name,
      category: product.category.name,
      image: image?.image ?? null,
      image_alt: image?.alt_text || product.name,
      weight_grams: weight.grams,
      grind_name: grind?.name ?? null,
      unit_price: weight.price,
      quantity: Math.max(1, Math.floor(item.quantity)),
    });
  }
  return lines;
}

export const lineTotal = (l: Pick<CartLine, "unit_price" | "quantity">) => l.unit_price * l.quantity;

/** هزینه‌ی ارسال هنوز مشخص نیست؛ در مبلغ نهایی وارد نمی‌شود. */
export function getCartTotals(lines: readonly CartLine[]) {
  const itemCount = lines.reduce((n, l) => n + l.quantity, 0);
  const subtotal = lines.reduce((s, l) => s + lineTotal(l), 0);
  return { itemCount, subtotal, total: subtotal };
}

export const setLineQuantity = (lines: CartLine[], id: number, quantity: number): CartLine[] =>
  lines.map((l) => (l.id === id ? { ...l, quantity: Math.max(1, Math.floor(quantity)) } : l));

export const removeLine = (lines: CartLine[], id: number): CartLine[] => lines.filter((l) => l.id !== id);
