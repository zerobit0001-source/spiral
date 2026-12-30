import { NextRequest } from "next/server";
import { proxyRoute } from "@/lib/api/proxy-route";
type Context = { params: Promise<{ id: string }> };
export const runtime = "nodejs";
async function run(
  request: NextRequest,
  context: Context,
  method: "GET" | "PUT" | "PATCH" | "DELETE",
) {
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
    method,
    authenticated: true,
    body: method === "PUT" || method === "PATCH",
    backendPath: () => `addresses/${id}/`,
  });
}
export function GET(r: NextRequest, c: Context) {
  return run(r, c, "GET");
}
export function PUT(r: NextRequest, c: Context) {
  return run(r, c, "PUT");
}
export function PATCH(r: NextRequest, c: Context) {
  return run(r, c, "PATCH");
}
export function DELETE(r: NextRequest, c: Context) {
  return run(r, c, "DELETE");
}
