import { LocalizedText } from "@/components/shared/localized-text";
import { cn } from "@/lib/utils";

export function AboutContainer({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10",
        className,
      )}
    >
      {children}
    </div>
  );
}

interface AboutSectionHeadingProps {
  id: string;
  title: string;
  subtitle: string;
  align?: "start" | "center";
}

export function AboutSectionHeading({
  id,
  title,
  subtitle,
  align = "start",
}: AboutSectionHeadingProps) {
  return (
    <div className="flex flex-col gap-3">
      <LocalizedText
        as="h2"
        id={id}
        align={align}
        text={title}
        latinClassName="tracking-tight"
        className="text-3xl leading-[1.4] font-semibold text-balance md:text-4xl"
      />
      <LocalizedText
        as="p"
        align={align}
        text={subtitle}
        className="text-base text-muted-foreground md:text-lg"
      />
    </div>
  );
}
