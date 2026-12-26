import { Compass, Eye, Gem, Heart, type LucideIcon } from "lucide-react";
import { LocalizedText } from "@/components/shared/localized-text";
import { aboutContent, type AboutIconName } from "@/content/about";
import {
  AboutSectionHeading,
} from "@/components/about/about-primitives";
import { Container } from "../shared/Container";

const ICONS: Record<AboutIconName, LucideIcon> = {
  gem: Gem,
  compass: Compass,
  eye: Eye,
  heart: Heart,
};

export function AboutValues() {
  const { title, subtitle, items } = aboutContent.values;

  return (
    <section aria-labelledby="about-values-title" className="py-16 md:py-24">
      <Container>
        <AboutSectionHeading
          id="about-values-title"
          title={title}
          subtitle={subtitle}
        />

        {/* One ruled surface; 1px gaps over bg-border form the dividers. */}
        <ul className="mt-12 grid gap-px overflow-hidden rounded-xl bg-border ring-1 ring-border sm:grid-cols-2 lg:grid-cols-4">
          {items.map((value) => {
            const Icon = ICONS[value.icon];
            return (
              <li
                key={value.title}
                className="flex flex-col gap-8 bg-card p-6 md:p-8"
              >
                <Icon
                  aria-hidden="true"
                  className="size-6 text-foreground"
                  strokeWidth={1.5}
                />
                <div className="flex flex-col gap-2">
                  <LocalizedText
                    as="h3"
                    text={value.title}
                    latinClassName="tracking-tight"
                    className="text-lg font-semibold"
                  />
                  <LocalizedText
                    as="p"
                    text={value.description}
                    className="text-sm leading-7 text-muted-foreground"
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
