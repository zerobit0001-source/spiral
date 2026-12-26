import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { landingContent as c } from "@/content/landing";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/shared/Container";


/** The only bean asset used for the floating effect. */
const BEAN_SRC = "/images/landing/01.png";

interface Bean {
  /** Position around the hero image (percentages of the image box). */
  position: string;
  /** Responsive size. Kept small so the main image stays the focal point. */
  size: string;
  /** Beans marked true are hidden on phones to keep the hero clean. */
  desktopOnly?: boolean;
  /** Resting rotation, deg. */
  rotate: number;
  /** Wiggle amplitude (side to side), deg. */
  wiggle: number;
  /** Float distance, px. */
  float: number;
  /** Float / wiggle durations and (negative) delays, seconds. */
  floatDuration: number;
  wiggleDuration: number;
  floatDelay: number;
  wiggleDelay: number;
}

// Different size, rotation, timing and position for each bean, so they
// never move in sync. Negative delays start them already mid-motion.
const BEANS: Bean[] = [
  {
    position: "-top-[3%] left-[10%]",
    size: "size-20 sm:size-24 lg:size-28",
    rotate: -24,
    wiggle: 8,
    float: 9,
    floatDuration: 6.2,
    wiggleDuration: 4.6,
    floatDelay: -1.1,
    wiggleDelay: -0.4,
  },
  {
    position: "top-[8%] right-[3%]",
    size: "size-16 sm:size-20 lg:size-24",
    rotate: 38,
    wiggle: 10,
    float: 7,
    floatDuration: 5.1,
    wiggleDuration: 3.9,
    floatDelay: -3.2,
    wiggleDelay: -1.8,
  },
  {
    position: "top-[40%] -left-[1%]",
    size: "size-16 sm:size-20 lg:size-24",
    desktopOnly: true,
    rotate: 74,
    wiggle: 7,
    float: 8,
    floatDuration: 7.3,
    wiggleDuration: 5.2,
    floatDelay: -2.4,
    wiggleDelay: -3.1,
  },
  {
    position: "top-[62%] right-[1%]",
    size: "size-16 sm:size-20 lg:size-28",
    rotate: -52,
    wiggle: 9,
    float: 10,
    floatDuration: 6.7,
    wiggleDuration: 4.3,
    floatDelay: -4.6,
    wiggleDelay: -2.2,
  },
  {
    position: "bottom-[5%] left-[18%]",
    size: "size-14 sm:size-20 lg:size-24",
    rotate: 16,
    wiggle: 11,
    float: 6,
    floatDuration: 5.6,
    wiggleDuration: 3.6,
    floatDelay: -0.7,
    wiggleDelay: -1.3,
  },
  {
    position: "bottom-[2%] right-[26%]",
    size: "size-16 sm:size-20 lg:size-24",
    desktopOnly: true,
    rotate: 118,
    wiggle: 8,
    float: 8,
    floatDuration: 7.9,
    wiggleDuration: 5.8,
    floatDelay: -5.3,
    wiggleDelay: -2.9,
  },
];

// Scoped keyframes live here (no CSS file, nothing added to globals.css).
// Float and wiggle are separate, nested animations with different durations,
// which is what makes the motion feel organic instead of looped.
const BEAN_CSS = `
.sc-hero-bean-float{animation:sc-hero-bean-float var(--fd) ease-in-out var(--fl) infinite;will-change:transform}
.sc-hero-bean-wiggle{transform:rotate(var(--r));animation:sc-hero-bean-wiggle var(--wd) ease-in-out var(--wl) infinite}
@keyframes sc-hero-bean-float{0%,100%{transform:translateY(0)}50%{transform:translateY(calc(var(--f) * -1px))}}
@keyframes sc-hero-bean-wiggle{0%,100%{transform:rotate(calc(var(--r) - var(--w)))}50%{transform:rotate(calc(var(--r) + var(--w)))}}
@media (prefers-reduced-motion:reduce){.sc-hero-bean-float,.sc-hero-bean-wiggle{animation:none;will-change:auto}}
`;

function beanVars(bean: Bean): CSSProperties {
  return {
    "--r": `${bean.rotate}deg`,
    "--w": `${bean.wiggle}deg`,
    "--f": bean.float,
    "--fd": `${bean.floatDuration}s`,
    "--fl": `${bean.floatDelay}s`,
    "--wd": `${bean.wiggleDuration}s`,
    "--wl": `${bean.wiggleDelay}s`,
  } as CSSProperties;
}

// The main image uses the same float/wiggle animation, but much slower and
// gentler, so it stays the calm focal point. Its resting tilt is the original 12deg.
const MAIN_IMAGE_VARS = {
  "--r": "12deg",
  "--w": "1.5deg",
  "--f": 10,
  "--fd": "9s",
  "--fl": "-2s",
  "--wd": "11s",
  "--wl": "-5s",
} as CSSProperties;

export function HeroSection() {
  const h = c.hero;
  return (
    <Container className="overflow-x-clip px-5 pb-16 pt-8 md:px-8 md:pb-24 md:pt-12">
      <style>{BEAN_CSS}</style>

      <p
        dir="ltr"
        aria-hidden="true"
        className="relative z-0 w-full select-none whitespace-nowrap text-center font-english text-[clamp(1rem,10vw,9rem)] font-extrabold leading-[0.9] tracking-[0.04em] text-foreground"
      >
        {h.brandTitle}
      </p>

      <div className="relative z-10 grid  lg:grid-cols-11 lg:items-center lg:gap-12">
        {/* تصویر: نیمی از آن روی عنوان می‌افتد */}
        <div className="order-1 flex justify-center lg:order-2 col-span-full lg:col-span-6 ">
          {/* Sizing/margins moved here from the <Image> so the beans can be
              positioned relative to the image box. Rendered size is unchanged. */}
          <div className="relative -mt-25 sm:w-[60%] lg:-mt-40 lg:w-full">
            <div style={MAIN_IMAGE_VARS} className="sc-hero-bean-float">
              <div className="sc-hero-bean-wiggle">
                <Image
                  src={h.image.src}
                  alt={h.imageAlt}
                  width={h.image.width}
                  height={h.image.height}
                  priority
                  sizes=""
                  className="rounded-xl sm:w-full"
                />
              </div>
            </div>

            {/* Decorative floating beans: hidden from assistive tech, never
                intercept clicks, and kept inside the image column so they
                can't reach the text or the CTA. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 select-none"
            >
              {BEANS.map((bean, index) => (
                <span
                  key={index}
                  style={beanVars(bean)}
                  className={`${bean.desktopOnly ? "hidden sm:block" : "block"} absolute ${bean.position} ${bean.size}`}
                >
                  <span className="sc-hero-bean-float block h-full w-full">
                    <span className="sc-hero-bean-wiggle relative block h-full w-full">
                      <Image
                        src={BEAN_SRC}
                        alt=""
                        fill
                        sizes="64px"
                        className="object-contain drop-shadow-sm"
                      />
                    </span>
                  </span>
                </span>
              ))}
            </div>
          </div>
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
    </Container>
  );
}

// import Image from "next/image";
// import Link from "next/link";
// import { landingContent as c } from "@/content/landing";
// import { buttonVariants } from "@/components/ui/button";

// export function HeroSection() {
//   const h = c.hero;
//   return (
//     <section className="mx-auto max-w-7xl overflow-x-clip px-5 pb-16 pt-8 md:px-8 md:pb-24 md:pt-12">
//       <p
//         dir="ltr"
//         aria-hidden="true"
//         className="relative z-0 w-full select-none whitespace-nowrap text-center font-english text-[clamp(1rem,10vw,9rem)] font-extrabold leading-[0.9] tracking-[0.04em] text-foreground"
//       >
//         {h.brandTitle}
//       </p>

//       <div className="relative z-10 grid  lg:grid-cols-11 lg:items-center lg:gap-12">
//         {/* تصویر: نیمی از آن روی عنوان می‌افتد */}
//         <div className="order-1 flex justify-center lg:order-2 col-span-full lg:col-span-6 ">
//           <Image
//             src={h.image.src}
//             alt={h.imageAlt}
//             width={h.image.width}
//             height={h.image.height}
//             priority
//             sizes=""
//             className="rounded-xl -mt-25 xs:w-full sm:w-[60%] lg:w-full lg:-mt-40 rotate-12"
//           />
//         </div>

//         <div className="order-2 lg:order-1 lg:col-span-5">
//           <h1 className="text-3xl font-bold leading-[1.5] md:text-4xl lg:text-5xl lg:leading-[1.4]">
//             {h.heading}
//           </h1>
//           <p className="mt-5 max-w-md text-base leading-8 text-muted-foreground">
//             {h.description}
//           </p>
//           <Link
//             href={h.cta.href}
//             className={
//               buttonVariants({ size: "lg" }) + " mt-8 h-12 px-6 text-base"
//             }
//           >
//             {h.cta.label}
//           </Link>
//         </div>
//       </div>
//     </section>
//   );
// }