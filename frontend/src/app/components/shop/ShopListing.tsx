import { notFound } from "next/navigation";
import { shopContent as t } from "@/content/shop";
import { getShopCategoryBySlug, shopCategories, shopProducts } from "@/lib/mock-data";
import { filterAndSort, paginate, parseShopQuery, buildShopHref, type RawSearchParams } from "@/lib/shop";
import { CategoryPicker } from "./CategoryPicker";
import { EmptyState } from "./EmptyState";
import { ProductCard } from "./ProductCard";
import { ShopBreadcrumb } from "./ShopBreadcrumb";
import { ShopPagination } from "./ShopPagination";
import { ShopToolbar } from "./ShopToolbar";
import { Container } from "@/components/shared/Container";

const nf = new Intl.NumberFormat("fa-IR");

export function ShopListing({ categorySlug, rawParams }: { categorySlug?: string; rawParams: RawSearchParams }) {
  const category = categorySlug ? getShopCategoryBySlug(categorySlug) : undefined;
  if (categorySlug && !category) notFound();

  const q = parseShopQuery(rawParams);
  const filtered = filterAndSort(shopProducts, categorySlug, q);
  const { items, totalPages, total } = paginate(filtered, q.page);
  const outOfRange = total > 0 && q.page > totalPages;
  const searching = q.search !== "";

  const heading = category ? category.name : searching ? t.title.search : t.title.all;
  const base = { categorySlug, search: q.search, ordering: q.ordering, inStock: q.inStock };
  const resetHref = buildShopHref({ categorySlug });

  const empty = outOfRange
    ? { ...t.empty.invalidPage, label: t.empty.firstPage, href: buildShopHref(base) }
    : shopProducts.length === 0
      ? { ...t.empty.noProducts }
      : searching
        ? { ...t.empty.noSearch, label: t.empty.reset, href: resetHref }
        : q.inStock
          ? { ...t.empty.noFiltered, label: t.empty.reset, href: resetHref }
          : category
            ? { ...t.empty.noCategory, label: t.category.all, href: "/shop" }
            : { ...t.empty.noProducts };

  return (
    <Container className="px-5 pb-20 pt-8 md:px-8 md:pt-12">
      {/* ۱ و ۲: عنوان و انتخاب دسته */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold leading-snug md:text-4xl">{heading}</h1>
          {searching && !category && (
            <p className="mt-2 text-sm text-muted-foreground">{t.searchFor} «{q.search}»</p>
          )}
        </div>
        <CategoryPicker categories={shopCategories} selectedSlug={categorySlug} search={q.search}
          ordering={q.ordering} inStock={q.inStock} />
      </div>

      {/* ۳: جست‌وجو و فیلتر */}
      <div className="mt-6">
        <ShopToolbar state={{ categorySlug, search: q.search, ordering: q.ordering, inStock: q.inStock }} />
      </div>

      {/* ۴: مسیر صفحه */}
      <div className="mt-6">
        <ShopBreadcrumb category={category} searching={searching} />
      </div>

      {/* ۵: شبکه‌ی محصولات */}
      <section aria-label={heading} className="mt-6">
        {items.length > 0 ? (
          <>
            <p className="mb-4 text-sm text-muted-foreground" aria-live="polite">
              {nf.format(total)} {t.results.countSuffix}
            </p>
            <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
              {items.map((p, i) => (
                <li key={p.id}><ProductCard product={p} priority={i < 2} /></li>
              ))}
            </ul>
          </>
        ) : (
          <EmptyState title={empty.title} text={empty.text}
            actionLabel={"label" in empty ? empty.label : undefined}
            actionHref={"href" in empty ? empty.href : undefined} />
        )}
      </section>

      {/* ۶: صفحه‌بندی */}
      {items.length > 0 && <ShopPagination current={q.page} totalPages={totalPages} base={base} />}

      {/* ۷: توضیح دسته؛ فقط در صفحه‌ی دسته */}
      {category?.description && (
        <section aria-labelledby="category-about" className="mt-16 border-t border-border pt-10">
          <h2 id="category-about" className="text-xl font-semibold">{category.name}</h2>
          <div className="mt-4 max-w-2xl space-y-4 leading-8 text-muted-foreground">
            {category.description.split("\n\n").map((para, i) => (<p key={i}>{para}</p>))}
          </div>
        </section>
      )}
    </Container>
  );
}
