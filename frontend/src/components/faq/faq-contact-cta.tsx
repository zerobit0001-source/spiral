import Link from "next/link";
import { LocalizedText } from "@/components/shared/localized-text";
import { buttonVariants } from "@/components/ui/button";
import { faqContent } from "@/content/faq";
import { cn } from "@/lib/utils";
import { AboutContainer } from "@/components/about/about-primitives";

export function FaqContactCta() {
  const { title, subtitle, label, href } = faqContent.cta;

  return (
    <section aria-labelledby="faq-cta-title" className="pb-20 md:pb-28">
      <AboutContainer>
        <div className="flex flex-col gap-8 border-t pt-12 md:flex-row md:items-end md:justify-between md:pt-16">
          <div className="flex max-w-xl flex-col gap-3">
            <LocalizedText
              as="h2"
              id="faq-cta-title"
              text={title}
              className="text-3xl leading-[1.4] font-semibold text-balance md:text-4xl"
            />
            <LocalizedText
              as="p"
              text={subtitle}
              className="text-base leading-8 text-muted-foreground md:text-lg"
            />
          </div>
          <Link
            href={href}
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-12 w-full px-8 text-base sm:w-auto sm:self-start md:self-auto",
            )}
          >
            <LocalizedText as="span" text={label} className="font-medium" />
          </Link>
        </div>
      </AboutContainer>
    </section>
  );
}
