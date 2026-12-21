import type { Metadata } from "next";
import { aboutContent } from "@/content/about";
import { AboutHero } from "@/components/about/about-hero";
import { AboutSplitSection } from "@/components/about/about-split-section";
import { AboutPhilosophy } from "@/components/about/about-philosophy";
import { AboutValues } from "@/components/about/about-values";
import { AboutCta } from "@/components/about/about-cta";

export const metadata: Metadata = {
  title: aboutContent.seo.title,
  description: aboutContent.seo.description,
};

export default function AboutPage() {
  const { story, approach } = aboutContent;

  return (
    // The root layout sets lang="fa" but no dir, so the page declares RTL itself.
    <main dir="rtl" className="overflow-x-clip">
      <AboutHero />
      <AboutSplitSection
        id="about-story-title"
        content={story}
        ratio="aspect-[4/3] md:aspect-[4/5]"
      />
      <AboutPhilosophy />
      <AboutSplitSection
        id="about-approach-title"
        content={approach}
        ratio="aspect-[4/3]"
        imageFirst
      />
      <AboutValues />
      <AboutCta />
    </main>
  );
}
