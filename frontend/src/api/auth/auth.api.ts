import { baseApi } from "@/api/base-api";
import type {
  LoginPayload,
  LoginResponse,
  OtpRequestPayload,
  OtpRequestResult,
  OtpVerifyPayload,
  OtpVerifyResponse,
  PasswordResetPayload,
  PasswordResetResponse,
} from "@/types";

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    requestOtp: builder.mutation<OtpRequestResult, OtpRequestPayload>({
      query: (body) => ({
        url: "auth/otp/request",
        method: "POST",
        body,
      }),
    }),

    verifyOtp: builder.mutation<OtpVerifyResponse, OtpVerifyPayload>({
      query: (body) => ({
        url: "auth/otp/verify",
        method: "POST",
        body,
      }),
      invalidatesTags: ["User"],
    }),

    login: builder.mutation<LoginResponse, LoginPayload>({
      query: (body) => ({
        url: "auth/login",
        method: "POST",
        body,
      }),
      invalidatesTags: ["User"],
    }),

    resetPassword: builder.mutation<
      PasswordResetResponse,
      PasswordResetPayload
    >({
      query: (body) => ({
        url: "auth/password/reset",
        method: "POST",
        body,
      }),
    }),

    logout: builder.mutation<{ detail: string }, void>({
      query: () => ({
        url: "auth/logout",
        method: "POST",
      }),
      invalidatesTags: ["User"],
    }),
  }),
  overrideExisting: false,
});

export const {
  useRequestOtpMutation,
  useVerifyOtpMutation,
  useLoginMutation,
  useResetPasswordMutation,
  useLogoutMutation,
} = authApi;
