import Link from "next/link";
import { landingContent as c } from "@/content/landing";
import { buttonVariants } from "@/components/ui/button";
import { SectionHeading } from "./SectionHeading";
import { Container } from "@/components/shared/Container";


const nf = new Intl.NumberFormat("fa-IR");

export function CoffeeExperienceSection() {
  const t = c.coffeeExperience;
  return (
    <section aria-labelledby="experience-title" className="py-16 md:py-24">
      <Container className=" px-5 md:px-8">
        <SectionHeading
          id="experience-title"
          title={t.heading}
          description={t.description}
        />
        <ol className="grid gap-px overflow-hidden rounded-xl bg-border md:grid-cols-3">
          {t.steps.map((s, i) => (
            <li key={s.title} className="bg-card p-6 md:p-8">
              <span
                className="text-3xl font-bold text-accent"
                aria-hidden="true"
              >
                {nf.format(i + 1)}
              </span>
              <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 leading-7 text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
        <Link
          href={t.cta.href}
          className={
            buttonVariants({ variant: "outline", size: "lg" }) +
            " mt-8 h-12 px-6"
          }
        >
          {t.cta.label}
        </Link>
      </Container>
    </section>
  );
}
