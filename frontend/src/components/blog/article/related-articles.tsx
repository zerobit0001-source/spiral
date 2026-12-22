import Link from "next/link";
import { Clock3 } from "lucide-react";
import { MediaFrame } from "@/components/shared/media-frame";
import { blogArticleContent } from "@/content/blog-article";
import { formatNumber } from "@/lib/format";
import type { BlogPostSummary } from "@/types/blog";

export function RelatedArticles({ posts }: { posts: BlogPostSummary[] }) {
  if (!posts.length) return null;
  return (
    <section aria-labelledby="related-articles-title" className="mt-16 border-t border-border pt-10 md:mt-20 md:pt-12">
      <div className="mb-7 flex items-end justify-between gap-4">
        <h2 id="related-articles-title" className="font-persian text-2xl font-semibold md:text-3xl">{blogArticleContent.related.title}</h2>
        <Link href="/blog" className="font-persian shrink-0 text-sm text-primary underline-offset-4 hover:underline">{blogArticleContent.related.all}</Link>
      </div>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <article key={post.id} className="group relative flex flex-col gap-3">
            <MediaFrame image={{ label: blogArticleContent.coverPlaceholder, src: post.cover_image ?? undefined, alt: post.cover_image_alt || post.title }} ratio="aspect-[3/2]" sizes="(min-width: 1024px) 350px, (min-width: 640px) 50vw, 100vw" className="[&_img]:transition-transform [&_img]:duration-500 motion-safe:group-hover:[&_img]:scale-[1.03]" />
            <h3 dir="auto" className="font-persian text-base leading-7 font-semibold">
              <Link href={`/blog/${encodeURIComponent(post.slug)}`} className="underline-offset-4 after:absolute after:inset-0 after:rounded-xl hover:underline focus-visible:outline-2 focus-visible:outline-ring">{post.title}</Link>
            </h3>
            <p className="font-persian line-clamp-2 text-sm leading-7 text-muted-foreground">{post.excerpt}</p>
            <p className="font-persian flex items-center gap-1.5 text-xs text-muted-foreground"><Clock3 className="size-3.5" aria-hidden="true" />{blogArticleContent.meta.readingTime(formatNumber(post.reading_time))}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
