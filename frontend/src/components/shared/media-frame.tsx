import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { LocalizedText } from "@/components/shared/localized-text";
import { ringPattern } from "@/lib/ring-pattern";
import { cn } from "@/lib/utils";

export interface MediaImage {
  label: string;
  src?: string;
  alt?: string;
}

export function ImagePlaceholder({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "flex items-center justify-center bg-secondary/70 ring-1 ring-inset ring-foreground/10",
        className,
      )}
      style={{ backgroundImage: ringPattern() }}
    >
      <div
        aria-hidden="true"
        className="flex flex-col items-center gap-3 rounded-lg bg-background/80 px-5 py-4 ring-1 ring-foreground/10"
      >
        <ImageIcon className="size-6 text-muted-foreground" strokeWidth={1.5} />
        <LocalizedText
          as="span"
          align="center"
          text={label}
          latinClassName="tracking-wide"
          className="text-sm font-medium text-muted-foreground"
        />
      </div>
    </div>
  );
}

interface MediaFrameProps {
  image: MediaImage;
  /** Tailwind aspect-ratio class(es), e.g. "aspect-[4/5]". */
  ratio: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

/**
 * Fixed-ratio media slot. Renders a polished placeholder until `image.src`
 * is provided in the content file, then switches to next/image automatically.
 */
export function MediaFrame({
  image,
  ratio,
  sizes = "(min-width: 768px) 50vw, 100vw",
  priority,
  className,
}: MediaFrameProps) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-xl",
        ratio,
        className,
      )}
    >
      {image.src ? (
        <Image
          src={image.src}
          alt={image.alt ?? ""}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        <ImagePlaceholder label={image.label} className="absolute inset-0" />
      )}
    </div>
  );
}
