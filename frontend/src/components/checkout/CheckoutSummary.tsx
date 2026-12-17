import Image from "next/image";
import { Coffee } from "lucide-react";
import { checkoutContent as t } from "@/content/checkout";
import { getCartTotals, lineTotal } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { formatWeight } from "@/lib/product";
import type { CartLine } from "@/types";

const nf = new Intl.NumberFormat("fa-IR");
const money = (n: number) => `${formatPrice(n)} ${t.summary.currency}`;

export function CheckoutSummary({ lines }: { lines: CartLine[] }) {
  const { itemCount, subtotal, total } = getCartTotals(lines);
  return (
    <div>
      <h2 id="summary-title" className="text-lg font-semibold">{t.summary.title}</h2>

      <ul aria-label={t.summary.listLabel} className="mt-4 divide-y divide-border">
        {lines.map((l) => (
          <li key={l.id} className="flex gap-3 py-4 first:pt-0">
            <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-muted">
              {l.image ? (
                <Image src={l.image} alt={l.image_alt} fill sizes="64px" className="object-cover" />
              ) : (
                <span role="img" aria-label={t.summary.imageFallback}
                  className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                  <Coffee className="size-5" strokeWidth={1.4} />
                </span>
              )}
            </div>
            <div className="min-w-0 flex-1 text-sm">
              <p className="font-medium leading-6">{l.name}</p>
              <p className="text-xs leading-5 text-muted-foreground">
                {t.summary.weight}: {formatWeight(l.weight_grams)}
                {l.grind_name && <> · {t.summary.grind}: {l.grind_name}</>}
              </p>
              <p className="text-xs leading-5 text-muted-foreground">
                {t.summary.quantity}: {nf.format(l.quantity)} × {money(l.unit_price)}
              </p>
              <p className="mt-1 font-semibold">
                <span className="sr-only">{t.summary.lineTotal}: </span>{money(lineTotal(l))}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <dl className="mt-2 space-y-3 border-t border-border pt-4 text-sm">
        <div className="flex justify-between gap-3">
          <dt className="text-muted-foreground">{t.summary.itemCount}</dt>
          <dd>{nf.format(itemCount)}</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-muted-foreground">{t.summary.subtotal}</dt>
          <dd>{money(subtotal)}</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-muted-foreground">{t.summary.shipping}</dt>
          <dd className="max-w-[55%] text-end text-muted-foreground">{t.summary.shippingPending}</dd>
        </div>
        <div className="border-t border-border pt-4">
          <div className="flex justify-between gap-3 text-base font-semibold">
            <dt>{t.summary.total}</dt>
            <dd>{money(total)}</dd>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">{t.summary.totalNote}</p>
        </div>
      </dl>
    </div>
  );
}
