import { baseApi } from "@/api/base-api";
import type {
  Payment,
  PaymentListParams,
  PaymentStartPayload,
  PaymentStartResult,
} from "@/types/api";
export const paymentsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    startPayment: builder.mutation<PaymentStartResult, PaymentStartPayload>({
      query: (body) => ({ url: "payments/start", method: "POST", body }),
      invalidatesTags: ["Payment"],
    }),
    getPayments: builder.query<Payment[], PaymentListParams | void>({
      query: (params) => ({ url: "payments", params: params ?? undefined }),
      providesTags: ["Payment"],
    }),
  }),
  overrideExisting: false,
});
export const {
  useStartPaymentMutation,
  useGetPaymentsQuery,
  useLazyGetPaymentsQuery,
} = paymentsApi;
