import { NextRequest, NextResponse } from "next/server";

import {
  assertSameOrigin,
  invalidRequest,
  readJsonObject,
  toErrorResponse,
} from "@/lib/api/auth-route";
import { serverApi } from "@/lib/api/server-api";
import type { OtpRequestResult } from "@/types";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const csrfResponse = assertSameOrigin(request);
  if (csrfResponse) return csrfResponse;

  const body = await readJsonObject(request);
  if (typeof body?.phone_number !== "string" || !body.phone_number.trim()) {
    return invalidRequest();
  }

  try {
    const result = await serverApi<OtpRequestResult>("auth/otp/request/", {
      method: "POST",
      body: JSON.stringify({ phone_number: body.phone_number }),
    });

    return NextResponse.json(result);
  } catch (error) {
    return toErrorResponse(error);
  }
}
