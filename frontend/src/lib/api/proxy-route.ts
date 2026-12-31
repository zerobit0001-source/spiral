import "server-only";
import { NextRequest, NextResponse } from "next/server";
import { getAccessToken } from "@/lib/api/auth-cookies";
import { ApiError } from "@/lib/api/api-error";
import { serverApi } from "@/lib/api/server-api";
import { assertSameOrigin, toErrorResponse } from "@/lib/api/auth-route";

type RouteOptions = {
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  authenticated?: boolean;
  body?: boolean;
  backendPath: (
    request: NextRequest,
    params?: Record<string, string>,
  ) => string;
};
export async function proxyRoute(
  request: NextRequest,
  options: RouteOptions,
  params?: Record<string, string>,
) {
  if (options.method !== "GET") {
    const csrf = assertSameOrigin(request);
    if (csrf) return csrf;
  }
  let body: string | undefined;
  if (options.body) {
    try {
      body = JSON.stringify(await request.json());
    } catch {
      return NextResponse.json(
        {
          error: {
            code: "invalid",
            message: "بدنه درخواست معتبر نیست.",
            details: null,
          },
        },
        { status: 400 },
      );
    }
  }
  try {
    const accessToken = options.authenticated
      ? await getAccessToken()
      : undefined;
    if (options.authenticated && !accessToken)
      throw new ApiError(
        401,
        "نشست شما منقضی شده است. دوباره وارد شوید.",
        "not_authenticated",
      );
    const result = await serverApi<unknown>(
      options.backendPath(request, params),
      { method: options.method, body, accessToken },
    );
    if (result === undefined) return new NextResponse(null, { status: 204 });
    return NextResponse.json(result);
  } catch (error) {
    return toErrorResponse(error);
  }
}
