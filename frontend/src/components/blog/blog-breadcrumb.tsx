import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { blogArticleContent } from "@/content/blog-article";

interface BlogBreadcrumbProps {
  current?: string;
  category?: { name: string; slug: string };
  title?: string;
}

export function BlogBreadcrumb({ current, category, title }: BlogBreadcrumbProps) {
  return (
    <nav aria-label="مسیر صفحه" className="font-persian text-sm text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <li><Link href="/" className="transition-colors hover:text-foreground">{blogArticleContent.breadcrumb.home}</Link></li>
        <li aria-hidden="true"><ChevronLeft className="size-3.5" /></li>
        <li><Link href="/blog" className="transition-colors hover:text-foreground">{blogArticleContent.breadcrumb.blog}</Link></li>
        {category ? (
          <>
            <li aria-hidden="true"><ChevronLeft className="size-3.5" /></li>
            <li><Link href={`/blog/category/${encodeURIComponent(category.slug)}`} className="transition-colors hover:text-foreground">{category.name}</Link></li>
          </>
        ) : null}
        {(title || current) ? (
          <>
            <li aria-hidden="true"><ChevronLeft className="size-3.5" /></li>
            <li aria-current="page" className="max-w-full truncate text-foreground">{title ?? current}</li>
          </>
        ) : null}
      </ol>
    </nav>
  );
}
