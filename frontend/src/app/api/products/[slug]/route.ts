import { NextRequest } from "next/server";
import { proxyRoute } from "@/lib/api/proxy-route";
type Context = { params: Promise<{ slug: string }> };
export const runtime = "nodejs";
export async function GET(request: NextRequest, context: Context) {
  const { slug } = await context.params;
  return proxyRoute(request, {
    method: "GET",
    backendPath: () => `products/${encodeURIComponent(slug)}/`,
  });
}
