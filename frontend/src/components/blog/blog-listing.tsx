import { notFound } from "next/navigation";
import { Container } from "@/components/shared/Container";
import { BlogCard } from "@/components/blog/blog-card";
import { BlogCategoryNav } from "@/components/blog/blog-category-nav";
import { BlogPagination } from "@/components/blog/blog-pagination";
import { LocalizedText } from "@/components/shared/localized-text";
import { blogContent } from "@/content/blog";
import {
  BLOG_PAGE_SIZE,
  getBlogCategories,
  getBlogPosts,
} from "@/lib/blog/api";

interface BlogListingProps {
  page: number;
  basePath: string;
  categorySlug?: string;
  query?: Record<string, string>;
}

/** Category nav + article grid + pagination, shared by /blog and archives. */
export async function BlogListing({
  page,
  basePath,
  categorySlug,
  query,
}: BlogListingProps) {
  const [categories, posts] = await Promise.all([
    getBlogCategories(),
    getBlogPosts({ page, categorySlug }),
  ]);

  const totalPages = Math.max(1, Math.ceil(posts.count / BLOG_PAGE_SIZE));
  if (page > totalPages) notFound();

  return (
    <Container className="pb-16 md:pb-24">
      <BlogCategoryNav categories={categories} activeSlug={categorySlug} />

      <section aria-labelledby="blog-articles-title" className="mt-8 md:mt-10">
        <h2 id="blog-articles-title" className="sr-only">
          {blogContent.grid.srHeading}
        </h2>

        {posts.results.length > 0 ? (
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-12">
            {posts.results.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-2 rounded-xl border border-dashed border-foreground/25 px-6 py-16 text-center">
            <LocalizedText
              as="p"
              align="center"
              text={blogContent.grid.emptyTitle}
              className="text-lg font-semibold"
            />
            <LocalizedText
              as="p"
              align="center"
              text={blogContent.grid.emptyText}
              className="text-sm text-muted-foreground"
            />
          </div>
        )}
      </section>

      <BlogPagination
        page={page}
        totalPages={totalPages}
        basePath={basePath}
        query={query}
      />
    </Container>
  );
}
