import { LocalizedText } from "@/components/shared/localized-text";
import { faqContent } from "@/content/faq";
import { ringPattern } from "@/lib/ring-pattern";
import { AboutContainer } from "@/components/about/about-primitives";

const fade = "radial-gradient(circle at 15% 0%, black 0%, transparent 60%)";

export function FaqHero() {
  const { title, subtitle } = faqContent.hero;

  return (
    <section
      aria-labelledby="faq-hero-title"
      className="relative overflow-hidden pt-14 pb-12 md:pt-24 md:pb-16"
    >
      {/* Quiet ring texture, same motif as the other pages. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: ringPattern("15% 0%", 32),
          maskImage: fade,
          WebkitMaskImage: fade,
        }}
      />
      <AboutContainer className="relative">
        <div className="flex max-w-2xl flex-col gap-5 animate-in fade-in-0 slide-in-from-bottom-3 duration-700 fill-mode-backwards motion-reduce:animate-none">
          <LocalizedText
            as="h1"
            id="faq-hero-title"
            text={title}
            className="text-4xl leading-[1.4] font-semibold text-balance sm:text-5xl"
          />
          <LocalizedText
            as="p"
            text={subtitle}
            className="text-lg leading-8 text-muted-foreground"
          />
        </div>
      </AboutContainer>
    </section>
  );
}
