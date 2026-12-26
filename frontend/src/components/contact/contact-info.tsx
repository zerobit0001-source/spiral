import { Clock, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import { LocalizedText } from "@/components/shared/localized-text";
import { contactContent, type ContactInfoIcon } from "@/content/contact";
import {
  AboutSectionHeading,
} from "@/components/about/about-primitives";
import { ContactValue } from "@/components/contact/contact-value";
import { Container } from "../shared/Container";

const ICONS: Record<ContactInfoIcon, LucideIcon> = {
  phone: Phone,
  mail: Mail,
  "map-pin": MapPin,
  clock: Clock,
};

export function ContactInfo() {
  const { title, subtitle, items } = contactContent.info;

  return (
    <section aria-labelledby="contact-info-title" className="py-16 md:py-24">
      <Container>
        <AboutSectionHeading
          id="contact-info-title"
          title={title}
          subtitle={subtitle}
        />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-xl bg-border ring-1 ring-border sm:grid-cols-2">
          {items.map((item) => {
            const Icon = ICONS[item.icon];
            return (
              <li key={item.title} className="flex gap-5 bg-card p-6 md:p-8">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-secondary">
                  <Icon
                    aria-hidden="true"
                    className="size-5 text-foreground"
                    strokeWidth={1.5}
                  />
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-3">
                  <LocalizedText
                    as="h3"
                    text={item.title}
                    className="text-lg font-semibold"
                  />
                  <ContactValue
                    value={item.value}
                    isPlaceholder={item.isPlaceholder}
                    href={item.href}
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
