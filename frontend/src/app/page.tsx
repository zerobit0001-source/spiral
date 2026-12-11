import type { Metadata } from "next";
import { landingContent as c } from "@/content/landing";
import { SITE_URL } from "@/lib/config";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { CategoriesSection } from "@/components/home/CategoriesSection";
import { FeaturedProductsSection } from "@/components/home/FeaturedProductsSection";
import { BrandStorySection } from "@/components/home/BrandStorySection";
import { CoffeeExperienceSection } from "@/components/home/CoffeeExperienceSection";
import { FinalCTASection } from "@/components/home/FinalCTASection";
import { LatestBlogSection } from "@/components/home/LatestBlogSection";

const m = c.metadata;

export const metadata: Metadata = {
  title: { absolute: m.title },
  description: m.description,
  keywords: [...m.keywords],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: "/",
    siteName: m.siteName,
    title: m.ogTitle,
    description: m.ogDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: m.ogTitle,
    description: m.ogDescription,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#org`,
      name: m.siteName,
      url: SITE_URL,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: m.siteName,
      inLanguage: "fa-IR",
      publisher: { "@id": `${SITE_URL}/#org` },
    },
  ],
};

export default function Home() {
  return (
    <div className="">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-background focus:p-3"
      >
        {c.a11y.skipToContent}
      </a>
      <Header />
      <main id="main">
        <HeroSection />
        <CategoriesSection />
        <FeaturedProductsSection />
        <BrandStorySection />
        <CoffeeExperienceSection />
        <FinalCTASection />
        <LatestBlogSection />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
