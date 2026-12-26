import type { Metadata } from "next";
import Link from "next/link";
import { LocalizedText } from "@/components/shared/localized-text";
import { buttonVariants } from "@/components/ui/button";
import { notFoundContent as c } from "@/content/not-found";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: c.seo.title,
  robots: { index: false, follow: true },
};

/** A coffee bean standing in for the "0". Sized in em so it scales with the digits. */
function BeanZero() {
  return (
    <svg
      viewBox="0 0 56 80"
      aria-hidden="true"
      className="h-[0.74em] w-[0.52em] shrink-0 rotate-[18deg] fill-accent stroke-background"
    >
      <ellipse cx="28" cy="40" rx="26" ry="38" stroke="none" />
      <path
        d="M29 5 C 13 25, 43 41, 27 75"
        fill="none"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function NotFound() {
  return (
    // Rendered inside the root layout, so the existing Header and Footer stay.
    <main
      dir="rtl"
      className="flex min-h-[60svh] items-center justify-center px-5 py-16 md:py-24"
    >
      <div className="flex w-full max-w-xl flex-col items-center gap-8 text-center animate-in fade-in-0 slide-in-from-bottom-3 duration-700 fill-mode-backwards motion-reduce:animate-none">
        {/* Visual focal point: 4 · bean · 4 */}
        <div
          dir="ltr"
          aria-hidden="true"
          className="font-english flex select-none items-center justify-center gap-[0.04em] text-[clamp(6.5rem,32vw,13rem)] leading-none font-extrabold tracking-tight text-foreground"
        >
          <span>4</span>
          <BeanZero />
          <span>4</span>
        </div>

        <div className="flex flex-col gap-4">
          <h1 className="font-persian text-2xl leading-[1.5] font-semibold text-balance md:text-4xl">
            <span className="sr-only">{c.srStatus}</span>
            {c.heading}
          </h1>
          <LocalizedText
            as="p"
            align="center"
            text={c.description}
            className="mx-auto max-w-md text-base leading-8 text-muted-foreground md:text-lg"
          />
        </div>

        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link
            href={c.primary.href}
            className={cn(buttonVariants({ size: "lg" }), "h-12 px-8 text-base")}
          >
            <LocalizedText as="span" text={c.primary.label} className="font-medium" />
          </Link>
          <Link
            href={c.secondary.href}
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-12 px-8 text-base"
            )}
          >
            <LocalizedText as="span" text={c.secondary.label} className="font-medium" />
          </Link>
        </div>
      </div>
    </main>
  );
}
