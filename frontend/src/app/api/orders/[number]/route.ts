import { NextRequest } from "next/server";
import { proxyRoute } from "@/lib/api/proxy-route";
type Context = { params: Promise<{ number: string }> };
export const runtime = "nodejs";
export async function GET(request: NextRequest, context: Context) {
  const { number } = await context.params;
  return proxyRoute(request, {
    method: "GET",
    authenticated: true,
    backendPath: () => `orders/${encodeURIComponent(number)}/`,
  });
}
