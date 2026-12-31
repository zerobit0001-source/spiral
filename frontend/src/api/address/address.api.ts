import { baseApi } from "@/api/base-api";
import type {
  Address,
  CreateAddressPayload,
  UpdateAddressPayload,
} from "@/types/api";
export const addressApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAddresses: builder.query<Address[], void>({
      query: () => "addresses",
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: "Address" as const, id })),
              { type: "Address", id: "LIST" },
            ]
          : [{ type: "Address", id: "LIST" }],
    }),
    getAddress: builder.query<Address, number>({
      query: (id) => `addresses/${id}`,
      providesTags: (_r, _e, id) => [{ type: "Address", id }],
    }),
    createAddress: builder.mutation<Address, CreateAddressPayload>({
      query: (body) => ({ url: "addresses", method: "POST", body }),
      invalidatesTags: [{ type: "Address", id: "LIST" }],
    }),
    updateAddress: builder.mutation<
      Address,
      { id: number; body: UpdateAddressPayload }
    >({
      query: ({ id, body }) => ({
        url: `addresses/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: (_r, _e, { id }) => [
        { type: "Address", id },
        { type: "Address", id: "LIST" },
      ],
    }),
    replaceAddress: builder.mutation<
      Address,
      { id: number; body: CreateAddressPayload }
    >({
      query: ({ id, body }) => ({
        url: `addresses/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: (_r, _e, { id }) => [
        { type: "Address", id },
        { type: "Address", id: "LIST" },
      ],
    }),
    deleteAddress: builder.mutation<void, number>({
      query: (id) => ({ url: `addresses/${id}`, method: "DELETE" }),
      invalidatesTags: [{ type: "Address", id: "LIST" }],
    }),
    setDefaultAddress: builder.mutation<Address, number>({
      query: (id) => ({ url: `addresses/${id}/set-default`, method: "POST" }),
      invalidatesTags: (_r, _e, id) => [
        { type: "Address", id },
        { type: "Address", id: "LIST" },
      ],
    }),
  }),
  overrideExisting: false,
});
export const {
  useGetAddressesQuery,
  useLazyGetAddressesQuery,
  useGetAddressQuery,
  useCreateAddressMutation,
  useUpdateAddressMutation,
  useReplaceAddressMutation,
  useDeleteAddressMutation,
  useSetDefaultAddressMutation,
} = addressApi;
