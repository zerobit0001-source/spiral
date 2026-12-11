import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

/* Brand colors come from CSS variables scoped to .ml-landing (see landing.css). */

export const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

/** Focus ring for controls that sit on Forest Green backgrounds. */
export const focusRingOnDark =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

const sectionTones = {
  /** Warm Cream — main canvas. */
  default: "bg-cream text-ink",
  /** Sage Green — secondary / supporting section. */
  muted: "bg-sage text-ink",
  /** Forest Green — dark brand section. */
  dark: "bg-brand text-cream",
} as const;

export function Section({
  id,
  labelledBy,
  tone = "default",
  className = "",
  children,
}: {
  id: string;
  labelledBy: string;
  tone?: keyof typeof sectionTones;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`ml-section py-20 sm:py-24 ${sectionTones[tone]} ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = "center",
}: {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "start";
}) {
  const alignment = align === "center" ? "mx-auto text-center" : "text-start";
  return (
    <div className={`mb-12 max-w-2xl ${alignment}`}>
      {eyebrow ? (
        <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-brand">
          {/* Caramel is used only as a small accent. */}
          <span
            aria-hidden="true"
            className="h-0.5 w-6 rounded-full bg-caramel"
          />
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={id}
        className="text-2xl font-bold leading-[1.6] text-ink sm:text-3xl"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-8 text-ink/75">{description}</p>
      ) : null}
    </div>
  );
}

type LinkButtonProps = {
  href: string;
  variant?: "primary" | "secondary" | "inverse" | "inverseOutline";
  withArrow?: boolean;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
};

const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors motion-reduce:transition-none sm:text-base";

const buttonVariants = {
  // Forest Green primary CTA.
  primary: `bg-brand text-white hover:bg-brand/90 ${focusRing}`,
  secondary: `border border-brand/30 bg-transparent text-brand hover:bg-brand/5 ${focusRing}`,
  // For use on Forest Green sections.
  inverse: `bg-cream text-brand hover:bg-white ${focusRingOnDark}`,
  inverseOutline: `border border-cream/40 bg-transparent text-cream hover:bg-cream/10 ${focusRingOnDark}`,
};

export function LinkButton({
  href,
  variant = "primary",
  withArrow = false,
  className = "",
  onClick,
  children,
}: LinkButtonProps) {
  const classes = `${buttonBase} ${buttonVariants[variant]} ${className}`;
  const content = (
    <>
      {children}
      {withArrow ? <ArrowLeft aria-hidden="true" className="h-4 w-4" /> : null}
    </>
  );

  const isExternal = /^https?:\/\//.test(href);
  const isHash = href.startsWith("#");

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        onClick={onClick}
      >
        {content}
      </a>
    );
  }
  if (isHash) {
    return (
      <a href={href} className={classes} onClick={onClick}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} onClick={onClick}>
      {content}
    </Link>
  );
}
