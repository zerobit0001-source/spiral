import type { Metadata } from "next";

import { AuthFlow } from "@/components/auth/AuthFlow";

export const metadata: Metadata = {
  title: "ورود و ثبت‌نام | اسپیرال کافی",
  description: "ورود یا ساخت حساب کاربری در اسپیرال کافی",
  robots: { index: false, follow: false },
};

type LoginPageProps = {
  searchParams: Promise<{ redirect?: string }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { redirect } = await searchParams;
  const redirectTo =
    redirect?.startsWith("/") && !redirect.startsWith("//")
      ? redirect
      : "/";

  return <AuthFlow redirectTo={redirectTo} />;
}
