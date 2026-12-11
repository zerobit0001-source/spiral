import Link from "next/link";

export function SectionHeading({
  id, title, description, linkLabel, linkHref,
}: { id: string; title: string; description?: string; linkLabel?: string; linkHref?: string }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h2 id={id} className="text-2xl font-bold leading-snug md:text-3xl">{title}</h2>
        {description && <p className="mt-2 max-w-lg text-muted-foreground">{description}</p>}
      </div>
      {linkLabel && linkHref && (
        <Link href={linkHref} className="text-sm font-medium underline-offset-4 hover:underline">
          {linkLabel}
        </Link>
      )}
    </div>
  );
}
