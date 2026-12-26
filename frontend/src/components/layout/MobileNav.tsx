"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Coffee,
  Home,
  Info,
  Menu,
  Phone,
  Search,
  ShoppingBag,
  User,
  X,
  type LucideIcon,
} from "lucide-react";

import { landingContent as c } from "@/content/landing";
import { ThemeToggle } from "../common/theme-toggle";
import { Button } from "../ui/button";

const navIcons: Record<string, LucideIcon> = {
  "/": Home,
  "/shop": Coffee,
  "/about": Info,
  "/contact": Phone,
};

const accountIcons: Record<string, LucideIcon> = {
  "/shop": Search,
  "/account": User,
  "/cart": ShoppingBag,
};

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const pathname = usePathname();

  const openBtn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  const m = c.mobileMenu;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    closeBtn.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      openBtn.current?.focus();
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const itemBase =
    "flex min-h-12 items-center gap-3 rounded-xl px-4 text-[15px] transition-colors";

  const drawer = (
    <>
      {/* Overlay */}
      <button
        type="button"
        aria-label={c.a11y.closeMenu}
        tabIndex={open ? 0 : -1}
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-[100] bg-black/40 backdrop-blur-[2px] transition-opacity duration-300 motion-reduce:transition-none ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      {/* Navigation Drawer */}
      <nav
        id="mobile-nav"
        aria-label={c.a11y.mobileNav}
        aria-hidden={!open}
        inert={!open}
        className={`fixed inset-y-0 right-0 z-[101] flex h-dvh w-[86%] max-w-sm flex-col overflow-y-auto border-l border-border bg-background shadow-xl transition-transform duration-300 ease-out motion-reduce:transition-none ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex min-h-16 items-center justify-between border-b border-border px-5">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="flex flex-col"
          >
            <span className="font-english text-lg font-semibold tracking-wider">
              {c.brand.name}
            </span>

            <span className="text-xs text-muted-foreground">{m.tagline}</span>
          </Link>
          <span className="flex items-center">
            <ThemeToggle />
            <Button
              ref={closeBtn}
              onClick={() => setOpen(false)}
              aria-label={c.a11y.closeMenu}
              variant="destructive"
              className=""
            >
              <X className="size-5" />
            </Button>
          </span>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 space-y-2 p-5">
          <p className="mb-4 px-4 text-xs font-medium text-muted-foreground">
            {m.navTitle}
          </p>

          {c.header.navigation.map((item) => {
            const Icon = navIcons[item.href] ?? Coffee;
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`${itemBase} ${
                  active
                    ? "bg-primary text-primary-foreground text-sm"
                    : "text-foreground hover:bg-muted"
                }`}
              >
                <Icon className="size-4 shrink-0" />
                <span className="text-sm">{item.label}</span>
              </Link>
            );
          })}

          <div className="my-6 border-t border-border" />

          <p className="mb-4 px-4 text-xs font-medium text-muted-foreground">
            {m.accountTitle}
          </p>

          {m.accountLinks.map((item) => {
            const Icon = accountIcons[item.href] ?? Coffee;
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`${itemBase} ${
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground hover:bg-muted"
                }`}
              >
                <Icon className="size-4 shrink-0" />
                <span className="text-sm">{item.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Footer CTA */}
        <div className="border-t border-border p-5">
          <Link
            href={m.cta.href}
            onClick={() => setOpen(false)}
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Coffee className="size-4" />
            {m.cta.label}
          </Link>
        </div>
      </nav>
    </>
  );

  return (
    <div className="md:hidden">
      {/* Open Button */}
      <button
        ref={openBtn}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={c.a11y.openMenu}
        onClick={() => setOpen(true)}
        className="inline-flex size-11 items-center justify-center rounded-md transition-colors hover:bg-muted"
      >
        <Menu className="size-5" />
      </button>

      {/* Portal */}
      {mounted && createPortal(drawer, document.body)}
    </div>
  );
}
