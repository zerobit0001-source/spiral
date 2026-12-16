import type { Metadata } from "next";
import CartClient from "@/components/cart/cart-client";

export const metadata: Metadata = {
  title: "سبد خرید | اسپیرال کافی",
  description: "مرور و مدیریت محصولات انتخاب‌شده در سبد خرید اسپیرال کافی.",
  robots: { index: false, follow: false },
};

export default function CartPage() {
  return <CartClient />;
}
