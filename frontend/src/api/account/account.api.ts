import { baseApi } from "@/api/base-api";
import type {
  AccountUser,
  UpdateAccountPayload,
  ChangePasswordPayload,
  DetailResponse,
} from "@/types/api";
export const accountApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMe: builder.query<AccountUser, void>({
      query: () => "accounts/me",
      providesTags: ["User", "Account"],
    }),
    updateMe: builder.mutation<AccountUser, UpdateAccountPayload>({
      query: (body) => ({ url: "accounts/me", method: "PATCH", body }),
      invalidatesTags: ["User", "Account"],
    }),
    changePassword: builder.mutation<DetailResponse, ChangePasswordPayload>({
      query: (body) => ({ url: "accounts/me/password", method: "POST", body }),
    }),
  }),
  overrideExisting: false,
});
export const {
  useGetMeQuery,
  useLazyGetMeQuery,
  useUpdateMeMutation,
  useChangePasswordMutation,
} = accountApi;
