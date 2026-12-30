import { baseApi } from "@/api/base-api";
import type {
  AddCartItemPayload,
  Cart,
  UpdateCartItemPayload,
} from "@/types/api";
export const cartApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCart: builder.query<Cart, void>({
      query: () => "cart",
      providesTags: ["Cart"],
    }),
    clearCart: builder.mutation<Cart, void>({
      query: () => ({ url: "cart", method: "DELETE" }),
      invalidatesTags: ["Cart"],
    }),
    addCartItem: builder.mutation<Cart, AddCartItemPayload>({
      query: (body) => ({ url: "cart/items", method: "POST", body }),
      invalidatesTags: ["Cart"],
    }),
    updateCartItem: builder.mutation<
      Cart,
      { id: number; body: UpdateCartItemPayload }
    >({
      query: ({ id, body }) => ({
        url: `cart/items/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Cart"],
    }),
    removeCartItem: builder.mutation<Cart, number>({
      query: (id) => ({ url: `cart/items/${id}`, method: "DELETE" }),
      invalidatesTags: ["Cart"],
    }),
  }),
  overrideExisting: false,
});
export const {
  useGetCartQuery,
  useLazyGetCartQuery,
  useClearCartMutation,
  useAddCartItemMutation,
  useUpdateCartItemMutation,
  useRemoveCartItemMutation,
} = cartApi;
