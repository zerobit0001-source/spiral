import type { Metadata } from "next";
import { CartView } from "@/components/cart/CartView";
import { cartContent as t } from "@/content/cart";
import { resolveCartItems } from "@/lib/cart";
import { initialCartItems } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: { absolute: t.metadata.title },
  robots: { index: false, follow: false },
};

export default function CartPage() {
  // داده‌ی اولیه روی سرور ساخته می‌شود؛ فقط ردیف‌های ساده به کلاینت می‌رسند
  return <CartView initialLines={resolveCartItems(initialCartItems)} />;
}
