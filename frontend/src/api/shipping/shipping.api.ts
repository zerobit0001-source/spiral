import { baseApi } from "@/api/base-api";
import type { ShippingMethod } from "@/types/api";
export const shippingApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getShippingMethods: builder.query<ShippingMethod[], void>({
      query: () => "shipping/methods",
      providesTags: ["Shipping"],
    }),
  }),
  overrideExisting: false,
});
export const { useGetShippingMethodsQuery, useLazyGetShippingMethodsQuery } =
  shippingApi;
