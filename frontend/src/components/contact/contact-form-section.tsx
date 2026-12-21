import { contactContent } from "@/content/contact";
import {
  AboutContainer,
  AboutSectionHeading,
} from "@/components/about/about-primitives";
import { ContactForm } from "@/components/contact/contact-form";

export function ContactFormSection() {
  const { title, subtitle } = contactContent.form;

  return (
    <section
      aria-labelledby="contact-form-title"
      className="border-y bg-secondary/40 py-16 md:py-24"
    >
      <AboutContainer>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <AboutSectionHeading
              id="contact-form-title"
              title={title}
              subtitle={subtitle}
            />
          </div>
          <div className="rounded-xl bg-card p-5 ring-1 ring-foreground/10 sm:p-6 md:p-8 lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </AboutContainer>
    </section>
  );
}
