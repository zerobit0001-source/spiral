import Image from "next/image";
import Link from "next/link";
import { Coffee } from "lucide-react";
import { shopContent as t } from "@/content/shop";
import { productHref } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import type { Product } from "@/types";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const price = formatPrice(product.min_price);
  return (
    <Link
      href={productHref(product.slug)}
      className="group block h-full rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <Card className="h-full gap-0 py-0 transition-shadow group-hover:shadow-sm">
        <div className="relative aspect-square bg-muted">
          {product.primary_image ? (
            <Image
              src={product.primary_image}
              alt={product.name}
              fill
              priority={priority}
              sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
            />
          ) : (
            <div role="img" aria-label={t.product.imageFallback}
              className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-muted-foreground">
              <Coffee className="size-8" strokeWidth={1.4} />
              <span className="font-english text-xs tracking-[0.18em]">SPIRAL</span>
            </div>
          )}
        </div>
        <CardContent className="gap-2 p-3 sm:p-4">
          <p className="text-xs text-muted-foreground">{product.category.name}</p>
          <CardTitle role="heading" aria-level={3} className="text-sm font-semibold leading-6 sm:text-base">
            {product.name}
          </CardTitle>
          <p className="line-clamp-2 text-xs leading-6 text-muted-foreground sm:text-sm">{product.short_description}</p>
          <div className="mt-1 flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
            {price && (
              <p className="text-xs sm:text-sm">
                <span className="text-muted-foreground">{t.product.startingFrom} </span>
                <span className="font-semibold">{price}</span> {t.product.currency}
              </p>
            )}
            {product.in_stock ? (
              <span className="text-xs text-muted-foreground">{t.product.inStock}</span>
            ) : (
              <Badge variant="outline">{t.product.outOfStock}</Badge>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
