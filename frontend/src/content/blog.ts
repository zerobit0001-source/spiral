/**
 * Blog pages content — all static copy for /blog and /blog/category/[slug].
 * Article and category data come from src/lib/blog (not from this file).
 */
import { formatNumber } from "@/lib/format";

export const blogContent = {
  seo: {
    title: "وبلاگ",
    description:
      "یادداشت‌ها، راهنماها و داستان‌هایی درباره‌ی قهوه، دم‌آوری و فرهنگ آن، از تیم Spiral Coffee.",
    pageSuffix: (page: number) => `صفحه ${formatNumber(page)}`,
  },

  hero: {
    title: "دنیای قهوه، فراتر از یک فنجان",
    subtitle:
      "یادداشت‌ها، راهنماها و داستان‌هایی درباره‌ی قهوه، دم‌آوری و فرهنگ آن، از تیم Spiral Coffee.",
  },

  archive: {
    eyebrow: "دسته‌بندی",
    description: (name: string) => `مقاله‌های دسته‌ی «${name}» در وبلاگ Spiral Coffee.`,
  },

  nav: {
    label: "دسته‌بندی مقالات",
    allLabel: "همه‌ی مقالات",
  },

  grid: {
    srHeading: "مقالات",
    emptyTitle: "هنوز مقاله‌ای منتشر نشده است.",
    emptyText: "به‌زودی مطالب تازه‌ای اینجا قرار می‌گیرد.",
    coverPlaceholderLabel: "جایگاه تصویر مقاله",
    readingTime: (minutes: number) => `${formatNumber(minutes)} دقیقه مطالعه`,
  },

  pagination: {
    label: "صفحه‌بندی مقالات",
    previous: "قبلی",
    next: "بعدی",
    pageOf: (page: number, total: number) =>
      `صفحه ${formatNumber(page)} از ${formatNumber(total)}`,
    goToPage: (page: number) => `رفتن به صفحه ${formatNumber(page)}`,
  },
};
