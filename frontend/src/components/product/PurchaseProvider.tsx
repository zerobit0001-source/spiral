"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { productContent as t } from "@/content/product";
import { formatPrice } from "@/lib/format";
import { getDefaultWeightId, validatePurchase } from "@/lib/product";
import { Button } from "@/components/ui/button";
import type { ProductGrind, ProductWeight } from "@/types";

export interface PurchaseProduct {
  inStock: boolean;
  weights: ProductWeight[];
  grinds: ProductGrind[];
}
type Feedback = { type: "success" | "error"; text: string } | null;

interface PurchaseContext {
  product: PurchaseProduct;
  weight: ProductWeight | undefined;
  grindId: number | null;
  quantity: number;
  feedback: Feedback;
  canPurchase: boolean;
  selectWeight: (id: number) => void;
  selectGrind: (id: number) => void;
  setQuantity: (n: number) => void;
  addToCart: () => void;
}

const Ctx = createContext<PurchaseContext | null>(null);

export function usePurchase(): PurchaseContext {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("usePurchase must be used inside <PurchaseProvider>");
  return ctx;
}

export function PurchasePrice({ className }: { className?: string }) {
  const { weight, canPurchase } = usePurchase();
  const price = canPurchase ? formatPrice(weight?.price) : null;
  return price ? (
    <p className={className}>
      <span className="text-xl font-bold">{price}</span> <span className="text-sm text-muted-foreground">{t.price.currency}</span>
    </p>
  ) : (
    <p className={`${className ?? ""} text-sm text-muted-foreground`}>{t.price.unavailable}</p>
  );
}

function StickyBar() {
  const { feedback, canPurchase, addToCart } = usePurchase();
  return (
    // sticky (نه fixed): در انتهای محتوای صفحه می‌ماند و روی فوتر نمی‌افتد
    <div
      role="region"
      aria-label={t.stickyLabel}
      className="sticky bottom-0 z-30 border-t border-border bg-background px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden"
    >
      {feedback && (
        // متن زنده فقط در پنل اصلی اعلام می‌شود؛ این کپی برای کاربران بینا است
        <p aria-hidden="true" className={`mb-2 text-sm ${feedback.type === "error" ? "text-destructive" : "text-foreground"}`}>
          {feedback.text}
        </p>
      )}
      <div className="flex items-center justify-between gap-4">
        <PurchasePrice />
        <Button type="button" size="lg" className="h-12 flex-1 px-6 text-base sm:flex-none"
          disabled={!canPurchase} onClick={addToCart}>
          {canPurchase ? t.addToCart : t.unavailableButton}
        </Button>
      </div>
    </div>
  );
}

export function PurchaseProvider({ product, children }: { product: PurchaseProduct; children: ReactNode }) {
  const [weightId, setWeightId] = useState<number | null>(() => getDefaultWeightId(product.inStock, product.weights));
  const [grindId, setGrindId] = useState<number | null>(null);
  const [quantity, setQuantityState] = useState(1);
  const [feedback, setFeedback] = useState<Feedback>(null);

  const weight = product.weights.find((w) => w.id === weightId);
  const canPurchase = product.inStock && !!weight?.is_available;

  const selectWeight = (id: number) => {
    // وزن ناموجود هرگز انتخاب نمی‌شود
    if (!product.weights.some((w) => w.id === id && w.is_available)) return;
    setWeightId(id);
    setFeedback(null);
  };
  const selectGrind = (id: number) => {
    if (!product.grinds.some((g) => g.id === id)) return;
    setGrindId(id);
    setFeedback(null);
  };
  const setQuantity = (n: number) => {
    setQuantityState(Math.max(1, Math.floor(n)));
    setFeedback(null);
  };

  // تنها نقطه‌ی منطق خرید؛ فقط پیام نشان می‌دهد و چیزی ذخیره نمی‌کند
  const addToCart = () => {
    const error = validatePurchase({
      inStock: product.inStock, weight, grindRequired: product.grinds.length > 0, grindId, quantity,
    });
    setFeedback(error ? { type: "error", text: error } : { type: "success", text: t.feedback.added });
  };

  return (
    <Ctx.Provider value={{ product, weight, grindId, quantity, feedback, canPurchase, selectWeight, selectGrind, setQuantity, addToCart }}>
      <div>
        {children}
        <StickyBar />
      </div>
    </Ctx.Provider>
  );
}
