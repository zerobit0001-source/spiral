import { MapPin } from "lucide-react";
import { LocalizedText } from "@/components/shared/localized-text";
import { cn } from "@/lib/utils";

interface MapFrameProps {
  /** Label shown on the placeholder. */
  label: string;
  /** Tailwind aspect-ratio class(es). */
  ratio?: string;
  className?: string;
  /**
   * Pass a real map (iframe or map component) as children to replace the
   * placeholder. The aspect ratio and rounded frame are kept.
   */
  children?: React.ReactNode;
}

const line = "color-mix(in oklab, var(--foreground) 7%, transparent)";
const grid = {
  backgroundImage: `linear-gradient(${line} 1px, transparent 1px), linear-gradient(90deg, ${line} 1px, transparent 1px)`,
  backgroundSize: "48px 48px",
};

export function MapFrame({
  label,
  ratio = "aspect-[4/3] md:aspect-[16/7]",
  className,
  children,
}: MapFrameProps) {
  return (
    <div
      className={cn("relative w-full overflow-hidden rounded-xl", ratio, className)}
    >
      {children ?? (
        <div
          role="img"
          aria-label={label}
          className="absolute inset-0 flex items-center justify-center bg-secondary/70 ring-1 ring-inset ring-foreground/10"
          style={grid}
        >
          <div
            aria-hidden="true"
            className="flex flex-col items-center gap-3 rounded-lg bg-background/80 px-6 py-5 ring-1 ring-foreground/10"
          >
            <span className="flex size-11 items-center justify-center rounded-full bg-secondary">
              <MapPin className="size-5 text-foreground" strokeWidth={1.5} />
            </span>
            <LocalizedText
              as="span"
              align="center"
              text={label}
              latinClassName="tracking-wide"
              className="text-sm font-medium text-muted-foreground"
            />
          </div>
        </div>
      )}
    </div>
  );
}
