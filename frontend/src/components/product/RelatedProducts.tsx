import { ProductCard } from "@/app/components/shop/ProductCard";
import { productContent as t } from "@/content/product";
import type { Product } from "@/types";

export function RelatedProducts({ products }: { products: Product[] }) {
  if (products.length === 0) return null;
  return (
    <section aria-labelledby="related-title" className="mt-14 md:mt-20">
      <h2 id="related-title" className="mb-6 text-xl font-bold md:text-2xl">
        {t.related.heading}
      </h2>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 lg:gap-6">
        {products.map((p) => (
          <li key={p.id}>
            <ProductCard product={p} />
          </li>
        ))}
      </ul>
    </section>
  );
}
