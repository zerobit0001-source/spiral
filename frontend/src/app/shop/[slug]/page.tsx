import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { productContent as t } from "@/content/product";
import { PurchasePanel } from "@/components/product/PurchasePanel";
import { PurchaseProvider } from "@/components/product/PurchaseProvider";
import { ProductBreadcrumb } from "@/components/product/ProductBreadcrumb";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductHeader } from "@/components/product/ProductHeader";
import { ProductTabs } from "@/components/product/ProductTabs";
import { RelatedProducts } from "@/components/product/RelatedProducts";
import { productDetails } from "@/lib/mock-data";
import { SITE_URL } from "@/lib/config";
import {
  getProductDetail,
  getRelatedProducts,
  sortImages,
} from "@/lib/product";
import { buildShopHref } from "@/lib/shop";
import { productHref } from "@/lib/api";
import { Container } from "@/components/shared/Container";

type Props = { params: Promise<{ slug: string }> };

const safeDecode = (s: string) => {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
};
const abs = (path: string) =>
  /^https?:\/\//.test(path) ? path : `${SITE_URL}${path}`;

export function generateStaticParams() {
  return productDetails.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProductDetail(safeDecode((await params).slug));
  if (!product) return { title: t.notFound.title, robots: { index: false } };
  const title = `${product.name} | ${t.metadata.siteName}`;
  const image = sortImages(product.images)[0];
  return {
    title: { absolute: title },
    description: product.short_description,
    alternates: { canonical: productHref(product.slug) },
    openGraph: {
      type: "website",
      locale: "fa_IR",
      title,
      description: product.short_description,
      url: productHref(product.slug),
      ...(image
        ? {
            images: [{ url: image.image, alt: image.alt_text || product.name }],
          }
        : {}),
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description: product.short_description,
      ...(image ? { images: [image.image] } : {}),
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const product = getProductDetail(safeDecode((await params).slug));
  if (!product) notFound();

  const related = getRelatedProducts(product, 4);
  const images = sortImages(product.images);

  // فقط فیلدهای واقعی. Offer عمداً نیست: قیمت‌ها تومان است و کد ارز ISO ندارد.
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: product.name,
        description: product.short_description,
        category: product.category.name,
        url: abs(productHref(product.slug)),
        ...(images.length ? { image: images.map((i) => abs(i.image)) } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { name: t.breadcrumb.home, url: abs("/") },
          { name: t.breadcrumb.shop, url: abs("/shop") },
          {
            name: product.category.name,
            url: abs(buildShopHref({ categorySlug: product.category.slug })),
          },
          { name: product.name, url: abs(productHref(product.slug)) },
        ].map((item, i) => ({ "@type": "ListItem", position: i + 1, ...item })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <PurchaseProvider
        product={{
          inStock: product.in_stock,
          weights: product.weights,
          grinds: product.grinds,
        }}
      >
        <Container className="px-5 pb-16 pt-6 md:px-8 md:pt-8">
          <ProductBreadcrumb product={product} />
          <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-14">
            <ProductGallery images={product.images} name={product.name} />
            <div>
              <ProductHeader product={product} />
              <PurchasePanel />
            </div>
          </div>
          <ProductTabs product={product} />
          <RelatedProducts products={related} />
        </Container>
      </PurchaseProvider>
    </>
  );
}
