import { NextRequest } from "next/server";
import { proxyRoute } from "@/lib/api/proxy-route";
type Context = { params: Promise<{ id: string }> };
export const runtime = "nodejs";
export async function POST(request: NextRequest, context: Context) {
  const { id } = await context.params;
  if (!/^\d+$/.test(id))
    return Response.json(
      {
        error: {
          code: "invalid",
          message: "شناسه آدرس معتبر نیست.",
          details: null,
        },
      },
      { status: 400 },
    );
  return proxyRoute(request, {
    method: "POST",
    authenticated: true,
    backendPath: () => `addresses/${id}/set-default/`,
  });
}
