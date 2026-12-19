import { LocalizedText } from "@/components/shared/localized-text";
import { MediaFrame } from "@/components/shared/media-frame";
import { aboutContent } from "@/content/about";
import { AboutContainer } from "@/components/about/about-primitives";

// One quiet load-in (CSS only, no client JS). Disabled for reduced motion.
const enter =
  "animate-in fade-in-0 slide-in-from-bottom-3 duration-700 fill-mode-backwards motion-reduce:animate-none";

export function AboutHero() {
  const { eyebrow, title, subtitle, image } = aboutContent.hero;

  return (
    <section
      aria-labelledby="about-hero-title"
      className="pt-14 pb-16 md:pt-24 md:pb-24"
    >
      <AboutContainer>
        <div
          className={`grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-x-10 ${enter}`}
        >
          <div className="flex flex-col gap-6 lg:col-span-8">
            <LocalizedText
              as="p"
              text={eyebrow}
              latinClassName="tracking-[0.18em]"
              className="text-sm font-semibold text-muted-foreground"
            />
            <LocalizedText
              as="h1"
              id="about-hero-title"
              text={title}
              latinClassName="tracking-tight"
              className="text-4xl leading-[1.4] font-semibold text-balance sm:text-5xl lg:text-6xl"
            />
          </div>
          <LocalizedText
            as="p"
            text={subtitle}
            className="max-w-sm text-lg leading-8 text-muted-foreground lg:col-span-4"
          />
        </div>

        <div
          className={`mt-12 md:mt-16 ${enter}`}
          style={{ animationDelay: "150ms" }}
        >
          <MediaFrame
            image={image}
            ratio="aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]"
            sizes="(min-width: 1280px) 1152px, 100vw"
            priority
          />
        </div>
      </AboutContainer>
    </section>
  );
}
