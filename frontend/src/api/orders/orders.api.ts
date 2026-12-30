import { baseApi } from "@/api/base-api";
import type {
  CheckoutPayload,
  OrderDetail,
  OrderListResponse,
} from "@/types/api";
export const ordersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    checkout: builder.mutation<OrderDetail, CheckoutPayload>({
      query: (body) => ({ url: "orders/checkout", method: "POST", body }),
      invalidatesTags: ["Cart", { type: "Order", id: "LIST" }],
    }),
    getOrders: builder.query<OrderListResponse, number | void>({
      query: (page) => ({ url: "orders", params: page ? { page } : undefined }),
      providesTags: (result) =>
        result
          ? [
              ...result.results.map(({ number }) => ({
                type: "Order" as const,
                id: number,
              })),
              { type: "Order", id: "LIST" },
            ]
          : [{ type: "Order", id: "LIST" }],
    }),
    getOrder: builder.query<OrderDetail, string>({
      query: (number) => `orders/${encodeURIComponent(number)}`,
      providesTags: (_r, _e, number) => [{ type: "Order", id: number }],
    }),
    cancelOrder: builder.mutation<OrderDetail, string>({
      query: (number) => ({
        url: `orders/${encodeURIComponent(number)}/cancel`,
        method: "POST",
      }),
      invalidatesTags: (_r, _e, number) => [
        { type: "Order", id: number },
        { type: "Order", id: "LIST" },
      ],
    }),
  }),
  overrideExisting: false,
});
export const {
  useCheckoutMutation,
  useGetOrdersQuery,
  useLazyGetOrdersQuery,
  useGetOrderQuery,
  useLazyGetOrderQuery,
  useCancelOrderMutation,
} = ordersApi;
