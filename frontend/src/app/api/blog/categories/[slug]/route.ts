import { NextRequest } from "next/server";
import { proxyRoute } from "@/lib/api/proxy-route";

export const runtime = "nodejs";

type RouteContext = { params: Promise<{ slug: string }> };

export async function GET(request: NextRequest, context: RouteContext) {
  const { slug } = await context.params;
  return proxyRoute(request, {
    method: "GET",
    backendPath: (_req, params) => `blog/categories/${encodeURIComponent(params?.slug ?? "")}/`,
  }, { slug });
}
