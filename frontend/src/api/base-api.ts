import { createApi } from "@reduxjs/toolkit/query/react";

import { baseQuery } from "./base-query";
import { API_TAGS } from "./api-tags";

export const baseApi = createApi({
  reducerPath: "api",

  baseQuery,

  tagTypes: API_TAGS,

  endpoints: () => ({}),

  refetchOnReconnect: true,
});
