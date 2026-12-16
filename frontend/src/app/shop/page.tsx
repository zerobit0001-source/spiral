import type { Metadata } from "next";
import { buildShopMetadata } from "@/lib/shop-metadata";
import type { RawSearchParams } from "@/lib/shop";
import { ShopListing } from "../components/shop/ShopListing";

type Props = { searchParams: Promise<RawSearchParams> };

export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  return buildShopMetadata(undefined, await searchParams);
}

export default async function ShopPage({ searchParams }: Props) {
  return <ShopListing rawParams={await searchParams} />;
}
