"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ListTree } from "lucide-react";
import type { ArticleHeading } from "@/lib/blog/sanitize-html";
import { blogArticleContent } from "@/content/blog-article";
import { cn } from "@/lib/utils";

export function ArticleToc({ headings }: { headings: ArticleHeading[] }) {
  const [activeId, setActiveId] = useState(headings[0]?.id ?? "");

  useEffect(() => {
    if (!headings.length) return;
    const elements = headings.map(({ id }) => document.getElementById(id)).filter((item): item is HTMLElement => Boolean(item));
    if (!elements.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-18% 0px -68% 0px", threshold: 0 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [headings]);

  if (!headings.length) return null;

  const items = headings.map((heading) => (
    <li key={heading.id}>
      <Link
        href={`#${heading.id}`}
        aria-current={activeId === heading.id ? "location" : undefined}
        className={cn(
          "font-persian block rounded-md py-1.5 text-sm leading-6 transition-colors hover:text-primary",
          heading.level === 3 && "pe-4",
          activeId === heading.id ? "font-semibold text-primary" : "text-muted-foreground",
        )}
      >
        {heading.text}
      </Link>
    </li>
  ));

  return (
    <>
      <details className="group rounded-xl border border-border bg-card px-4 py-3 lg:hidden">
        <summary className="flex min-h-8 cursor-pointer list-none items-center gap-2 font-persian text-sm font-semibold [&::-webkit-details-marker]:hidden">
          <ListTree className="size-4 text-primary" aria-hidden="true" />
          {blogArticleContent.toc.title}
          <span className="me-auto text-xs font-normal text-muted-foreground">{headings.length}</span>
        </summary>
        <nav aria-label={blogArticleContent.toc.title} className="pt-3">
          <ol className="border-e border-border pe-3">{items}</ol>
        </nav>
      </details>

      <aside className="hidden lg:block">
        <div className="sticky top-28 rounded-xl border border-border bg-card/70 p-5">
          <h2 className="mb-4 flex items-center gap-2 font-persian text-sm font-semibold">
            <ListTree className="size-4 text-primary" aria-hidden="true" />
            {blogArticleContent.toc.title}
          </h2>
          <nav aria-label={blogArticleContent.toc.title}>
            <ol className="border-e border-border pe-3">{items}</ol>
          </nav>
        </div>
      </aside>
    </>
  );
}
