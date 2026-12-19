import { cn } from "@/lib/utils";

export type TextDir = "rtl" | "ltr";

// Hebrew, Arabic, Persian and related presentation forms.
const RTL_SCRIPT = /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/;

export function getTextDir(text: string): TextDir {
  return RTL_SCRIPT.test(text) ? "rtl" : "ltr";
}

interface LocalizedTextProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  id?: string;
  className?: string;
  /** Classes applied only to Latin (LTR) text, e.g. tracking — never applied to Persian. */
  latinClassName?: string;
  align?: "start" | "center";
  /** Direction of the surrounding layout. */
  pageDir?: TextDir;
}

/**
 * Renders a string with the right font, `dir` and `lang` for its script.
 * Persian → Estedad + RTL. English → Inter + LTR (so punctuation lands on the
 * correct side), while still aligning to the page's reading edge.
 */
export function LocalizedText({
  text,
  as: Tag = "p",
  id,
  className,
  latinClassName,
  align = "start",
  pageDir = "rtl",
}: LocalizedTextProps) {
  const dir = getTextDir(text);

  return (
    <Tag
      id={id}
      dir={dir}
      lang={dir === "rtl" ? "fa" : "en"}
      className={cn(
        dir === "rtl" ? "font-persian" : "font-english",
        align === "center"
          ? "text-center"
          : dir === pageDir
            ? "text-start"
            : "text-end",
        dir === "ltr" ? latinClassName : undefined,
        className
      )}
    >
      {text}
    </Tag>
  );
}
