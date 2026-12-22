import { MediaFrame } from "@/components/shared/media-frame";
import { blogArticleContent } from "@/content/blog-article";
import type { BlogPost } from "@/types/blog";

export function ArticleCover({ post }: { post: BlogPost }) {
  return (
    <figure className="mt-8 md:mt-10">
      <MediaFrame
        image={{ label: blogArticleContent.coverPlaceholder, src: post.cover_image ?? undefined, alt: post.cover_image_alt || post.title }}
        ratio="aspect-[16/9]"
        sizes="(min-width: 1280px) 850px, (min-width: 768px) 70vw, 100vw"
        priority
        className="rounded-2xl"
      />
      {post.cover_image_alt ? <figcaption className="font-persian mt-2 text-center text-xs text-muted-foreground">{post.cover_image_alt}</figcaption> : null}
    </figure>
  );
}
