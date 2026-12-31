"use client";

import Link from "next/link";
import Image from "next/image";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

import { landingContent as c } from "@/content/landing";
import { Container } from "@/components/shared/Container";

import { MobileNav } from "./MobileNav";
import { HeaderActions } from "./HeaderActions";

export function Header() {
  const { actions, navigation } = c.header;
  const { resolvedTheme } = useTheme();

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";

  const logoSrc = isDark
    ? "/images/landing/04 creamy-01.png"
    : "/images/landing/01 black-01.png";

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <Container className="flex items-center justify-between gap-4 px-5 md:grid md:grid-cols-[1fr_auto_1fr] md:px-8">
        <MobileNav />

        {/* Desktop Logo */}
        <Link
          href="/"
          aria-label="Spiral Coffee - Home"
          className="hidden md:block"
        >
          <Image src={logoSrc} width={80} height={80} alt="" priority />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label={c.a11y.mainNav} className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm font-medium">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="py-2 transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Logo & Header Actions */}
        <div className="flex items-center justify-self-end">
          <Link
            href="/"
            aria-label="Spiral Coffee - Home"
            className="block md:hidden"
          >
            <Image src={logoSrc} width={65} height={65} alt="" priority />
          </Link>

          <HeaderActions actions={actions} />
        </div>
      </Container>
    </header>
  );
}
