import { baseApi } from "@/api/base-api";
// Blueprint specifies the endpoint and HTTP status codes, but does not define a response body schema.
export const healthApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getHealth: builder.query<unknown, void>({ query: () => "health" }),
  }),
  overrideExisting: false,
});
export const { useGetHealthQuery, useLazyGetHealthQuery } = healthApi;
