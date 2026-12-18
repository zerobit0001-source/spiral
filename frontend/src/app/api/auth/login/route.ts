import { NextRequest, NextResponse } from "next/server";

import {
  assertSameOrigin,
  invalidRequest,
  readJsonObject,
  toErrorResponse,
} from "@/lib/api/auth-route";
import { setAuthCookies } from "@/lib/api/auth-cookies";
import { serverApi } from "@/lib/api/server-api";
import type { User } from "@/types";

interface BackendLoginResponse {
  access: string;
  refresh: string;
  user: User;
}

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const csrfResponse = assertSameOrigin(request);
  if (csrfResponse) return csrfResponse;

  const body = await readJsonObject(request);
  if (
    typeof body?.phone_number !== "string" ||
    !body.phone_number.trim() ||
    typeof body.password !== "string" ||
    !body.password
  ) {
    return invalidRequest();
  }

  try {
    const result = await serverApi<BackendLoginResponse>("auth/login/", {
      method: "POST",
      body: JSON.stringify({
        phone_number: body.phone_number,
        password: body.password,
      }),
    });

    if (!result.access || !result.refresh || !result.user) {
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

    await setAuthCookies({ access: result.access, refresh: result.refresh });

    return NextResponse.json({ user: result.user });
  } catch (error) {
    return toErrorResponse(error);
  }
}
