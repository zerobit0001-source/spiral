import { NextRequest } from "next/server";
import { proxyRoute } from "@/lib/api/proxy-route";
export const runtime = "nodejs";
export function GET(request: NextRequest) {
  return proxyRoute(request, {
    method: "GET",
    authenticated: true,
    backendPath: () => "cart/",
  });
}
export function DELETE(request: NextRequest) {
  return proxyRoute(request, {
    method: "DELETE",
    authenticated: true,
    backendPath: () => "cart/",
  });
}
