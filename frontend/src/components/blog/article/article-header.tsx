import Link from "next/link";
import { CalendarDays, Clock3, UserRound } from "lucide-react";
import { blogArticleContent } from "@/content/blog-article";
import { categoryPath } from "@/lib/blog/params";
import { formatNumber } from "@/lib/format";
import type { BlogPost } from "@/types/blog";

function formatPublishedDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("fa-IR", { year: "numeric", month: "long", day: "numeric" }).format(date);
}

export function ArticleHeader({ post }: { post: BlogPost }) {
  const date = formatPublishedDate(post.published_at);
  return (
    <header className="flex flex-col gap-5">
      <Link href={categoryPath(post.category.slug)} className="font-persian w-fit rounded-full bg-secondary px-3.5 py-1.5 text-xs font-medium text-secondary-foreground transition-colors hover:bg-secondary/70">
        {post.category.name}
      </Link>
      <h1 dir="auto" className="font-persian text-3xl leading-[1.55] font-bold text-balance sm:text-4xl md:text-[2.75rem] md:leading-[1.5]">
        {post.title}
      </h1>
      <p dir="auto" className="font-persian max-w-3xl text-base leading-8 text-muted-foreground md:text-lg md:leading-9">
        {post.excerpt}
      </p>
      <div className="font-persian flex flex-wrap items-center gap-x-5 gap-y-3 border-y border-border py-4 text-xs text-muted-foreground sm:text-sm">
        <span className="inline-flex items-center gap-2"><UserRound className="size-4" aria-hidden="true" />{blogArticleContent.meta.author(post.author)}</span>
        {date ? <span className="inline-flex items-center gap-2"><CalendarDays className="size-4" aria-hidden="true" />{date}</span> : null}
        <span className="inline-flex items-center gap-2"><Clock3 className="size-4" aria-hidden="true" />{blogArticleContent.meta.readingTime(formatNumber(post.reading_time))}</span>
      </div>
    </header>
  );
}
