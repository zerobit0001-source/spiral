"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Search, ShoppingBag, User } from "lucide-react";

import { landingContent as c } from "@/content/landing";
import { useGetMeQuery } from "@/api/account/account.api";
import { ThemeToggle } from "../common/theme-toggle";
import { buttonVariants } from "../ui/button";

type Props = {
  actions: typeof c.header.actions;
};

export function HeaderActions({ actions }: Props) {
  const pathname = usePathname();

  const { data: user, isLoading, isFetching, isError } = useGetMeQuery();

  const authenticated = Boolean(user) && !isError;

  return (
    <div className="items-center justify-self-end gap-1 hidden md:flex">
      {!isLoading && !isFetching && authenticated ? (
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
      ) : !isLoading && !isFetching && !authenticated ? (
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
