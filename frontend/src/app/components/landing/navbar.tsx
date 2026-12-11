"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { navLinks, requestHref, siteConfig } from "@/config/landing";
import { Container, LinkButton, focusRing } from "./ui";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Border once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav item whose section is in the middle of the viewport.
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveHref(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Escape closes the mobile menu and returns focus to the toggle.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Close the mobile menu when the viewport grows to desktop size.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (mq.matches) setOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const close = () => setOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-cream/90 backdrop-blur transition-colors motion-reduce:transition-none ${
        scrolled || open ? "border-b border-ink/10" : "border-b border-transparent"
      }`}
    >
      <Container className="flex h-16 items-center justify-between gap-4">
        {/* Logo: original black mark on the light background. */}
        <a
          href="#home"
          className={`flex items-center gap-2 rounded-lg ${focusRing}`}
          onClick={close}
        >
          <Image
            src="/logos/png/black/ml-black-256.png"
            alt=""
            width={40}
            height={40}
            priority
            className="h-10 w-10"
          />
          <span className="text-lg font-bold text-ink">{siteConfig.name}</span>
        </a>

        {/* Desktop nav */}
        <nav aria-label="ناوبری اصلی" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors motion-reduce:transition-none ${focusRing} ${
                      isActive
                        ? "text-brand after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:rounded-full after:bg-caramel"
                        : "text-ink/75 hover:text-ink"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {siteConfig.loginUrl ? (
            <Link
              href={siteConfig.loginUrl}
              className={`hidden rounded-lg px-3 py-2 text-sm font-medium text-ink/80 hover:text-ink lg:inline-block ${focusRing}`}
            >
              ورود به پنل
            </Link>
          ) : null}

          <LinkButton
            href={requestHref}
            className="hidden !py-2 text-sm sm:inline-flex"
          >
            درخواست راه‌اندازی
          </LinkButton>

          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "بستن منو" : "باز کردن منو"}
            onClick={() => setOpen((value) => !value)}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border border-ink/15 text-ink hover:bg-sage lg:hidden ${focusRing}`}
          >
            {open ? (
              <X aria-hidden="true" className="h-5 w-5" />
            ) : (
              <Menu aria-hidden="true" className="h-5 w-5" />
            )}
          </button>
        </div>
      </Container>

      {/* Mobile nav */}
      {open ? (
        <div id="mobile-nav" className="border-t border-ink/10 bg-cream lg:hidden">
          <Container className="py-4">
            <nav aria-label="ناوبری موبایل">
              <ul className="flex flex-col">
                {navLinks.map((link) => {
                  const isActive = activeHref === link.href;
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={close}
                        aria-current={isActive ? "location" : undefined}
                        className={`block rounded-lg px-3 py-3 text-base font-medium ${focusRing} ${
                          isActive
                            ? "bg-sage text-brand"
                            : "text-ink hover:bg-sage"
                        }`}
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
                {siteConfig.loginUrl ? (
                  <li>
                    <Link
                      href={siteConfig.loginUrl}
                      onClick={close}
                      className={`block rounded-lg px-3 py-3 text-base font-medium text-ink hover:bg-sage ${focusRing}`}
                    >
                      ورود به پنل
                    </Link>
                  </li>
                ) : null}
              </ul>
            </nav>
            <LinkButton
              href={requestHref}
              onClick={close}
              className="mt-4 w-full"
            >
              درخواست راه‌اندازی
            </LinkButton>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
