import { baseApi } from "@/api/base-api";
import type {
  BlogAuthor,
  BlogCategory,
  BlogCategoryDetail,
  BlogPost,
  BlogPostListParams,
  BlogPostListResponse,
  BlogTag,
} from "@/types/api";

export const blogApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getBlogPosts: builder.query<BlogPostListResponse, BlogPostListParams | void>({
      query: (params) => ({ url: "blog/posts", params: params ?? undefined }),
      providesTags: (result) =>
        result
          ? [
              ...result.results.map(({ id }) => ({ type: "BlogPost" as const, id })),
              { type: "BlogPost", id: "LIST" },
            ]
          : [{ type: "BlogPost", id: "LIST" }],
    }),
    getBlogPost: builder.query<BlogPost, string>({
      query: (slug) => `blog/posts/${encodeURIComponent(slug)}`,
      providesTags: (_result, _error, slug) => [{ type: "BlogPost", id: slug }],
    }),
    getBlogCategories: builder.query<BlogCategory[], void>({
      query: () => "blog/categories",
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: "BlogCategory" as const, id })),
              { type: "BlogCategory", id: "LIST" },
            ]
          : [{ type: "BlogCategory", id: "LIST" }],
    }),
    getBlogCategory: builder.query<BlogCategoryDetail, string>({
      query: (slug) => `blog/categories/${encodeURIComponent(slug)}`,
      providesTags: (_result, _error, slug) => [{ type: "BlogCategory", id: slug }],
    }),
    getBlogTags: builder.query<BlogTag[], void>({
      query: () => "blog/tags",
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: "BlogTag" as const, id })),
              { type: "BlogTag", id: "LIST" },
            ]
          : [{ type: "BlogTag", id: "LIST" }],
    }),
    getBlogAuthors: builder.query<BlogAuthor[], void>({
      query: () => "blog/authors",
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: "BlogAuthor" as const, id })),
              { type: "BlogAuthor", id: "LIST" },
            ]
          : [{ type: "BlogAuthor", id: "LIST" }],
    }),
    getBlogAuthor: builder.query<BlogAuthor, string>({
      query: (slug) => `blog/authors/${encodeURIComponent(slug)}`,
      providesTags: (_result, _error, slug) => [{ type: "BlogAuthor", id: slug }],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetBlogPostsQuery,
  useLazyGetBlogPostsQuery,
  useGetBlogPostQuery,
  useLazyGetBlogPostQuery,
  useGetBlogCategoriesQuery,
  useGetBlogCategoryQuery,
  useGetBlogTagsQuery,
  useGetBlogAuthorsQuery,
  useGetBlogAuthorQuery,
} = blogApi;
