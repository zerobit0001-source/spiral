/**
 * Blog data layer. Pages never touch mock data directly — they only call these
 * functions, so switching to the real API means changing this file only.
 *
 * TODO(backend): the blog endpoints are not defined in the API blueprint yet.
 * Once they are, replace the bodies below with fetch() calls and pass `page`
 * and the category slug to the server, so pagination stays server-side.
 * Pagination here is already done "server-style" (slice by page), never in the UI.
 */
import { MOCK_CATEGORIES, MOCK_POSTS } from "@/lib/blog/mock-data";
import type {
  BlogCategory,
  BlogPaginated,
  BlogPostSummary,
} from "@/types/blog";

export const BLOG_PAGE_SIZE = 10;

export async function getBlogCategories(): Promise<BlogCategory[]> {
  return MOCK_CATEGORIES;
}

export async function getBlogCategory(slug: string): Promise<BlogCategory | null> {
  return MOCK_CATEGORIES.find((category) => category.slug === slug) ?? null;
}

interface GetBlogPostsParams {
  page: number;
  categorySlug?: string;
}

export async function getBlogPosts({
  page,
  categorySlug,
}: GetBlogPostsParams): Promise<BlogPaginated<BlogPostSummary>> {
  const filtered = MOCK_POSTS.filter(
    (post) => !categorySlug || post.category.slug === categorySlug
  ).sort((a, b) => b.published_at.localeCompare(a.published_at));

  const start = (page - 1) * BLOG_PAGE_SIZE;

  return {
    count: filtered.length,
    next: null, // pagination links are derived from `count` and BLOG_PAGE_SIZE
    previous: null,
    results: filtered
      .slice(start, start + BLOG_PAGE_SIZE)
      .map(
        ({
          id,
          title,
          slug,
          excerpt,
          cover_image,
          cover_image_alt,
          category,
          published_at,
          reading_time,
        }) => ({
          id,
          title,
          slug,
          excerpt,
          cover_image,
          cover_image_alt,
          category,
          published_at,
          reading_time,
        })
      ),
  };
}
