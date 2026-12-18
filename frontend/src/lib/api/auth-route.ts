import "server-only";

import { NextResponse, type NextRequest } from "next/server";

import { ApiError } from "@/lib/api/api-error";

export function assertSameOrigin(request: NextRequest) {
  const expectedOrigin = request.nextUrl.origin;
  const origin = request.headers.get("origin");
  const referer = request.headers.get("referer");
  let refererOrigin: string | null = null;

  if (referer) {
    try {
      refererOrigin = new URL(referer).origin;
    } catch {
      refererOrigin = null;
    }
  }

  const candidate = origin ?? refererOrigin;

  if (!candidate || candidate !== expectedOrigin) {
    return NextResponse.json(
      {
        error: {
          code: "csrf_failed",
          message: "درخواست نامعتبر است. صفحه را تازه‌سازی و دوباره تلاش کنید.",
          details: null,
        },
      },
      { status: 403 },
    );
  }

  return null;
}

export async function readJsonObject(request: NextRequest) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return null;
  }

  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return null;
  }

  return body as Record<string, unknown>;
}

export function invalidRequest(message = "اطلاعات ارسالی معتبر نیست.") {
  return NextResponse.json(
    {
      error: {
        code: "invalid",
        message,
        details: null,
      },
    },
    { status: 400 },
  );
}

export function toErrorResponse(error: unknown) {
  if (error instanceof ApiError) {
    const response = NextResponse.json(
      {
        error: {
          code: error.code,
          message: error.message,
          details: error.details,
        },
      },
      { status: error.status || 502 },
    );

    if (error.retryAfter) {
      response.headers.set("Retry-After", error.retryAfter);
    }

    return response;
  }

  return NextResponse.json(
    {
      error: {
        code: "server_error",
        message: "خطایی در ارتباط با سرور رخ داد.",
        details: null,
      },
    },
    { status: 500 },
  );
}

