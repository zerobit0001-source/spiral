"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  Coffee,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Truck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { mockCartItems } from "@/lib/mock-data";
import type { CartItem } from "@/types";
import { Header } from "../layout/Header";
import { Footer } from "../layout/Footer";

const toman = new Intl.NumberFormat("fa-IR");
const formatPrice = (price: number) => `${toman.format(price)} تومان`;

function QuantityControl({
  quantity,
  onDecrease,
  onIncrease,
}: {
  quantity: number;
  onDecrease: () => void;
  onIncrease: () => void;
}) {
  return (
    <div
      className="inline-flex h-9 items-center rounded-lg border border-border bg-background"
      dir="ltr"
    >
      <button
        type="button"
        onClick={onDecrease}
        disabled={quantity <= 1}
        aria-label="کاهش تعداد"
        className="grid size-9 place-items-center text-muted-foreground transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:opacity-30"
      >
        <Minus className="size-3.5" />
      </button>
      <span className="min-w-8 text-center text-sm font-semibold tabular-nums">
        {toman.format(quantity)}
      </span>
      <button
        type="button"
        onClick={onIncrease}
        aria-label="افزایش تعداد"
        className="grid size-9 place-items-center text-muted-foreground transition-colors hover:text-foreground"
      >
        <Plus className="size-3.5" />
      </button>
    </div>
  );
}

function CartLine({
  item,
  onQuantityChange,
  onRemove,
}: {
  item: CartItem;
  onQuantityChange: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
}) {
  return (
    <article className="grid grid-cols-[104px_minmax(0,1fr)] gap-4 py-5 sm:grid-cols-[124px_minmax(0,1fr)_auto] sm:gap-6 sm:py-6">
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#eee7de] dark:bg-[#33271f]">
        <Image
          src={item.image}
          alt={`بسته قهوه ${item.name}`}
          fill
          sizes="(max-width: 640px) 104px, 124px"
          className="object-cover object-center mix-blend-multiply dark:mix-blend-normal"
        />
        <span className="absolute bottom-2 right-2 rounded-full bg-white/90 px-2 py-1 text-[9px] font-medium text-[#30221b]">
          SPIRAL
        </span>
      </div>

      <div className="flex min-w-0 flex-col justify-between gap-4">
        <div>
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-medium text-muted-foreground">
              {item.category}
            </span>
            <span className="size-1 rounded-full bg-[var(--brand-caramel)]" />
            <span
              className="font-english text-[10px] tracking-wide text-muted-foreground"
              dir="ltr"
            >
              {item.origin}
            </span>
          </div>
          <h2 className="text-[15px] font-semibold sm:text-base">
            {item.name}
          </h2>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
            <span>وزن: {item.weight}</span>
            {item.grind && <span>آسیاب: {item.grind}</span>}
            {!item.grind && <span>آسیاب: انتخاب نشده</span>}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-start sm:gap-5">
          <QuantityControl
            quantity={item.quantity}
            onDecrease={() => onQuantityChange(item.id, item.quantity - 1)}
            onIncrease={() => onQuantityChange(item.id, item.quantity + 1)}
          />
          <button
            type="button"
            onClick={() => onRemove(item.id)}
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-destructive"
            aria-label={`حذف ${item.name} از سبد خرید`}
          >
            <Trash2 className="size-3.5" />
            حذف
          </button>
        </div>
      </div>

      <div className="col-span-2 flex items-center justify-between border-t border-border/70 pt-3 sm:col-span-1 sm:min-w-[142px] sm:flex-col sm:items-end sm:justify-between sm:border-0 sm:py-1">
        <span className="text-[11px] text-muted-foreground sm:hidden">
          قیمت این محصول
        </span>
        <div className="text-left">
          <p className="text-sm font-bold tabular-nums">
            {formatPrice(item.unitPrice * item.quantity)}
          </p>
          <p className="mt-1 text-[10px] text-muted-foreground">
            هر عدد {formatPrice(item.unitPrice)}
          </p>
        </div>
      </div>
    </article>
  );
}

function OrderSummary({
  subtotal,
  itemCount,
}: {
  subtotal: number;
  itemCount: number;
}) {
  return (
    <Card className="gap-0 rounded-2xl border-border/80 bg-card py-0 shadow-none">
      <CardContent className="gap-0 p-5 sm:p-6">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-base font-semibold">خلاصه سفارش</h2>
          <span className="rounded-full bg-secondary px-2.5 py-1 text-[11px] text-secondary-foreground">
            {toman.format(itemCount)} قلم
          </span>
        </div>
        <div className="space-y-4 text-sm">
          <div className="flex items-center justify-between text-muted-foreground">
            <span>جمع محصولات</span>
            <span className="font-medium text-foreground tabular-nums">
              {formatPrice(subtotal)}
            </span>
          </div>
          <div className="flex items-start justify-between gap-3 text-muted-foreground">
            <span>هزینه ارسال</span>
            <span className="text-left text-xs">محاسبه در مرحله بعد</span>
          </div>
        </div>
        <div className="my-5 border-t border-dashed border-border" />
        <div className="flex items-center justify-between gap-3">
          <span className="font-semibold">مبلغ قابل پرداخت</span>
          <div className="text-left">
            <p className="text-lg font-bold tabular-nums">
              {formatPrice(subtotal)}
            </p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">
              بدون احتساب هزینه ارسال
            </p>
          </div>
        </div>
        <Button
          className="mt-6 h-12 w-full rounded-xl text-sm font-semibold"
          disabled
        >
          ادامه فرایند خرید
          <ArrowLeft className="mr-2 size-4" />
        </Button>
        <p className="mt-3 text-center text-[10px] leading-5 text-muted-foreground">
          فرایند ثبت سفارش به‌زودی فعال می‌شود.
        </p>
        <div className="mt-6 space-y-3 border-t border-border pt-5">
          <div className="flex items-center gap-2.5 text-xs text-muted-foreground">
            <ShieldCheck className="size-4 text-[var(--brand-caramel)]" />
            خرید امن و مطمئن
          </div>
          <div className="flex items-center gap-2.5 text-xs text-muted-foreground">
            <Truck className="size-4 text-[var(--brand-caramel)]" />
            ارسال سفارش به سراسر ایران
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function EmptyCart() {
  return (
    <div className="flex min-h-[440px] flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/60 px-6 py-16 text-center">
      <div className="mb-6 grid size-20 place-items-center rounded-full bg-secondary text-muted-foreground">
        <ShoppingBag className="size-8" strokeWidth={1.25} />
      </div>
      <h2 className="text-xl font-semibold">سبد خرید شما خالی است</h2>
      <p className="mt-2 max-w-sm text-sm leading-7 text-muted-foreground">
        به نظر می‌رسد هنوز قهوه‌ای انتخاب نکرده‌اید. از میان دانه‌های تازه‌برشت
        ما، انتخابتان را شروع کنید.
      </p>
      <Link href="/shop">
        <Button className="mt-7 h-11 rounded-xl px-6">
          مشاهده محصولات <ArrowLeft className="mr-2 size-4" />
        </Button>
      </Link>
    </div>
  );
}

export default function CartClient() {
  const [items, setItems] = useState<CartItem[]>(mockCartItems);
  const [announcement, setAnnouncement] = useState("");

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [items],
  );
  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  const changeQuantity = (id: string, quantity: number) => {
    if (quantity < 1) return;
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, quantity } : item)),
    );
    setAnnouncement("تعداد محصول در سبد خرید به‌روزرسانی شد.");
  };

  const removeItem = (id: string) => {
    const removed = items.find((item) => item.id === id);
    setItems((current) => current.filter((item) => item.id !== id));
    setAnnouncement(
      removed ? `${removed.name} از سبد خرید حذف شد.` : "محصول حذف شد.",
    );
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto max-w-7xl px-4 pb-28 pt-8 sm:px-6 sm:pb-16 sm:pt-12 lg:px-8">
        <div className="mb-8 flex flex-col gap-5 border-b border-border/80 pb-7 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-2 text-[11px] text-muted-foreground">
              <Link
                href="/"
                className="transition-colors hover:text-foreground"
              >
                خانه
              </Link>
              <ChevronLeft className="size-3" />
              <span className="text-foreground">سبد خرید</span>
            </div>
            <p className="mb-1 text-[11px] font-medium tracking-[0.18em] text-[var(--brand-caramel)]">
              YOUR SELECTION
            </p>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              سبد خرید
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              انتخاب‌های خوش‌عطر شما، آماده برای ادامه مسیر.
            </p>
          </div>
          <Link
            href="/shop"
            className="inline-flex w-fit items-center gap-2 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            بازگشت به فروشگاه <ArrowLeft className="size-4" />
          </Link>
        </div>

        <p className="sr-only" aria-live="polite">
          {announcement}
        </p>

        {items.length === 0 ? (
          <EmptyCart />
        ) : (
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-10">
            <section aria-labelledby="cart-items-heading" className="min-w-0">
              <div className="mb-1 flex items-center justify-between">
                <h2 id="cart-items-heading" className="text-sm font-semibold">
                  محصولات انتخاب‌شده
                </h2>
                <span className="text-xs text-muted-foreground">
                  {toman.format(itemCount)} عدد
                </span>
              </div>
              <div className="divide-y divide-border/80">
                {items.map((item) => (
                  <CartLine
                    key={item.id}
                    item={item}
                    onQuantityChange={changeQuantity}
                    onRemove={removeItem}
                  />
                ))}
              </div>
              <div className="mt-4 hidden items-center gap-2 rounded-xl bg-secondary/60 px-4 py-3 text-xs leading-6 text-muted-foreground sm:flex">
                <Check className="size-4 shrink-0 text-[var(--brand-caramel)]" />
                قیمت هر محصول بر اساس وزن انتخاب‌شده محاسبه شده است.
              </div>
            </section>

            <aside className="lg:sticky lg:top-8">
              <OrderSummary subtotal={subtotal} itemCount={itemCount} />
            </aside>
          </div>
        )}

        <div className="mt-10 flex flex-wrap items-center justify-center gap-2 text-[11px] text-muted-foreground sm:justify-start">
          <span className="inline-flex items-center gap-1.5">
            <Coffee className="size-3.5" /> انتخاب دقیق، برشت تازه
          </span>
          <span className="text-border">|</span>
          <span>اسپیرال کافی، همراه لحظه‌های شما</span>
        </div>
      </main>

      {items.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/95 p-3 backdrop-blur-md sm:hidden">
          <div className="mx-auto flex max-w-lg items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-[10px] text-muted-foreground">مبلغ سفارش</p>
              <p className="truncate text-sm font-bold tabular-nums">
                {formatPrice(subtotal)}
              </p>
            </div>
            <Button disabled className="h-11 shrink-0 rounded-xl px-5 text-xs">
              ادامه خرید <ArrowLeft className="mr-2 size-4" />
            </Button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
