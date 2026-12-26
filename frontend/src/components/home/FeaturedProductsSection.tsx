import Image from "next/image";
import Link from "next/link";
import { landingContent as c } from "@/content/landing";
import { productHref } from "@/lib/api";
import { formatPrice } from "@/lib/format";
import { SectionHeading } from "./SectionHeading";
import { mockFeaturedProducts } from "@/lib/mock-data";
import { Container } from "@/components/shared/Container";


export async function getFeaturedProducts(limit: number) {
  return {
    ok: true as const,
    data: mockFeaturedProducts.slice(0, limit),
  };
}

export async function FeaturedProductsSection() {
  const t = c.featuredProducts;
  const { ok, data } = await getFeaturedProducts(4);
  return (
    <section aria-labelledby="featured-title" className="py-16 md:py-24">
      <Container className=" px-5 md:px-8">
        <SectionHeading
          id="featured-title"
          title={t.heading}
          description={t.description}
          linkLabel={t.viewAllLabel}
          linkHref={t.viewAllHref}
        />
        {!ok ? (
          <p role="status" className="text-muted-foreground">
            {t.errorState}
          </p>
        ) : data.length === 0 ? (
          <p className="text-muted-foreground">{t.emptyState}</p>
        ) : (
          <ul className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
            {data.map((p) => {
              const price = formatPrice(p.min_price);
              return (
                <li key={p.id}>
                  <Link href={productHref(p.slug)} className="group block">
                    <div className="relative aspect-square overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10">
                      {p.image ? (
                        <Image
                          src={p.image}
                          alt={p.name}
                          fill
                          loading="lazy"
                          sizes="(min-width:1024px) 25vw, 50vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                      ) : (
                        <span className="absolute inset-0 flex items-center justify-center text-sm text-muted-foreground">
                          {t.noImageLabel}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-4 text-base font-semibold leading-7">
                      {p.name}
                    </h3>
                    {p.short_description && (
                      <p className="mt-1 line-clamp-2 text-sm leading-6 text-muted-foreground">
                        {p.short_description}
                      </p>
                    )}
                    <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-3">
                      {price && (
                        <p className="text-sm">
                          <span className="text-muted-foreground">
                            {t.startingFrom}{" "}
                          </span>
                          <span className="font-semibold">{price}</span>{" "}
                          {t.currency}
                        </p>
                      )}
                      {typeof p.in_stock === "boolean" && (
                        <span
                          className={
                            p.in_stock
                              ? "text-xs text-muted-foreground"
                              : "text-xs text-destructive"
                          }
                        >
                          {p.in_stock ? t.inStock : t.outOfStock}
                        </span>
                      )}
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </Container>
    </section>
  );
}
