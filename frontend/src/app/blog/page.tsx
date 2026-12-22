import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogHero } from "@/components/blog/blog-hero";
import { BlogListing } from "@/components/blog/blog-listing";
import { blogContent } from "@/content/blog";
import { getPreservedQuery, parsePageParam } from "@/lib/blog/params";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export async function generateMetadata({
  searchParams,
}: {
  searchParams: SearchParams;
}): Promise<Metadata> {
  const page = parsePageParam((await searchParams).page) ?? 1;
  const { title, description, pageSuffix } = blogContent.seo;

  return {
    title: page > 1 ? `${title} – ${pageSuffix(page)}` : title,
    description:
      page > 1 ? `${description} (${pageSuffix(page)})` : description,
    // Each page canonicalises to itself; page 1 to the clean URL.
    alternates: { canonical: page > 1 ? `/blog?page=${page}` : "/blog" },
  };
}

export default async function BlogPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const page = parsePageParam(params.page);
  if (page === null) notFound();

  return (
    // The root layout sets lang="fa" but no dir, so the page declares RTL itself.
    <main dir="rtl" className="overflow-x-clip">
      <BlogHero
        title={blogContent.hero.title}
        subtitle={blogContent.hero.subtitle}
      />
      <BlogListing
        page={page}
        basePath="/blog"
        query={getPreservedQuery(params)}
      />
    </main>
  );
}
