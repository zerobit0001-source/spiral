import { Pencil } from "lucide-react";
import { LocalizedText } from "@/components/shared/localized-text";
import { contactContent } from "@/content/contact";

interface ContactValueProps {
  value: string;
  isPlaceholder: boolean;
  href?: string;
}

/**
 * Renders a contact value. Placeholders are visibly marked as "to complete"
 * and are never links; real values become links only when `href` is set.
 */
export function ContactValue({
  value,
  isPlaceholder,
  href,
}: ContactValueProps) {
  if (isPlaceholder) {
    return (
      <div
        data-placeholder="true"
        className="flex flex-col items-start gap-2 rounded-lg border border-dashed border-foreground/25 bg-secondary/40 px-4 py-3"
      >
        <LocalizedText
          as="p"
          text={value}
          className="text-sm leading-7 text-muted-foreground break-words"
        />
        <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-foreground">
          <Pencil aria-hidden="true" className="size-3" strokeWidth={1.75} />
          <LocalizedText as="span" text={contactContent.placeholderBadge} />
        </span>
      </div>
    );
  }

  const text = (
    <LocalizedText
      as="span"
      text={value}
      className="text-base leading-7 break-words"
    />
  );

  return href ? (
    <a
      href={href}
      className="inline-flex min-h-11 items-center break-words rounded-sm underline-offset-4 outline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-ring"
    >
      {text}
    </a>
  ) : (
    <p>{text}</p>
  );
}
