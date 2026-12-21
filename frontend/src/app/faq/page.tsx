import type { Metadata } from "next";
import { faqContent } from "@/content/faq";
import { FaqHero } from "@/components/faq/faq-hero";
import { FaqExplorer } from "@/components/faq/faq-explorer";
import { FaqContactCta } from "@/components/faq/faq-contact-cta";
import { AboutContainer } from "@/components/about/about-primitives";

export const metadata: Metadata = {
  title: faqContent.seo.title,
  description: faqContent.seo.description,
};

export default function FaqPage() {
  return (
    // The root layout sets lang="fa" but no dir, so the page declares RTL itself.
    <main dir="rtl" className="overflow-x-clip">
      <FaqHero />
      <div className="pb-16 md:pb-24">
        <AboutContainer>
          <FaqExplorer
            categories={faqContent.categories}
            items={faqContent.items}
            navLabel={faqContent.navLabel}
            placeholderBadge={faqContent.placeholderBadge}
          />
        </AboutContainer>
      </div>
      <FaqContactCta />
    </main>
  );
}
