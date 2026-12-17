import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const baseQuery = fetchBaseQuery({
  baseUrl: "/api/",
  credentials: "include",

  prepareHeaders: (headers) => {
    headers.set("Accept", "application/json");

    return headers;
  },
});
