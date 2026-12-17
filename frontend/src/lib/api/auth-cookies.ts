import "server-only";

import { cookies } from "next/headers";

const ACCESS_COOKIE = "spiral_access";
const REFRESH_COOKIE = "spiral_refresh";

const ACCESS_MAX_AGE = 30 * 60;
const REFRESH_MAX_AGE = 30 * 24 * 60 * 60;

const isProduction = process.env.NODE_ENV === "production";

const accessCookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: "lax" as const,
  path: "/api",
  maxAge: ACCESS_MAX_AGE,
};

const refreshCookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: "lax" as const,
  path: "/api/auth",
  maxAge: REFRESH_MAX_AGE,
};

export async function getAccessToken() {
  const cookieStore = await cookies();

  return cookieStore.get(ACCESS_COOKIE)?.value ?? null;
}

export async function getRefreshToken() {
  const cookieStore = await cookies();

  return cookieStore.get(REFRESH_COOKIE)?.value ?? null;
}

export async function setAuthCookies(tokens: {
  access: string;
  refresh: string;
}) {
  const cookieStore = await cookies();

  cookieStore.set(ACCESS_COOKIE, tokens.access, accessCookieOptions);

  cookieStore.set(REFRESH_COOKIE, tokens.refresh, refreshCookieOptions);
}

export async function clearAuthCookies() {
  const cookieStore = await cookies();

  cookieStore.set(ACCESS_COOKIE, "", {
    ...accessCookieOptions,
    maxAge: 0,
  });

  cookieStore.set(REFRESH_COOKIE, "", {
    ...refreshCookieOptions,
    maxAge: 0,
  });
}
