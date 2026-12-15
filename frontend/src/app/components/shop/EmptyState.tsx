import Link from "next/link";
import { PackageSearch } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export function EmptyState({
  title, text, actionLabel, actionHref,
}: { title: string; text: string; actionLabel?: string; actionHref?: string }) {
  return (
    <div role="status" className="flex flex-col items-center rounded-xl border border-dashed border-border px-6 py-16 text-center">
      <PackageSearch className="size-9 text-muted-foreground" strokeWidth={1.4} />
      <h2 className="mt-4 text-lg font-semibold">{title}</h2>
      <p className="mt-2 max-w-sm text-sm leading-7 text-muted-foreground">{text}</p>
      {actionLabel && actionHref && (
        <Link href={actionHref} className={buttonVariants({ variant: "outline" }) + " mt-6"}>{actionLabel}</Link>
      )}
    </div>
  );
}
