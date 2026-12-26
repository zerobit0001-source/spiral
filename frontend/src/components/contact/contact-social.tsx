import { Camera, MessageCircle, Send, type LucideIcon } from "lucide-react";
import { LocalizedText } from "@/components/shared/localized-text";
import { contactContent, type ContactSocialIcon } from "@/content/contact";
import {
  AboutSectionHeading,
} from "@/components/about/about-primitives";
import { ContactValue } from "@/components/contact/contact-value";
import { Container } from "../shared/Container";

// lucide-react 1.x has no brand icons, so these are close stand-ins.
const ICONS: Record<ContactSocialIcon, LucideIcon> = {
  instagram: Camera,
  telegram: Send,
  whatsapp: MessageCircle,
};

export function ContactSocial() {
  const { title, subtitle, items } = contactContent.social;

  return (
    <section aria-labelledby="contact-social-title" className="py-16 md:py-24">
      <Container>
        <AboutSectionHeading
          id="contact-social-title"
          title={title}
          subtitle={subtitle}
        />
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {items.map((item) => {
            const Icon = ICONS[item.icon];
            return (
              <li
                key={item.label}
                className="flex flex-col gap-5 rounded-xl bg-card p-6 ring-1 ring-foreground/10"
              >
                <div className="flex items-center gap-3">
                  <Icon
                    aria-hidden="true"
                    className="size-6 text-foreground"
                    strokeWidth={1.5}
                  />
                  <LocalizedText
                    as="h3"
                    text={item.label}
                    className="text-lg font-semibold"
                  />
                </div>
                <ContactValue
                  value={item.value}
                  isPlaceholder={item.isPlaceholder}
                  href={item.href}
                />
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
