import { contactContent } from "@/content/contact";
import { MapFrame } from "@/components/shared/map-frame";
import {
  AboutContainer,
  AboutSectionHeading,
} from "@/components/about/about-primitives";

export function ContactMap() {
  const { title, subtitle, placeholderLabel } = contactContent.map;

  return (
    <section aria-labelledby="contact-map-title" className="pb-16 md:pb-24">
      <AboutContainer>
        <AboutSectionHeading id="contact-map-title" title={title} subtitle={subtitle} />
        <div className="mt-12">
          {/* To use a real map later, pass it as children: <MapFrame ...>{map}</MapFrame> */}
          <MapFrame label={placeholderLabel} />
        </div>
      </AboutContainer>
    </section>
  );
}
