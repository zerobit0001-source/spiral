import { SafeArticleHtml } from "@/lib/blog/sanitize-html";

export function ArticleBody({ html }: { html: string }) {
  return (
    <div className="blog-content font-persian min-w-0 text-base leading-[2.15] text-foreground/90 sm:text-[1.0625rem]">
      <SafeArticleHtml html={html} />
    </div>
  );
}
