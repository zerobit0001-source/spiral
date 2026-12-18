import { NextRequest, NextResponse } from "next/server";

import {
  assertSameOrigin,
  toErrorResponse,
} from "@/lib/api/auth-route";
import {
  clearAuthCookies,
  getRefreshToken,
  setAuthCookies,
} from "@/lib/api/auth-cookies";
import { ApiError } from "@/lib/api/api-error";
import { serverApi } from "@/lib/api/server-api";

interface BackendTokenPair {
  access: string;
  refresh: string;
}

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const csrfResponse = assertSameOrigin(request);
  if (csrfResponse) return csrfResponse;

  const refresh = await getRefreshToken();
  if (!refresh) {
    await clearAuthCookies();
    return NextResponse.json(
      {
        error: {
          code: "not_authenticated",
          message: "نشست شما منقضی شده است. دوباره وارد شوید.",
          details: null,
        },
      },
      { status: 401 },
    );
  }

  try {
    const tokens = await serverApi<BackendTokenPair>("auth/token/refresh/", {
      method: "POST",
      body: JSON.stringify({ refresh }),
    });

    if (!tokens.access || !tokens.refresh) {
      await clearAuthCookies();
      return NextResponse.json(
        {
          error: {
            code: "invalid_backend_response",
            message: "پاسخ سرور معتبر نیست.",
            details: null,
          },
        },
        { status: 502 },
      );
    }

    await setAuthCookies(tokens);
    return NextResponse.json({ detail: "Session refreshed." });
  } catch (error) {
    if (error instanceof ApiError && error.code === "token_not_valid") {
      await clearAuthCookies();
    }

    return toErrorResponse(error);
  }
}
