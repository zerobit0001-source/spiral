import type { Paginated } from "./common";

export interface BlogSeo {
  title: string;
  description: string;
}

export interface BlogAuthorBrief {
  name: string;
  slug: string;
  avatar: string | null;
}

export interface BlogAuthor extends BlogAuthorBrief {
  id: number;
  bio: string;
  article_count: number;
}

export interface BlogCategoryBrief {
  name: string;
  slug: string;
}

export interface BlogCategory {
  id: number;
  name: string;
  slug: string;
  description: string;
  image: string | null;
  article_count: number;
}

export interface BlogCategoryDetail extends BlogCategory {
  seo: BlogSeo;
}

export interface BlogTagBrief {
  name: string;
  slug: string;
}

export interface BlogTag {
  id: number;
  name: string;
  slug: string;
  article_count: number;
}

export interface BlogPostSummary {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  cover_image: string | null;
  author: BlogAuthorBrief;
  category: BlogCategoryBrief;
  published_at: string;
  reading_time: number;
  is_featured: boolean;
}

export interface BlogPost extends BlogPostSummary {
  content: string;
  author: BlogAuthorBrief & { bio: string };
  tags: BlogTagBrief[];
  seo: BlogSeo;
  related_articles: BlogPostSummary[];
}

export interface BlogPostListParams {
  page?: number;
  page_size?: number;
  category?: string;
  tag?: string;
  author?: string;
  search?: string;
  featured?: boolean;
  ordering?:
    | "-published_at"
    | "published_at"
    | "title"
    | "-title"
    | "reading_time"
    | "-reading_time";
}

export type BlogPostListResponse = Paginated<BlogPostSummary>;
