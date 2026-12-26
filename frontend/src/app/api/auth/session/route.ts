import { NextResponse } from "next/server";
import { getAccessToken, getRefreshToken } from "@/lib/api/auth-cookies";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const [access, refresh] = await Promise.all([
    getAccessToken(),
    getRefreshToken(),
  ]);

  return NextResponse.json(
    { authenticated: Boolean(access || refresh) },
    { headers: { "Cache-Control": "no-store" } },
  );
}
