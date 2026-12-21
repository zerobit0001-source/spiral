import type { Metadata } from "next";
import { contactContent } from "@/content/contact";
import { ContactHero } from "@/components/contact/contact-hero";
import { ContactInfo } from "@/components/contact/contact-info";
import { ContactFormSection } from "@/components/contact/contact-form-section";
import { ContactSocial } from "@/components/contact/contact-social";
import { ContactMap } from "@/components/contact/contact-map";
import { ContactCta } from "@/components/contact/contact-cta";

export const metadata: Metadata = {
  title: contactContent.seo.title,
  description: contactContent.seo.description,
};

export default function ContactPage() {
  return (
    // The root layout sets lang="fa" but no dir, so the page declares RTL itself.
    <main dir="rtl" className="overflow-x-clip">
      <ContactHero />
      <ContactInfo />
      <ContactFormSection />
      <ContactSocial />
      <ContactMap />
      <ContactCta />
    </main>
  );
}
