import Link from "next/link";
import { Tag } from "lucide-react";
import { blogArticleContent } from "@/content/blog-article";
import { categoryPath } from "@/lib/blog/params";
import type { BlogPost } from "@/types/blog";

export function ArticleFooter({ post }: { post: BlogPost }) {
  return (
    <footer className="mt-10 flex flex-col gap-5 border-t border-border pt-6">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-persian inline-flex items-center gap-1.5 text-sm font-medium"><Tag className="size-4" aria-hidden="true" />{blogArticleContent.footer.tagsLabel}</span>
        {post.tags.length ? post.tags.map((tag) => (
          <span key={tag} className="font-persian rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">{tag}</span>
        )) : <span className="font-persian text-xs text-muted-foreground">{blogArticleContent.footer.noTags}</span>}
      </div>
      <p className="font-persian text-sm text-muted-foreground">
        {blogArticleContent.footer.categoryLabel}{" "}
        <Link href={categoryPath(post.category.slug)} className="font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-primary">{post.category.name}</Link>
      </p>
    </footer>
  );
}
