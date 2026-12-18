import { NextRequest, NextResponse } from "next/server";

import { assertSameOrigin } from "@/lib/api/auth-route";
import { clearAuthCookies, getRefreshToken } from "@/lib/api/auth-cookies";
import { serverApi } from "@/lib/api/server-api";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const csrfResponse = assertSameOrigin(request);
  if (csrfResponse) return csrfResponse;

  const refresh = await getRefreshToken();

  try {
    if (refresh) {
      await serverApi<void>("auth/logout/", {
        method: "POST",
        body: JSON.stringify({ refresh }),
      });
    }
  } catch {
    // Local logout must succeed even if the backend rejects an expired token.
  } finally {
    await clearAuthCookies();
  }

  return NextResponse.json({ detail: "Logged out." });
}
