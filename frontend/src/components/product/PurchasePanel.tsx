"use client";

import { Minus, Plus } from "lucide-react";
import { productContent as t } from "@/content/product";
import { formatWeight } from "@/lib/product";
import { Button } from "@/components/ui/button";
import { PurchasePrice, usePurchase } from "./PurchaseProvider";

const nf = new Intl.NumberFormat("fa-IR");

export function PurchasePanel() {
  const { product, weight, grindId, quantity, feedback, canPurchase, selectWeight, selectGrind, setQuantity, addToCart } = usePurchase();

  return (
    <div className="mt-6 space-y-6 border-t border-border pt-6">
      <div>
        <p className="text-sm text-muted-foreground">{t.price.label}</p>
        <PurchasePrice className="mt-1" />
      </div>

      {product.weights.length > 0 && (
        <fieldset>
          <legend className="mb-3 text-sm font-medium">{t.weight.label}</legend>
          <div role="group" className="flex flex-wrap gap-2">
            {product.weights.map((w) => {
              const selected = w.id === weight?.id;
              const disabled = !product.inStock || !w.is_available;
              return (
                <Button key={w.id} type="button" variant={selected ? "default" : "outline"}
                  aria-pressed={selected} disabled={disabled} onClick={() => selectWeight(w.id)}
                  className={`h-11 min-w-20 px-4 ${disabled ? "line-through" : ""}`}>
                  {formatWeight(w.grams)}
                  {disabled && <span className="sr-only"> ({t.weight.unavailableSuffix})</span>}
                </Button>
              );
            })}
          </div>
        </fieldset>
      )}

      {product.grinds.length > 0 && (
        <fieldset>
          <legend className="mb-3 text-sm font-medium">{t.grind.label}</legend>
          <div role="group" className="flex flex-wrap gap-2">
            {product.grinds.map((g) => (
              <Button key={g.id} type="button" variant={g.id === grindId ? "default" : "outline"}
                aria-pressed={g.id === grindId} onClick={() => selectGrind(g.id)} className="h-11 px-4">
                {g.name}
              </Button>
            ))}
          </div>
          {grindId === null && <p className="mt-2 text-xs text-muted-foreground">{t.grind.hint}</p>}
        </fieldset>
      )}

      <div>
        <p id="qty-label" className="mb-3 text-sm font-medium">{t.quantity.label}</p>
        <div role="group" aria-labelledby="qty-label" className="inline-flex items-center rounded-md border border-border">
          <Button type="button" variant="ghost" size="icon" className="size-11" aria-label={t.quantity.decrease}
            disabled={quantity <= 1} onClick={() => setQuantity(quantity - 1)}>
            <Minus className="size-4" />
          </Button>
          <span className="w-12 text-center font-medium" aria-live="polite">{nf.format(quantity)}</span>
          <Button type="button" variant="ghost" size="icon" className="size-11" aria-label={t.quantity.increase}
            onClick={() => setQuantity(quantity + 1)}>
            <Plus className="size-4" />
          </Button>
        </div>
      </div>

      <div className="hidden md:block">
        <Button type="button" size="lg" className="h-12 w-full px-8 text-base" disabled={!canPurchase} onClick={addToCart}>
          {canPurchase ? t.addToCart : t.unavailableButton}
        </Button>
      </div>
      {/* ناحیه‌ی زنده‌ی اصلی برای هر دو دکمه */}
      <div role={feedback?.type === "error" ? "alert" : "status"} aria-live="polite" className="min-h-6 text-sm">
        {feedback && (
          <p className={feedback.type === "error" ? "text-destructive" : "text-foreground"}>{feedback.text}</p>
        )}
      </div>
    </div>
  );
}
