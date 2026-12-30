import { NextRequest } from "next/server";
import { proxyRoute } from "@/lib/api/proxy-route";
export const runtime = "nodejs";
export function GET(request: NextRequest) {
  return proxyRoute(request, {
    method: "GET",
    authenticated: true,
    backendPath: (req) => `orders/${req.nextUrl.search}`,
  });
}
