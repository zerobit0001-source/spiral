import type {
  BlogPost,
  Category,
  ProductDetail,
  ProductListItem,
} from "@/types";

/* =========================================
   Mock Categories
========================================= */

export const mockCategories = [
  {
    id: 1,
    name: "قهوه اسپرسو",
    slug: "espresso-coffee",
    description: "قهوه‌های مناسب تهیه اسپرسو و نوشیدنی‌های بر پایه آن.",
    image: null,
  },
  {
    id: 2,
    name: "قهوه دمی",
    slug: "filter-coffee",
    description: "قهوه‌های مناسب روش‌های دم‌آوری دستی و فیلتری.",
    image: null,
  },
  {
    id: 3,
    name: "قهوه ترکیبی",
    slug: "coffee-blends",
    description: "ترکیبی متعادل از دانه‌های قهوه با پروفایل طعمی متفاوت.",
    image: null,
  },
  {
    id: 4,
    name: "قهوه تک‌خاستگاه",
    slug: "single-origin",
    description: "قهوه‌هایی با خاستگاه مشخص و ویژگی‌های طعمی منحصربه‌فرد.",
    image: null,
  },
] satisfies Category[];

/* =========================================
   Mock Product List
========================================= */

export const mockProducts = [
  {
    id: 1,
    name: "اتیوپی یرگاچف",
    slug: "ethiopia-yirgacheffe",
    category: {
      id: 2,
      name: "قهوه دمی",
      slug: "filter-coffee",
    },
    short_description: "قهوه‌ای با نت‌های یاس، لیمو و عسل.",
    primary_image: null,
    min_price: 525000,
    in_stock: true,
  },
  {
    id: 2,
    name: "کلمبیا سوپریمو",
    slug: "colombia-supremo",
    category: {
      id: 1,
      name: "قهوه اسپرسو",
      slug: "espresso-coffee",
    },
    short_description: "طعم متعادل با نت‌های شکلات و کارامل.",
    primary_image: null,
    min_price: 480000,
    in_stock: true,
  },
  {
    id: 3,
    name: "برزیل سانتوس",
    slug: "brazil-santos",
    category: {
      id: 3,
      name: "قهوه ترکیبی",
      slug: "coffee-blends",
    },
    short_description: "قهوه‌ای با بدنه مناسب و طعم آجیلی.",
    primary_image: null,
    min_price: 390000,
    in_stock: false,
  },
] satisfies ProductListItem[];

/* =========================================
   Mock Product Detail
========================================= */

export const mockProductDetail = {
  id: 1,
  name: "اتیوپی یرگاچف",
  slug: "ethiopia-yirgacheffe",
  category: {
    id: 2,
    name: "قهوه دمی",
    slug: "filter-coffee",
  },
  short_description: "قهوه‌ای با نت‌های یاس، لیمو و عسل.",
  description: "قهوه اتیوپی یرگاچف با عطر گل‌دار و اسیدیته درخشان.",
  story: "این قهوه از خاستگاه یرگاچف در اتیوپی تهیه شده است.",
  images: [
    {
      id: 1,
      image: "/images/products/ethiopia-1.jpg",
      alt_text: "قهوه اتیوپی یرگاچف",
      sort_order: 0,
    },
  ],
  attributes: [
    {
      name: "خاستگاه",
      slug: "origin",
      value: "اتیوپی",
    },
    {
      name: "فرآوری",
      slug: "process",
      value: "شسته",
    },
    {
      name: "نت‌های طعمی",
      slug: "flavor-notes",
      value: "یاس، لیمو، عسل",
    },
  ],
  grinds: [
    { id: 1, name: "اسپرسو" },
    { id: 2, name: "موکاپات" },
    { id: 3, name: "دانه کامل" },
  ],
  weights: [
    {
      id: 1,
      grams: 250,
      price: 525000,
      is_available: true,
    },
    {
      id: 2,
      grams: 500,
      price: 1050000,
      is_available: true,
    },
    {
      id: 3,
      grams: 1000,
      price: 2000000,
      is_available: false,
    },
  ],
  price_per_kg: 2000000,
  in_stock: true,
  created_at: "2026-12-07T10:15:30.123456+03:30",
} satisfies ProductDetail;

import type { ProductListItem } from "@/types";

export const mockFeaturedProducts = [
  {
    id: 1,
    name: "قهوه اتیوپی یرگاچف",
    slug: "ethiopia-yirgacheffe",
    category: {
      id: 1,
      name: "قهوه تک‌خاستگاه",
      slug: "single-origin",
    },
    short_description:
      "با عطر گلی، طعم مرکبات و اسیدیته دلنشین؛ انتخابی برای تجربه طعم متفاوت قهوه.",
    image: null,
    min_price: 485000,
    in_stock: true,
  },
  {
    id: 2,
    name: "قهوه کلمبیا سوپریمو",
    slug: "colombia-supremo",
    category: {
      id: 1,
      name: "قهوه تک‌خاستگاه",
      slug: "single-origin",
    },
    short_description:
      "قهوه‌ای متعادل با نت‌های شکلاتی، کاراملی و اسیدیته ملایم.",
    image: null,
    min_price: 420000,
    in_stock: true,
  },
  {
    id: 3,
    name: "اسپرسو بلِند اسپیرال",
    slug: "spiral-espresso-blend",
    category: {
      id: 2,
      name: "ترکیبی",
      slug: "blends",
    },
    short_description:
      "ترکیبی اختصاصی با بادی بالا، کرمای مناسب و طعمی ماندگار.",
    image: null,
    min_price: 365000,
    in_stock: true,
  },
  {
    id: 4,
    name: "قهوه برزیل سانتوس",
    slug: "brazil-santos",
    category: {
      id: 1,
      name: "قهوه تک‌خاستگاه",
      slug: "single-origin",
    },
    short_description:
      "با طعم آجیلی، شیرینی طبیعی و تلخی متعادل؛ مناسب مصرف روزانه.",
    image: null,
    min_price: 395000,
    in_stock: false,
  },
] satisfies ProductListItem[];

export const latestBlogPosts: BlogPost[] = [
  {
    id: 1,
    title: "راهنمای دم‌آوری قهوه با اروپرس برای شروع",
    slug: "راهنمای-دم-آوری-با-اروپرس",
    excerpt:
      "با چند مرحله‌ی ساده و یک نسبت پایه‌ی قهوه به آب، اولین دم‌آوری اروپرس‌ات را شروع کن و ببین هر تغییر کوچک چه تأثیری روی طعم دارد.",
    cover_image: "/images/blog/aeropress.jpg",
    category: "دم‌آوری",
    published_at: "2026-11-28T09:00:00+03:30",
    reading_time: 6,
  },
  {
    id: 2,
    title: "عربیکا و روبوستا چه تفاوتی دارند؟",
    slug: "تفاوت-عربیکا-و-روبوستا",
    excerpt:
      "دو گونه‌ی اصلی قهوه از نظر طعم، بدنه و کافئین تفاوت‌هایی دارند. این مقدمه کمک می‌کند هنگام انتخاب قهوه بدانی دنبال چه چیزی هستی.",
    cover_image: "/images/blog/beans.jpg",
    category: "آشنایی با قهوه",
    published_at: "2026-11-14T09:00:00+03:30",
    reading_time: 5,
  },
  {
    id: 3,
    title: "درجه‌ی آسیاب مناسب هر روش دم‌آوری",
    slug: "درجه-آسیاب-مناسب-هر-روش-دم-آوری",
    excerpt:
      "از اسپرسو تا فرنچ‌پرس، هر روش دم‌آوری به درجه‌ی آسیاب متفاوتی نیاز دارد. با اصول کلی انتخاب آسیاب آشنا شو تا دم‌آوری بهتری داشته باشی.",
    cover_image: "/images/blog/grind.jpg",
    category: "آموزش",
    published_at: "2026-10-30T09:00:00+03:30",
    reading_time: 7,
  },
];

export const getLatestBlogPosts = (limit = 3) =>
  latestBlogPosts.slice(0, limit);

