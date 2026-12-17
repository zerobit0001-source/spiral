import type { Metadata } from "next";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { CheckoutBreadcrumb } from "@/components/checkout/CheckoutBreadcrumb";
import { CheckoutView } from "@/components/checkout/CheckoutView";
import { buttonVariants } from "@/components/ui/button";
import { checkoutContent as t } from "@/content/checkout";
import { resolveCartItems } from "@/lib/cart";
import { initialCartItems } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: { absolute: t.metadata.title },
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  // همان منبع داده‌ی صفحه‌ی سبد؛ سبد جدا یا ذخیره‌سازی جدیدی ساخته نمی‌شود
  const lines = resolveCartItems(initialCartItems);

  return (
    <div className="mx-auto max-w-7xl px-5 pb-20 pt-6 md:px-8 md:pt-8">
      <CheckoutBreadcrumb />
      <header className="mt-6 mb-8">
        <h1 className="text-2xl font-bold leading-snug md:text-4xl">{t.header.title}</h1>
        <p className="mt-2 text-muted-foreground">{t.header.description}</p>
      </header>

      {lines.length === 0 ? (
        <div className="flex flex-col items-center rounded-xl border border-dashed border-border px-6 py-20 text-center">
          <ShoppingBag className="size-12 text-muted-foreground" strokeWidth={1.2} aria-hidden="true" />
          <h2 className="mt-5 text-xl font-semibold">{t.empty.title}</h2>
          <p className="mt-2 max-w-sm leading-7 text-muted-foreground">{t.empty.text}</p>
          <Link href={t.empty.href} className={buttonVariants({ size: "lg" }) + " mt-8 h-12 px-8"}>{t.empty.cta}</Link>
        </div>
      ) : (
        <CheckoutView lines={lines} />
      )}
    </div>
  );
}
