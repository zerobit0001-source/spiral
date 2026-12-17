const backendUrl = process.env.BACKEND_API_URL;

if (!backendUrl) {
  throw new Error("BACKEND_API_URL is not configured.");
}

export const API_CONFIG = {
  baseUrl: backendUrl.replace(/\/+$/, ""),
  timeout: 15_000,
} as const;
