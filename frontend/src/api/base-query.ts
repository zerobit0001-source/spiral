import {
  fetchBaseQuery,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
const rawBaseQuery = fetchBaseQuery({
  baseUrl: "/api/",
  credentials: "include",
  prepareHeaders: (headers) => {
    headers.set("Accept", "application/json");
    return headers;
  },
});
let refreshPromise: Promise<boolean> | null = null;
const baseQueryWithRefresh: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await rawBaseQuery(args, api, extraOptions);
  const requestUrl = typeof args === "string" ? args : args.url;
  const isAuthRoute = requestUrl.startsWith("auth/");
  const errorData = result.error?.data as
    | { error?: { code?: string } }
    | undefined;
  if (
    result.error?.status === 401 &&
    errorData?.error?.code === "token_not_valid" &&
    !isAuthRoute
  ) {
    if (!refreshPromise) {
      refreshPromise = (async () => {
        const refreshResult = await rawBaseQuery(
          { url: "auth/token/refresh", method: "POST" },
          api,
          extraOptions,
        );
        return !refreshResult.error;
      })().finally(() => {
        refreshPromise = null;
      });
    }
    const refreshed = await refreshPromise;
    if (refreshed) result = await rawBaseQuery(args, api, extraOptions);
  }
  return result;
};
export const baseQuery = baseQueryWithRefresh;
