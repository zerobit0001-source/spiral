import { API_CONFIG } from "./api-config";
import { ApiError, type ApiErrorBody } from "./api-error";

type ServerApiOptions = Omit<RequestInit, "headers"> & {
  accessToken?: string;
  headers?: HeadersInit;
};

export async function serverApi<T>(
  path: string,
  options: ServerApiOptions = {},
): Promise<T> {
  const { accessToken, headers: customHeaders, ...requestOptions } = options;

  const headers = new Headers(customHeaders);

  headers.set("Accept", "application/json");

  if (accessToken) {
    headers.set("Authorization", `Bearer ${accessToken}`);
  }

  if (
    requestOptions.body &&
    !(requestOptions.body instanceof FormData) &&
    !headers.has("Content-Type")
  ) {
    headers.set("Content-Type", "application/json");
  }

  const normalizedPath = path.replace(/^\/+/, "");

  const controller = new AbortController();

  const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.timeout);

  try {
    const response = await fetch(`${API_CONFIG.baseUrl}/${normalizedPath}`, {
      ...requestOptions,
      headers,
      signal: controller.signal,
      cache: "no-store",
    });

    if (response.status === 204) {
      return undefined as T;
    }

    const contentType = response.headers.get("content-type");

    const isJson = contentType?.includes("application/json");

    const data: unknown = isJson
      ? await response.json()
      : await response.text();

    if (!response.ok) {
      const errorBody = data as ApiErrorBody;

      throw new ApiError(
        response.status,
        errorBody?.error?.message ?? "خطایی در ارتباط با سرور رخ داد.",
        errorBody?.error?.code ?? "server_error",
        errorBody?.error?.details ?? null,
      );
    }

    return data as T;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }

    if (error instanceof Error && error.name === "AbortError") {
      throw new ApiError(408, "زمان درخواست به پایان رسید.", "request_timeout");
    }

    throw new ApiError(0, "ارتباط با سرور برقرار نشد.", "network_error");
  } finally {
    clearTimeout(timeoutId);
  }
}
