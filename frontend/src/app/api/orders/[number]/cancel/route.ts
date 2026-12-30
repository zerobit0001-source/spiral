import { NextRequest } from "next/server";
import { proxyRoute } from "@/lib/api/proxy-route";
type Context = { params: Promise<{ number: string }> };
export const runtime = "nodejs";
export async function POST(request: NextRequest, context: Context) {
  const { number } = await context.params;
  return proxyRoute(request, {
    method: "POST",
    authenticated: true,
    backendPath: () => `orders/${encodeURIComponent(number)}/cancel/`,
  });
}
