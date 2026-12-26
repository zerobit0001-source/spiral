"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  ArrowRight,
  LayoutDashboard,
  UserRound,
  MapPin,
  Package,
  ShieldCheck,
  Menu,
  LogOut,
  Coffee,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { accountContent as c } from "@/content/account";
import { Container } from "@/components/shared/Container";

const icons = [LayoutDashboard, UserRound, MapPin, Package, ShieldCheck];
function Navigation({ onNavigate }: { onNavigate?: () => void }) {
  const path = usePathname();
  return (
    <nav className="space-y-1">
      {c.nav.map((item, i) => {
        const Icon = icons[i];
        const active =
          path === item.href ||
          (item.href !== "/account" && path.startsWith(item.href));
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={`flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm transition-colors ${active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
          >
            <Icon className="size-[18px]" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
export function AccountLayout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="border-b border-border bg-card/60">
        <Container className="flex items-center justify-between px-4 py-3 md:px-8">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
            >
              <ArrowRight className="size-4" /> بازگشت به فروشگاه
            </Link>
            <span className="hidden text-border sm:inline">/</span>
            <span className="hidden text-sm font-medium sm:inline">
              {c.common.account}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden text-xs text-muted-foreground sm:inline">
              حساب نمایشی
            </span>
            <div className="grid size-9 place-items-center rounded-full bg-secondary text-primary">
              <UserRound className="size-4" />
            </div>
          </div>
        </Container>
      </div>
      <Container className="grid gap-6 px-4 py-7 md:grid-cols-[240px_minmax(0,1fr)] md:gap-8 md:px-8 md:py-10">
        <aside className="hidden md:block">
          <div className="sticky top-24 rounded-2xl border border-border bg-card p-4">
            <div className="mb-5 flex items-center gap-3 border-b border-border pb-5">
              <div className="grid size-11 place-items-center rounded-full bg-secondary text-primary">
                <Coffee className="size-5" />
              </div>
              <div>
                <p className="text-sm font-semibold">امیررضا عبدالهی</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  ۰۹۱۲۱۲۳۴۵۶۷
                </p>
              </div>
            </div>
            <Navigation />
            <div className="mt-4 border-t border-border pt-3">
              <Link
                href="/"
                className="flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm text-muted-foreground hover:bg-muted"
              >
                <LogOut className="size-[18px]" />
                {c.common.logout}
              </Link>
            </div>
          </div>
        </aside>
        <main className="min-w-0">
          <div className="mb-5 flex items-center justify-between md:hidden">
            <div>
              <p className="text-xs text-muted-foreground">
                {c.common.account}
              </p>
              <p className="mt-1 font-semibold">امیررضا عبدالهی</p>
            </div>
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label="باز کردن منوی حساب"
                  />
                }
              >
                <Menu className="size-4" />
              </SheetTrigger>
              <SheetContent side="right" className="w-[290px] p-5">
                <SheetTitle className="mb-5">حساب کاربری</SheetTitle>
                <Navigation onNavigate={() => setOpen(false)} />
              </SheetContent>
            </Sheet>
          </div>
          {children}
        </main>
      </Container>
    </>
  );
}
