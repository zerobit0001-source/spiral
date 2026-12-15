import { Check } from "lucide-react";
import { productContent as t } from "@/content/product";
import { Badge } from "@/components/ui/badge";
import type { ProductDetail } from "@/types";

export function ProductHeader({ product }: { product: ProductDetail }) {
  return (
    <header>
      <p className="text-sm text-muted-foreground">{product.category.name}</p>
      <h1 className="mt-2 text-2xl font-bold leading-snug md:text-3xl">{product.name}</h1>
      <p className="mt-3 leading-8 text-muted-foreground">{product.short_description}</p>
      <div className="mt-4">
        {product.in_stock ? (
          <span className="inline-flex items-center gap-1.5 text-sm">
            <Check className="size-4" aria-hidden="true" />
            {t.availability.inStock}
          </span>
        ) : (
          <Badge variant="outline">{t.availability.outOfStock}</Badge>
        )}
      </div>
    </header>
  );
}
