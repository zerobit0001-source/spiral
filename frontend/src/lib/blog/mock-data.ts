/**
 * MOCK DATA — temporary, until the blog backend contract exists.
 * Titles, excerpts, categories and reading times below are clearly marked
 * placeholders, not real content. Shapes match src/types/blog.ts.
 */
import { formatNumber } from "@/lib/format";
import type { BlogCategory, BlogPost } from "@/types/blog";

export const MOCK_CATEGORIES: BlogCategory[] = [
  { id: 1, name: "[دسته‌بندی اول]", slug: "category-1" },
  { id: 2, name: "[دسته‌بندی دوم]", slug: "category-2" },
  { id: 3, name: "[دسته‌بندی سوم]", slug: "category-3" },
];

const POST_COUNT = 23; // 3 pages at 10 per page

export const MOCK_POSTS: BlogPost[] = Array.from(
  { length: POST_COUNT },
  (_, i) => {
    const n = i + 1;
    const category = MOCK_CATEGORIES[i % MOCK_CATEGORIES.length];
    const day = String((i % 22) + 1).padStart(2, "0");
    return {
      id: n,
      title: `[عنوان مقاله ${formatNumber(n)}]`,
      slug: `post-${n}`,
      excerpt: "[خلاصه‌ی مقاله را اینجا می‌نویسیم.]",
      cover_image: null,
      category: { id: category.id, name: category.name, slug: category.slug },
      author: "[نام نویسنده]",
      published_at: `2026-12-${day}T10:00:00+03:30`,
      reading_time: 3 + (i % 6),
      tags: [],
      content_html: `
      <article class="blog">
        <p class="blog-lead">[متن مقدمه مقاله ${formatNumber(n)} در این بخش قرار می‌گیرد.]</p>
        <section class="blog-section">
          <h2>آشنایی با موضوع مقاله</h2>
          <p> [محتوای اصلی مقاله پس از آماده‌شدن API و ثبت مقاله در Django Admin جایگزین این متن آزمایشی می‌شود.]</p>
          <h3>نکته‌های مهم</h3>
          <ul class="blog-list"><li> [نکته اول مقاله]</li><li> [نکته دوم مقاله]</li></ul>
        </section>
        <section class="blog-section"><h2>جمع‌بندی</h2><p>[جمع‌بندی مقاله در این بخش قرار می‌گیرد.]</p></section>
      </article>`,
      seo: { meta_title: "", meta_description: "" },
    };
  },
);
