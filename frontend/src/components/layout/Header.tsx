import Link from "next/link";
import { Search, ShoppingBag, User } from "lucide-react";
import { landingContent as c } from "@/content/landing";
import { MobileNav } from "./MobileNav";
import { ThemeToggle } from "../common/theme-toggle";
import { Button } from "../ui/button";
import { Container } from "@/components/shared/Container";
import { HeaderActions } from "./HeaderActions";

export function Header() {
  const { actions, navigation } = c.header;
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <Container className=" flex h-16 items-center justify-between gap-4 px-5 md:grid md:grid-cols-[1fr_auto_1fr] md:px-8">
        <MobileNav />

        <Link
          href="/"
          className="font-english text-lg font-semibold tracking-[0.18em] hidden md:block"
        >
          {c.brand.name}
        </Link>

        <nav aria-label={c.a11y.mainNav} className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm font-medium">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="py-2 transition-colors hover:text-accent"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center justify-self-end">
          <Link
            className="hidden md:block"
            href={actions.search.href}
            aria-label={c.a11y.search}
          >
            <Button variant={"secondary"}>
              <Search className="size-4" />
            </Button>
          </Link>
          <Link
            className="hidden md:block"
            href={actions.account.href}
            aria-label={c.a11y.account}
          >
            <Button variant={"secondary"}>
              <User className="size-4" />
            </Button>
          </Link>
          <Link
            className="hidden md:block"
            href={actions.cart.href}
            aria-label={c.a11y.cart}
          >
            <Button variant={"secondary"}>
              <ShoppingBag className="size-4" />
            </Button>
          </Link>
          {/* <ThemeToggle className="hidden md:block" /> */}
          <Link
            href="/"
            className="font-english text-lg font-semibold tracking-[0.18em] block md:hidden"
          >
            {c.brand.name}
          </Link>
          <HeaderActions actions={actions} />
        </div>
      </Container>
    </header>
  );
}


