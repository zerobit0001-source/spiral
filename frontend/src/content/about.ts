/**
 * About page content — single source of truth for all page-specific copy.
 *
 * Persian strings wrapped in [ ... ] are intentional placeholders. Replace them
 * with real brand copy; no layout changes are needed.
 *
 * To swap an image placeholder for a real image: add the file under /public
 * and set `src` (and `alt`) on the matching image entry below.
 * e.g. image: { label: "...", src: "/images/about/story.jpg", alt: "..." }
 */

export interface AboutImageContent {
  /** Placeholder label (also used as the accessible name while no `src` is set). */
  label: string;
  /** Local path under /public. While undefined, a placeholder is rendered. */
  src?: string;
  alt?: string;
}

export interface AboutTextSectionContent {
  title: string;
  subtitle: string;
  body: string;
}

export interface AboutSectionContent extends AboutTextSectionContent {
  image: AboutImageContent;
}

export type AboutIconName = "gem" | "compass" | "eye" | "heart";

export interface AboutValueContent {
  icon: AboutIconName;
  title: string;
  description: string;
}

const VALUE_PLACEHOLDER = "[توضیحات این ارزش را اینجا تکمیل می‌کنیم.]";

export const aboutContent = {
  seo: {
    title: "درباره Spiral Coffee",
    description: "با طرز فکر، اشتیاق و فلسفه‌ی پشت Spiral Coffee آشنا شوید.",
  },

  hero: {
    eyebrow: "درباره Spiral",
    title: "کمی بیشتر درباره ما",
    subtitle: "با طرز فکر، اشتیاق و فلسفه‌ی پشت Spiral Coffee آشنا شوید.",
    image: { label: "جایگاه تصویر اصلی" } satisfies AboutImageContent,
  },

  story: {
    title: "هر فنجان قهوه‌ی خوب، داستانی دارد",
    subtitle: "داستان پشت Spiral Coffee",
    body: "[اینجا باید داستان شکل‌گیری Spiral Coffee، دلیل شروع فعالیت و مسیری که برند طی کرده است را بنویسیم.]",
    image: { label: "جایگاه تصویر داستان ما" },
  } satisfies AboutSectionContent,

  philosophy: {
    title: "قهوه فقط یک نوشیدنی نیست",
    subtitle: "قهوه برای ما چه معنایی دارد",
    body: "[اینجا باید فلسفه برند درباره قهوه، تجربه نوشیدن آن و نگاهی که به کیفیت و انتخاب محصولات داریم را بنویسیم.]",
  } satisfies AboutTextSectionContent,

  approach: {
    title: "دقت در تک‌تک جزئیات",
    subtitle: "نگاه ما به قهوه",
    body: "[اینجا باید درباره رویکرد واقعی Spiral Coffee در انتخاب، آماده‌سازی، ارائه و معرفی محصولات توضیح بدهیم.]",
    image: { label: "جایگاه تصویر رویکرد ما" },
  } satisfies AboutSectionContent,

  values: {
    title: "آنچه برای ما مهم است",
    subtitle: "اصولی که پشت کار ما قرار دارد",
    items: [
      { icon: "gem", title: "کیفیت", description: VALUE_PLACEHOLDER },
      { icon: "compass", title: "اصالت", description: VALUE_PLACEHOLDER },
      { icon: "eye", title: "توجه به جزئیات", description: VALUE_PLACEHOLDER },
      { icon: "heart", title: "تجربه مشتری", description: VALUE_PLACEHOLDER },
    ] satisfies AboutValueContent[],
  },

  cta: {
    title: "قهوه‌ی محبوب بعدی‌تان را پیدا کنید",
    subtitle:
      "مجموعه‌ی ما را ببینید و قهوه‌ای را پیدا کنید که با سلیقه‌ی شما جور است.",
    label: "مشاهده‌ی قهوه‌های ما",
    /**
     * Shop / products route. Confirm this matches the storefront's real
     * products page route (the backend API exposes /products/).
     */
    href: "/products",
  },
};
