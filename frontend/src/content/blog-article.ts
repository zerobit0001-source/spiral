import { formatNumber } from "@/lib/format";

export const blogArticleContent = {
  breadcrumb: { home: "خانه", blog: "بلاگ" },
  meta: {
    author: (name: string) => `نویسنده: ${name}`,
    readingTime: (minutes: string) => `${minutes} دقیقه مطالعه`,
  },
  toc: { title: "فهرست مطالب" },
  coverPlaceholder: "جایگاه تصویر شاخص مقاله",
  footer: {
    tagsLabel: "برچسب‌ها:",
    noTags: "بدون برچسب",
    categoryLabel: "دسته‌بندی:",
  },
  related: {
    title: "مطالب مرتبط",
    all: "مشاهده همه مقالات",
  },
  notFound: {
    title: "مقاله پیدا نشد",
    description: "ممکن است مقاله حذف شده یا نشانی آن تغییر کرده باشد.",
  },
  seo: {
    siteName: "Spiral Coffee",
    defaultDescription: "مطالعه راهنماها و مقاله‌های تخصصی درباره قهوه و روش‌های دم‌آوری در Spiral Coffee.",
  },
  date: (value: string) => {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? "" : new Intl.DateTimeFormat("fa-IR", { year: "numeric", month: "long", day: "numeric" }).format(date);
  },
  number: formatNumber,
};
