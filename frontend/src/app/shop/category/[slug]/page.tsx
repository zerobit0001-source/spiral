import type { Metadata } from "next";
import { getShopCategoryBySlug } from "@/lib/mock-data";
import { buildShopMetadata } from "@/lib/shop-metadata";
import type { RawSearchParams } from "@/lib/shop";
import { ShopListing } from "@/app/components/shop/ShopListing";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<RawSearchParams>;
};

export async function generateMetadata({
  params,
  searchParams,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  return buildShopMetadata(getShopCategoryBySlug(slug), await searchParams);
}

export default async function ShopCategoryPage({
  params,
  searchParams,
}: Props) {
  const { slug } = await params;
  return <ShopListing categorySlug={slug} rawParams={await searchParams} />;
}
