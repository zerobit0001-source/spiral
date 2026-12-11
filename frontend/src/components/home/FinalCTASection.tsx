import Link from "next/link";
import { landingContent as c } from "@/content/landing";

export function FinalCTASection() {
  const t = c.finalCta;
  return (
    <section aria-labelledby="cta-title" className="bg-[var(--brand-espresso)] py-20 text-[var(--brand-cream)] md:py-28">
      <div className="mx-auto max-w-3xl px-5 text-center">
        <h2 id="cta-title" className="text-3xl font-bold leading-snug md:text-5xl md:leading-snug">{t.heading}</h2>
        <p className="mt-4 text-[var(--brand-sand)]">{t.description}</p>
        <Link href={t.href}
          className="mt-8 inline-flex h-12 items-center rounded-md bg-[var(--brand-caramel)] px-8 font-medium text-[var(--brand-espresso)] transition-colors hover:bg-[#d5a16b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-cream)]">
          {t.buttonLabel}
        </Link>
      </div>
    </section>
  );
}
