"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  Coffee,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { cartContent as t } from "@/content/cart";
import {
  getCartTotals,
  lineTotal,
  removeLine,
  setLineQuantity,
} from "@/lib/cart";
import { productHref } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import { formatWeight } from "@/lib/product";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { CartLine } from "@/types";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../ui/breadcrumb";
import { Container } from "@/components/shared/Container";

const nf = new Intl.NumberFormat("fa-IR");
const money = (n: number) => `${formatPrice(n)} ${t.summary.currency}`;

export function CartView({ initialLines }: { initialLines: CartLine[] }) {
  const [lines, setLines] = useState(initialLines);
  const [announcement, setAnnouncement] = useState("");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const { itemCount, subtotal, total } = getCartTotals(lines);

  const changeQuantity = (line: CartLine, next: number) => {
    const q = Math.max(1, next);
    setLines((prev) => setLineQuantity(prev, line.id, q));
    setAnnouncement(`${line.name}: ${t.announce.quantity} ${nf.format(q)}`);
  };
  const remove = (line: CartLine) => {
    setLines((prev) => removeLine(prev, line.id));
    setAnnouncement(`${line.name} ${t.announce.removed}`);
    headingRef.current?.focus(); // دکمه‌ی حذف از DOM می‌رود؛ فوکوس را به عنوان برگردان
  };

  return (
    <Container className=" px-5 pb-20 pt-8 md:px-8 md:pt-12">
      <Breadcrumb className="mb-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">خانه</BreadcrumbLink>
          </BreadcrumbItem>

          <BreadcrumbSeparator>
            <ChevronLeft className="size-4" />
          </BreadcrumbSeparator>

          <BreadcrumbItem>
            <BreadcrumbLink href="/shop">فروشگاه</BreadcrumbLink>
          </BreadcrumbItem>

          <BreadcrumbSeparator>
            <ChevronLeft className="size-4" />
          </BreadcrumbSeparator>
          <BreadcrumbItem>
            <BreadcrumbPage>سبد خرید</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <header>
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="text-2xl font-bold leading-snug outline-none md:text-4xl"
        >
          {t.header.title}
        </h1>
        <p className="mt-2 text-muted-foreground">{t.header.description}</p>
        {lines.length > 0 && (
          <p className="mt-2 text-sm text-muted-foreground">
            {nf.format(itemCount)} {t.header.countSuffix}
          </p>
        )}
      </header>

      {/* اعلام تغییرها برای صفحه‌خوان */}
      <p role="status" aria-live="polite" className="sr-only">
        {announcement}
      </p>

      {lines.length === 0 ? (
        <div className="mt-10 flex flex-col items-center rounded-xl border border-dashed border-border px-6 py-20 text-center">
          <ShoppingBag
            className="size-12 text-muted-foreground"
            strokeWidth={1.2}
            aria-hidden="true"
          />
          <h2 className="mt-5 text-xl font-semibold">{t.empty.title}</h2>
          <p className="mt-2 max-w-sm leading-7 text-muted-foreground">
            {t.empty.text}
          </p>
          <Link
            href={t.actions.shopHref}
            className={buttonVariants({ size: "lg" }) + " mt-8 h-12 px-8"}
          >
            {t.empty.cta}
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_22rem] lg:items-start lg:gap-10">
          <ul aria-label={t.list.label} className="space-y-4">
            {lines.map((line) => (
              <li key={line.id}>
                <Card className="py-0">
                  <CardContent className="gap-4 p-4 sm:p-5">
                    <div className="flex gap-4">
                      <Link
                        href={productHref(line.slug)}
                        className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-muted sm:size-28"
                      >
                        {line.image ? (
                          <Image
                            src={line.image}
                            alt={line.image_alt}
                            fill
                            sizes="112px"
                            className="object-cover"
                          />
                        ) : (
                          <span
                            role="img"
                            aria-label={t.item.imageFallback}
                            className="absolute inset-0 flex items-center justify-center text-muted-foreground"
                          >
                            <Coffee className="size-7" strokeWidth={1.4} />
                          </span>
                        )}
                      </Link>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-muted-foreground">
                          {line.category}
                        </p>
                        <h2 className="mt-1 text-base font-semibold leading-7">
                          <Link
                            href={productHref(line.slug)}
                            className="hover:underline"
                          >
                            {line.name}
                          </Link>
                        </h2>
                        <dl className="mt-1 space-y-0.5 text-sm text-muted-foreground">
                          <div className="flex gap-1.5">
                            <dt>{t.item.weight}:</dt>
                            <dd className="text-foreground">
                              {formatWeight(line.weight_grams)}
                            </dd>
                          </div>
                          {line.grind_name && (
                            <div className="flex gap-1.5">
                              <dt>{t.item.grind}:</dt>
                              <dd className="text-foreground">
                                {line.grind_name}
                              </dd>
                            </div>
                          )}
                          <div className="flex gap-1.5">
                            <dt>{t.item.unitPrice}:</dt>
                            <dd className="text-foreground">
                              {money(line.unit_price)}
                            </dd>
                          </div>
                        </dl>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                      <div
                        role="group"
                        aria-label={`${t.item.quantity} ${line.name}`}
                        className="inline-flex items-center rounded-md border border-border"
                      >
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="size-11"
                          aria-label={`${t.item.decrease}: ${line.name}`}
                          disabled={line.quantity <= 1}
                          onClick={() =>
                            changeQuantity(line, line.quantity - 1)
                          }
                        >
                          <Minus className="size-4" />
                        </Button>
                        <span className="w-10 text-center font-medium">
                          {nf.format(line.quantity)}
                        </span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="size-11"
                          aria-label={`${t.item.increase}: ${line.name}`}
                          onClick={() =>
                            changeQuantity(line, line.quantity + 1)
                          }
                        >
                          <Plus className="size-4" />
                        </Button>
                      </div>

                      <div className="text-end">
                        <p className="text-xs text-muted-foreground">
                          {t.item.lineTotal}
                        </p>
                        <p className="font-semibold">
                          {money(lineTotal(line))}
                        </p>
                      </div>

                      <Button
                        type="button"
                        variant="ghost"
                        className="h-11 gap-2 px-3 text-muted-foreground hover:text-destructive"
                        aria-label={`${t.item.remove}: ${line.name}`}
                        onClick={() => remove(line)}
                      >
                        <Trash2 className="size-4" />
                        <span className="text-sm">{t.item.remove}</span>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>

          <aside
            aria-labelledby="summary-title"
            className="lg:sticky lg:top-24"
          >
            <Card>
              <CardContent className="gap-4">
                <h2 id="summary-title" className="text-lg font-semibold">
                  {t.summary.title}
                </h2>
                <dl className="space-y-3 text-sm">
                  <div className="flex justify-between gap-3">
                    <dt className="text-muted-foreground">
                      {t.summary.itemCount}
                    </dt>
                    <dd>{nf.format(itemCount)}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-muted-foreground">
                      {t.summary.subtotal}
                    </dt>
                    <dd>{money(subtotal)}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-muted-foreground">
                      {t.summary.shipping}
                    </dt>
                    <dd className="text-muted-foreground">
                      {t.summary.shippingPending}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-t border-border pt-4 text-base font-semibold">
                    <dt>{t.summary.total}</dt>
                    <dd>{money(total)}</dd>
                  </div>
                </dl>

                {/* فعلاً بدون عملکرد: صفحه‌ی checkout هنوز وجود ندارد */}
                <Link href={"/checkout"}>
                  <Button
                    type="button"
                    size="lg"
                    className="h-12 w-full text-base"
                  >
                    {t.actions.checkout}
                  </Button>
                </Link>
                <p className="text-center text-xs text-muted-foreground">
                  {t.actions.checkoutNote}
                </p>
                <Link
                  href={t.actions.shopHref}
                  className={
                    buttonVariants({ variant: "outline", size: "lg" }) +
                    " h-12 w-full"
                  }
                >
                  {t.actions.continueShopping}
                </Link>
              </CardContent>
            </Card>
          </aside>
        </div>
      )}
    </Container>
  );
}
