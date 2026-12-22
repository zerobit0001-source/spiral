import Link from "next/link";
import { blogContent } from "@/content/blog";
import { categoryPath } from "@/lib/blog/params";
import { cn } from "@/lib/utils";
import type { BlogCategory } from "@/types/blog";

interface BlogCategoryNavProps {
  categories: BlogCategory[];
  /** Slug of the current category archive; undefined on /blog ("all"). */
  activeSlug?: string;
}

/** Real links to category archives. Scrolls sideways on phones. */
export function BlogCategoryNav({
  categories,
  activeSlug,
}: BlogCategoryNavProps) {
  const items = [
    {
      key: "all",
      label: blogContent.nav.allLabel,
      href: "/blog",
      active: !activeSlug,
    },
    ...categories.map((category) => ({
      key: category.slug,
      label: category.name,
      href: categoryPath(category.slug),
      active: category.slug === activeSlug,
    })),
  ];

  return (
    <nav aria-label={blogContent.nav.label}>
      <ul className="-mx-5 flex gap-2 overflow-x-auto p-1 px-6 [scrollbar-width:none] sm:-mx-8 sm:px-9 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-1 [&::-webkit-scrollbar]:hidden">
        {items.map((item) => (
          <li key={item.key} className="shrink-0">
            <Link
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              className={cn(
                "font-persian inline-flex min-h-11 items-center rounded-full px-5 text-sm font-medium whitespace-nowrap transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                item.active
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground ring-1 ring-foreground/15 hover:bg-secondary",
              )}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
