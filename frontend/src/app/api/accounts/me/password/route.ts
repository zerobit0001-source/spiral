import { NextRequest } from "next/server";
import { proxyRoute } from "@/lib/api/proxy-route";
export const runtime = "nodejs";
export function POST(request: NextRequest) {
  return proxyRoute(request, {
    method: "POST",
    authenticated: true,
    body: true,
    backendPath: () => "accounts/me/password/",
  });
}
