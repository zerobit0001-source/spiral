import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogHero } from "@/components/blog/blog-hero";
import { BlogListing } from "@/components/blog/blog-listing";
import { blogContent } from "@/content/blog";
import { getBlogCategory } from "@/lib/blog/api";
import {
  categoryPath,
  getPreservedQuery,
  parsePageParam,
  safeDecode,
} from "@/lib/blog/params";

type Params = Promise<{ slug: string }>;
type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: SearchParams;
}): Promise<Metadata> {
  const slug = safeDecode((await params).slug);
  const category = await getBlogCategory(slug);
  if (!category) return {};

  const page = parsePageParam((await searchParams).page) ?? 1;
  const suffix = blogContent.seo.pageSuffix(page);
  const base = category.description ?? blogContent.archive.description(category.name);
  const path = categoryPath(category.slug);

  return {
    title: page > 1 ? `${category.name} – ${suffix}` : category.name,
    description: page > 1 ? `${base} (${suffix})` : base,
    alternates: { canonical: page > 1 ? `${path}?page=${page}` : path },
  };
}

export default async function BlogCategoryPage({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: SearchParams;
}) {
  const slug = safeDecode((await params).slug);
  const category = await getBlogCategory(slug);
  if (!category) notFound();

  const query = await searchParams;
  const page = parsePageParam(query.page);
  if (page === null) notFound();

  return (
    <main dir="rtl" className="overflow-x-clip">
      <BlogHero
        eyebrow={blogContent.archive.eyebrow}
        title={category.name}
        subtitle={category.description}
      />
      <BlogListing
        page={page}
        basePath={categoryPath(category.slug)}
        categorySlug={category.slug}
        query={getPreservedQuery(query)}
      />
    </main>
  );
}
