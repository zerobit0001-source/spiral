import { NextRequest, NextResponse } from "next/server";

import {
  assertSameOrigin,
  invalidRequest,
  readJsonObject,
  toErrorResponse,
} from "@/lib/api/auth-route";
import { clearAuthCookies } from "@/lib/api/auth-cookies";
import { serverApi } from "@/lib/api/server-api";

interface PasswordResetResponse {
  detail: string;
}

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const csrfResponse = assertSameOrigin(request);
  if (csrfResponse) return csrfResponse;

  const body = await readJsonObject(request);
  if (
    typeof body?.phone_number !== "string" ||
    !body.phone_number.trim() ||
    typeof body.code !== "string" ||
    !body.code.trim() ||
    typeof body.new_password !== "string" ||
    !body.new_password
  ) {
    return invalidRequest();
  }

  try {
    const result = await serverApi<PasswordResetResponse>("auth/password/reset/", {
      method: "POST",
      body: JSON.stringify({
        phone_number: body.phone_number,
        code: body.code,
        new_password: body.new_password,
      }),
    });

    // The backend invalidates every refresh token after a successful reset.
    // Clear this browser's cookies as well; do not silently keep a stale session.
    await clearAuthCookies();

    return NextResponse.json(result);
  } catch (error) {
    return toErrorResponse(error);
  }
}
