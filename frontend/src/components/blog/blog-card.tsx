import Link from "next/link";
import { Clock } from "lucide-react";
import { MediaFrame } from "@/components/shared/media-frame";
import { blogContent } from "@/content/blog";
import type { BlogPostSummary } from "@/types/blog";

/**
 * One article card. The title is the single real link; its ::after stretches
 * over the whole card so the entire card is clickable without nesting links.
 */
export function BlogCard({ post }: { post: BlogPostSummary }) {
  const href = `/blog/${encodeURIComponent(post.slug)}`;

  return (
    <article className="group relative flex flex-col gap-4">
      <MediaFrame
        image={{
          label: blogContent.grid.coverPlaceholderLabel,
          src: post.cover_image ?? undefined,
          alt: post.cover_image_alt || post.title,
        }}
        ratio="aspect-[3/2]"
        sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
        className="motion-safe:group-hover:[&_img]:scale-[1.03] [&_img]:transition-transform [&_img]:duration-500"
      />

      <div className="flex flex-col gap-2">
        <h3 dir="auto" className="font-persian text-lg leading-8 font-semibold">
          <Link
            href={href}
            className="underline-offset-4 outline-none after:absolute after:inset-0 after:rounded-xl group-hover:underline focus-visible:after:ring-2 focus-visible:after:ring-ring"
          >
            {post.title}
          </Link>
        </h3>

        <p
          dir="auto"
          className="font-persian line-clamp-3 text-sm leading-7 text-muted-foreground"
        >
          {post.excerpt}
        </p>

        <p className="font-persian mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
          <Clock aria-hidden="true" className="size-3.5" strokeWidth={1.75} />
          <span>{blogContent.grid.readingTime(post.reading_time)}</span>
        </p>
      </div>
    </article>
  );
}
