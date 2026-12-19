import { LocalizedText } from "@/components/shared/localized-text";
import { MediaFrame } from "@/components/shared/media-frame";
import { contactContent } from "@/content/contact";
import { AboutContainer } from "@/components/about/about-primitives";

const enter =
  "animate-in fade-in-0 slide-in-from-bottom-3 duration-700 fill-mode-backwards motion-reduce:animate-none";

export function ContactHero() {
  const { eyebrow, title, subtitle, image } = contactContent.hero;

  return (
    <section
      aria-labelledby="contact-hero-title"
      className="pt-14 pb-16 md:pt-24 md:pb-24"
    >
      <AboutContainer>
        <div
          className={`grid items-center gap-10 lg:grid-cols-12 lg:gap-16 ${enter}`}
        >
          <div className="flex flex-col gap-6 lg:col-span-6">
            <LocalizedText
              as="p"
              text={eyebrow}
              latinClassName="tracking-[0.18em]"
              className="text-sm font-semibold text-muted-foreground"
            />
            <LocalizedText
              as="h1"
              id="contact-hero-title"
              text={title}
              latinClassName="tracking-tight"
              className="text-4xl leading-[1.4] font-semibold text-balance sm:text-5xl"
            />
            <LocalizedText
              as="p"
              text={subtitle}
              className="max-w-md text-lg leading-8 text-muted-foreground"
            />
          </div>
          <div className="lg:col-span-6">
            <MediaFrame image={image} ratio="aspect-[4/3]" priority />
          </div>
        </div>
      </AboutContainer>
    </section>
  );
}
