import Image from "next/image";
import Link from "next/link";
import { landingContent as c } from "@/content/landing";
import { buttonVariants } from "@/components/ui/button";

export function HeroSection() {
  const h = c.hero;
  return (
    <section className="mx-auto max-w-7xl overflow-x-clip px-5 pb-16 pt-8 md:px-8 md:pb-24 md:pt-12">
      {/* عنوان برند: تزئینی و در لایه‌ی پشتی. H1 عنوان فارسی است */}
      <p
        dir="ltr"
        aria-hidden="true"
        className="relative z-0 w-full select-none whitespace-nowrap text-center font-english text-[clamp(1rem,10vw,9rem)] font-semibold leading-[0.9] tracking-[0.04em] text-foreground"
      >
        {h.brandTitle}
      </p>

      <div className="relative z-10 grid  lg:grid-cols-11 lg:items-center lg:gap-12">
        {/* تصویر: نیمی از آن روی عنوان می‌افتد */}
        <div className="order-1 lg:order-2 col-span-full lg:col-span-6 ">
          <Image
            src={h.image.src}
            alt={h.imageAlt}
            width={h.image.width}
            height={h.image.height}
            priority
            sizes=""
            className="rounded-xl -mt-25 w-full lg:-mt-40 rotate-12"
          />
        </div>

        <div className="order-2 lg:order-1 lg:col-span-5">
          <h1 className="text-3xl font-bold leading-[1.5] md:text-4xl lg:text-5xl lg:leading-[1.4]">
            {h.heading}
          </h1>
          <p className="mt-5 max-w-md text-base leading-8 text-muted-foreground">
            {h.description}
          </p>
          <Link
            href={h.cta.href}
            className={
              buttonVariants({ size: "lg" }) + " mt-8 h-12 px-6 text-base"
            }
          >
            {h.cta.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
