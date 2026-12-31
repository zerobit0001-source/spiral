import { baseApi } from "@/api/base-api";
import type {
  Category,
  ProductDetail,
  ProductListParams,
  ProductListResponse,
} from "@/types/api";
export const catalogApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCategories: builder.query<Category[], void>({
      query: () => "categories",
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: "Category" as const, id })),
              { type: "Category", id: "LIST" },
            ]
          : [{ type: "Category", id: "LIST" }],
    }),
    getProducts: builder.query<ProductListResponse, ProductListParams | void>({
      query: (params) => ({ url: "products", params: params ?? undefined }),
      providesTags: (result) =>
        result
          ? [
              ...result.results.map(({ id }) => ({
                type: "Product" as const,
                id,
              })),
              { type: "Product", id: "LIST" },
            ]
          : [{ type: "Product", id: "LIST" }],
    }),
    getProduct: builder.query<ProductDetail, string>({
      query: (slug) => `products/${encodeURIComponent(slug)}`,
      providesTags: (_r, _e, slug) => [{ type: "Product", id: slug }],
    }),
  }),
  overrideExisting: false,
});
export const {
  useGetCategoriesQuery,
  useLazyGetCategoriesQuery,
  useGetProductsQuery,
  useLazyGetProductsQuery,
  useGetProductQuery,
  useLazyGetProductQuery,
} = catalogApi;
