import { LocalizedText } from "@/components/shared/localized-text";
import { MediaFrame } from "@/components/shared/media-frame";
import type { AboutSectionContent } from "@/content/about";
import { AboutSectionHeading } from "@/components/about/about-primitives";
import { Container } from "../shared/Container";

interface AboutSplitSectionProps {
  id: string;
  content: AboutSectionContent;
  ratio: string;
  /** Places the image on the reading-start side on desktop. */
  imageFirst?: boolean;
}

/** Editorial text + image split, used for "Our Story" and "Our Approach". */
export function AboutSplitSection({
  id,
  content,
  ratio,
  imageFirst = false,
}: AboutSplitSectionProps) {
  return (
    <section aria-labelledby={id} className="py-16 md:py-24">
      <Container>
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16 lg:gap-24">
          <div className="flex flex-col gap-8">
            <AboutSectionHeading
              id={id}
              title={content.title}
              subtitle={content.subtitle}
            />
            <LocalizedText
              as="p"
              text={content.body}
              className="max-w-prose text-lg leading-[2] text-foreground/85"
            />
          </div>
          <MediaFrame
            image={content.image}
            ratio={ratio}
            className={imageFirst ? "md:order-first" : undefined}
          />
        </div>
      </Container>
    </section>
  );
}
