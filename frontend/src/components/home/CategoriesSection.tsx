import Image from "next/image";
import Link from "next/link";

import { landingContent as c } from "@/content/landing";
import { categoryHref } from "@/lib/api";
import { mockCategories } from "@/lib/mock-data";
import type { Category } from "@/types";
import { Container } from "@/components/shared/Container";

import { SectionHeading } from "./SectionHeading";

export async function CategoriesSection() {
  const t = c.categories;

  // Temporary mock data
  const data: Category[] = mockCategories;
  const ok = true;

  return (
    <section
      aria-labelledby="categories-title"
      className="bg-card py-16 md:py-24"
    >
      <Container className="px-5 md:px-8">
        <SectionHeading
          id="categories-title"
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
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
            {data.map((cat) => (
              <li key={cat.id}>
                <Link href={categoryHref(cat.slug)} className="group block">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-muted">
                    {cat.image ? (
                      <Image
                        src={cat.image}
                        alt={cat.name}
                        fill
                        sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <span className="absolute inset-0 flex items-center justify-center text-sm text-muted-foreground">
                        {t.noImageLabel}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-base font-semibold transition-colors group-hover:text-accent">
                    {cat.name}
                  </h3>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}
