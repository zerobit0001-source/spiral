import type {
  BlogPost,
  Category,
  Product,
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

export const shopCategories: Category[] = [
  {
    id: 1,
    name: "قهوه تخصصی",
    slug: "specialty-coffee",
    description:
      "قهوه‌ی تخصصی به قهوه‌هایی گفته می‌شود که با دقت بیشتری انتخاب و برشته می‌شوند و طعم هر مبدأ در آن‌ها بهتر دیده می‌شود. در این دسته قهوه‌هایی از مبدأهای مختلف را کنار هم می‌بینی تا طعم‌های متفاوت را امتحان کنی.\n\nاگر تازه شروع کرده‌ای، یک بسته‌ی کوچک بردار و با روش دم‌آوری آشنایت امتحانش کن؛ می‌توانی وزن و آسیاب را در صفحه‌ی هر محصول انتخاب کنی.",
    image: null,
  },
  {
    id: 2,
    name: "اسپرسو",
    slug: "espresso",
    description:
      "قهوه‌های این دسته برای دم‌آوری با دستگاه اسپرسو یا موکاپات انتخاب شده‌اند. برای اسپرسو معمولاً آسیاب ریزتری لازم است و درجه‌ی آسیاب روی نتیجه‌ی نهایی اثر زیادی دارد.",
    image: null,
  },
  {
    id: 3,
    name: "قهوه فیلتر",
    slug: "filter-coffee",
    description:
      "قهوه‌های فیلتر برای روش‌هایی مثل ورتز، کمکس، اروپرس و فرنچ‌پرس مناسب‌اند. در این روش‌ها آسیاب متوسط‌تر است و جزئیات طعم بیشتر به چشم می‌آید.",
    image: null,
  },
  {
    id: 4,
    name: "بلندها",
    slug: "coffee-blends",
    description:
      "بلندها از ترکیب چند قهوه ساخته می‌شوند تا طعمی متعادل و آشنا داشته باشند. اگر دنبال انتخابی ساده برای هر روز هستی، از این دسته شروع کن.",
    image: null,
  },
];

export const getShopCategoryBySlug = (slug: string) =>
  shopCategories.find((c) => c.slug === slug);

const cat = (id: number) => {
  const { name, slug } = shopCategories.find((c) => c.id === id)!;
  return { id, name, slug };
};

export const shopProducts: Product[] = [
  {
    id: 1,
    name: "اتیوپی یرگاچف",
    slug: "ethiopia-yirgacheffe",
    category: cat(1),
    short_description: "قهوه‌ی تک‌مبدأ از اتیوپی، مناسب دم‌آوری فیلتر.",
    primary_image: "/images/hero.jpg",
    min_price: 520000,
    in_stock: true,
    created_at: "2026-11-20T09:00:00+03:30",
  },
  {
    id: 2,
    name: "کلمبیا هویلا",
    slug: "colombia-huila",
    category: cat(1),
    short_description: "قهوه‌ی تک‌مبدأ از کلمبیا برای دم‌آوری روزمره.",
    primary_image: "/images/story.jpg",
    min_price: 480000,
    in_stock: true,
    created_at: "2026-11-05T09:00:00+03:30",
  },
  {
    id: 3,
    name: "کنیا ای‌ای",
    slug: "kenya-aa",
    category: cat(1),
    short_description: "قهوه‌ی تک‌مبدأ از کنیا با درجه‌بندی AA.",
    primary_image: "/images/hero.jpg",
    min_price: 560000,
    in_stock: false,
    created_at: "2026-10-22T09:00:00+03:30",
  },
  {
    id: 4,
    name: "گواتمالا آنتیگوا",
    slug: "guatemala-antigua",
    category: cat(1),
    short_description: "قهوه‌ی تک‌مبدأ از منطقه‌ی آنتیگوا در گواتمالا.",
    primary_image: null,
    min_price: 495000,
    in_stock: true,
    created_at: "2026-09-30T09:00:00+03:30",
  },
  {
    id: 5,
    name: "اسپرسو کلاسیک",
    slug: "classic-espresso",
    category: cat(2),
    short_description: "بلند مخصوص اسپرسو برای استفاده‌ی روزانه.",
    primary_image: "/images/story.jpg",
    min_price: 430000,
    in_stock: true,
    created_at: "2026-11-12T09:00:00+03:30",
  },
  {
    id: 6,
    name: "اسپرسو رست تیره",
    slug: "dark-roast-espresso",
    category: cat(2),
    short_description: "رست تیره برای دستگاه اسپرسو و موکاپات.",
    primary_image: "/images/hero.jpg",
    min_price: 410000,
    in_stock: true,
    created_at: "2026-10-10T09:00:00+03:30",
  },
  {
    id: 7,
    name: "اسپرسو برزیل سانتوس",
    slug: "brazil-santos-espresso",
    category: cat(2),
    short_description: "قهوه‌ی برزیلی برای دم‌آوری اسپرسو.",
    primary_image: "/images/story.jpg",
    min_price: 445000,
    in_stock: false,
    created_at: "2026-08-18T09:00:00+03:30",
  },
  {
    id: 8,
    name: "اسپرسو هاوس",
    slug: "house-espresso",
    category: cat(2),
    short_description: "ترکیب خانگی اسپیرال برای اسپرسو.",
    primary_image: null,
    min_price: 420000,
    in_stock: true,
    created_at: "2026-07-25T09:00:00+03:30",
  },
  {
    id: 9,
    name: "فیلتر اتیوپی گدئو",
    slug: "ethiopia-gedeo-filter",
    category: cat(3),
    short_description: "قهوه‌ی اتیوپی برای ورتز و کمکس.",
    primary_image: "/images/hero.jpg",
    min_price: 540000,
    in_stock: true,
    created_at: "2026-11-26T09:00:00+03:30",
  },
  {
    id: 10,
    name: "فیلتر کلمبیا نارینیو",
    slug: "colombia-narino-filter",
    category: cat(3),
    short_description: "قهوه‌ی کلمبیایی برای اروپرس و فرنچ‌پرس.",
    primary_image: "/images/story.jpg",
    min_price: 505000,
    in_stock: true,
    created_at: "2026-09-14T09:00:00+03:30",
  },
  {
    id: 11,
    name: "فیلتر روانداوی",
    slug: "rwanda-filter",
    category: cat(3),
    short_description: "قهوه‌ی تک‌مبدأ از رواندا برای دم‌آوری فیلتر.",
    primary_image: "/images/hero.jpg",
    min_price: 515000,
    in_stock: false,
    created_at: "2026-06-30T09:00:00+03:30",
  },
  {
    id: 12,
    name: "بلند صبحانه",
    slug: "breakfast-blend",
    category: cat(4),
    short_description: "ترکیبی متعادل برای دم‌آوری صبح‌ها.",
    primary_image: "/images/story.jpg",
    min_price: 390000,
    in_stock: true,
    created_at: "2026-10-28T09:00:00+03:30",
  },
  {
    id: 13,
    name: "بلند شب",
    slug: "evening-blend",
    category: cat(4),
    short_description: "ترکیبی ملایم برای فرنچ‌پرس و موکاپات.",
    primary_image: null,
    min_price: 385000,
    in_stock: true,
    created_at: "2026-08-05T09:00:00+03:30",
  },
  {
    id: 14,
    name: "بلند سه‌مبدأ",
    slug: "three-origin-blend",
    category: cat(4),
    short_description: "ترکیب سه قهوه از مبدأهای مختلف.",
    primary_image: "/images/hero.jpg",
    min_price: 455000,
    in_stock: true,
    created_at: "2026-05-17T09:00:00+03:30",
  },
];
