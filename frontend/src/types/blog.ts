/**
 * Blog types.
 *
 * Add `export * from "./blog";` to src/types/index.ts so they are available
 * from "@/types" too. (Blog files import from "@/types/blog" directly.)
 *
 * Field names follow the planned backend fields. Adjust here if the final
 * API contract differs.
 */

export interface BlogCategory {
  id: number;
  name: string;
  slug: string;
  description?: string;
}

export type BlogCategoryBrief = Pick<BlogCategory, "id" | "name" | "slug">;

export interface BlogSeo {
  meta_title: string;
  meta_description: string;
}

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  /** Absolute image URL from the API, or null. */
  cover_image: string | null;
  cover_image_alt?: string;
  category: BlogCategoryBrief;
  author: string;
  /** ISO 8601 */
  published_at: string;
  /** Minutes */
  reading_time: number;
  tags: string[];
  /** Sanitized at render time; never trusted as raw HTML. */
  content_html: string;
  seo: BlogSeo;
}

/** What the listing page needs from each post. */
export type BlogPostSummary = Pick<
  BlogPost,
  | "id"
  | "title"
  | "slug"
  | "excerpt"
  | "cover_image"
  | "cover_image_alt"
  | "category"
  | "published_at"
  | "reading_time"
>;

/** Same envelope the catalog API uses (count / next / previous / results). */
export interface BlogPaginated<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}
