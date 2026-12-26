"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Search, ShoppingBag, User } from "lucide-react";

import { landingContent as c } from "@/content/landing";
import { ThemeToggle } from "../common/theme-toggle";
import { buttonVariants } from "../ui/button";

type Props = {
  actions: typeof c.header.actions;
};

export function HeaderActions({ actions }: Props) {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const controller = new AbortController();

    async function checkSession() {
      try {
        const response = await fetch("/api/auth/session", {
          cache: "no-store",
          signal: controller.signal,
        });

        if (!response.ok) throw new Error("Session check failed");

        const data: { authenticated: boolean } = await response.json();
        setAuthenticated(data.authenticated);
      } catch {
        if (!controller.signal.aborted) {
          setAuthenticated(false);
        }
      }
    }

    checkSession();

    return () => controller.abort();
  }, [pathname]);

  return (
    <div className="flex items-center justify-self-end gap-1">
      {authenticated === true ? (
        <>
          <Link
            href={actions.search.href}
            aria-label={c.a11y.search}
            className={buttonVariants({
              variant: "secondary",
              size: "icon",
              className: "hidden md:inline-flex",
            })}
          >
            <Search className="size-4" />
          </Link>

          <Link
            href={actions.account.href}
            aria-label={c.a11y.account}
            className={buttonVariants({
              variant: "secondary",
              size: "icon",
              className: "hidden md:inline-flex",
            })}
          >
            <User className="size-4" />
          </Link>

          <Link
            href={actions.cart.href}
            aria-label={c.a11y.cart}
            className={buttonVariants({
              variant: "secondary",
              size: "icon",
              className: "hidden md:inline-flex",
            })}
          >
            <ShoppingBag className="size-4" />
          </Link>
        </>
      ) : authenticated === false ? (
        <Link
          href="/login"
          className={buttonVariants({
            variant: "default",
            className: "hidden md:inline-flex",
          })}
        >
          ورود / ثبت‌نام
        </Link>
      ) : null}

      <ThemeToggle className="hidden md:block" />
    </div>
  );
}
