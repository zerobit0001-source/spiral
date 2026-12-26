import Image from "next/image";
import Link from "next/link";
import { landingContent as c } from "@/content/landing";
import { Container } from "@/components/shared/Container";

export function BrandStorySection() {
  const t = c.brandStory;
  return (
    <section aria-labelledby="story-title" className="bg-card py-16 md:py-24">
      <Container className=" grid items-center gap-10 px-5 md:px-8 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2
            id="story-title"
            className="text-2xl font-bold leading-snug md:text-3xl"
          >
            {t.heading}
          </h2>
          <p className="mt-5 max-w-lg text-base leading-8 text-muted-foreground">
            {t.description}
          </p>
          <Link
            href={t.cta.href}
            className="mt-6 inline-block text-sm font-medium underline underline-offset-8 hover:text-accent"
          >
            {t.cta.label}
          </Link>
        </div>
        <Image
          src={t.image.src}
          alt={t.imageAlt}
          width={t.image.width}
          height={t.image.height}
          loading="lazy"
          sizes="(min-width:1024px) 50vw, 100vw"
          className="aspect-[4/3] w-full rounded-xl object-cover"
        />
      </Container>
    </section>
  );
}
