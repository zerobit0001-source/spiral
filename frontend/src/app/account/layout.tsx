import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AccountLayout } from "@/components/account/AccountLayout";
import { accountContent } from "@/content/account";
export const metadata: Metadata = { title: { absolute: accountContent.metadata.title }, description: accountContent.metadata.description, robots: { index: false, follow: false } };
export default function Layout({ children }: { children: React.ReactNode }) { return <><Header /><AccountLayout>{children}</AccountLayout><Footer /></>; }
