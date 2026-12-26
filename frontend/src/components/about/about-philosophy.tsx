import { LocalizedText } from "@/components/shared/localized-text";
import { aboutContent } from "@/content/about";
import { ringPattern } from "@/lib/ring-pattern";
import {
  AboutSectionHeading,
} from "@/components/about/about-primitives";
import { Container } from "../shared/Container";

const fade = "radial-gradient(circle at 50% 50%, black 0%, transparent 65%)";

export function AboutPhilosophy() {
  const { title, subtitle, body } = aboutContent.philosophy;

  return (
    <section
      aria-labelledby="about-philosophy-title"
      className="relative overflow-hidden border-y bg-secondary/40 py-20 md:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: ringPattern("50% 50%", 36),
          maskImage: fade,
          WebkitMaskImage: fade,
        }}
      />
      <Container className="relative">
        <div className="mx-auto flex max-w-3xl flex-col gap-10">
          <AboutSectionHeading
            id="about-philosophy-title"
            title={title}
            subtitle={subtitle}
            align="center"
          />
          <LocalizedText
            as="p"
            align="center"
            text={body}
            className="text-xl leading-[2] text-foreground/85 md:text-2xl"
          />
        </div>
      </Container>
    </section>
  );
}
