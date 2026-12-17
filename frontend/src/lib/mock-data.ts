import type {
  BlogPost,
  CartItem,
  Category,
  PaymentMethod,
  Product,
  ProductDetail,
  ProductListItem,
  ShippingMethod,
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

export const productDetails: ProductDetail[] = [
  {
    id: 1,
    name: "اتیوپی یرگاچف",
    slug: "ethiopia-yirgacheffe",
    category: { id: 1, name: "قهوه تخصصی", slug: "specialty-coffee" },
    short_description: "قهوه‌ی تک‌مبدأ از اتیوپی، مناسب دم‌آوری فیلتر.",
    description:
      "قهوه‌ی تک‌مبدأ اتیوپی که برای دم‌آوری فیلتر انتخاب شده است. وزن و نوع آسیاب را از بالای همین صفحه انتخاب کن.",
    story:
      "یرگاچف نام یک منطقه‌ی قهوه‌خیز در جنوب اتیوپی است. این معرفی نمونه است و جای توضیح واقعی محصول را می‌گیرد.",
    images: [
      {
        id: 11,
        image: "/images/hero.jpg",
        alt_text: "بسته‌ی قهوه‌ی اتیوپی یرگاچف",
        sort_order: 1,
      },
      {
        id: 12,
        image: "/images/story.jpg",
        alt_text: "قهوه‌ی آسیاب‌شده کنار ابزار دم‌آوری",
        sort_order: 2,
      },
    ],
    attributes: [
      { name: "مبدأ", slug: "origin", value: "اتیوپی" },
      { name: "فرآوری", slug: "process", value: "شسته" },
      { name: "درجه‌ی رست", slug: "roast", value: "روشن تا متوسط" },
      { name: "روش پیشنهادی", slug: "brew-method", value: "ورتز یا کمکس" },
    ],
    grinds: [
      { id: 4, name: "ورتز و فیلتر" },
      { id: 3, name: "فرنچ‌پرس" },
      { id: 5, name: "دانه کامل" },
    ],
    weights: [
      { id: 11, grams: 250, price: 520000, is_available: true },
      { id: 12, grams: 500, price: 988000, is_available: true },
      { id: 13, grams: 1000, price: 1872000, is_available: true },
    ],
    price_per_kg: 1872000,
    in_stock: true,
    created_at: "2026-11-20T09:00:00+03:30",
  },
  {
    id: 2,
    name: "کلمبیا هویلا",
    slug: "colombia-huila",
    category: { id: 1, name: "قهوه تخصصی", slug: "specialty-coffee" },
    short_description: "قهوه‌ی تک‌مبدأ از کلمبیا برای دم‌آوری روزمره.",
    description: "قهوه‌ی تک‌مبدأ کلمبیا برای دم‌آوری روزمره با روش‌های مختلف.",
    story: "این متن نمونه است و به‌جای داستان واقعی محصول قرار می‌گیرد.",
    images: [
      {
        id: 21,
        image: "/images/story.jpg",
        alt_text: "بسته‌ی قهوه‌ی کلمبیا هویلا",
        sort_order: 1,
      },
    ],
    attributes: [
      { name: "مبدأ", slug: "origin", value: "کلمبیا" },
      { name: "فرآوری", slug: "process", value: "شسته" },
      { name: "درجه‌ی رست", slug: "roast", value: "متوسط" },
    ],
    grinds: [
      { id: 1, name: "اسپرسو" },
      { id: 2, name: "موکاپات" },
      { id: 3, name: "فرنچ‌پرس" },
      { id: 4, name: "ورتز و فیلتر" },
      { id: 5, name: "دانه کامل" },
    ],
    weights: [
      { id: 21, grams: 250, price: 480000, is_available: true },
      { id: 22, grams: 500, price: 912000, is_available: true },
      { id: 23, grams: 1000, price: 1728000, is_available: false },
    ],
    price_per_kg: 1728000,
    in_stock: true,
    created_at: "2026-11-05T09:00:00+03:30",
  },
  {
    id: 3,
    name: "کنیا ای‌ای",
    slug: "kenya-aa",
    category: { id: 1, name: "قهوه تخصصی", slug: "specialty-coffee" },
    short_description: "قهوه‌ی تک‌مبدأ از کنیا با درجه‌بندی AA.",
    description: "قهوه‌ی تک‌مبدأ کنیا. این محصول فعلاً ناموجود است.",
    story: "داده‌ی نمایشی برای محصول ناموجود.",
    images: [
      {
        id: 31,
        image: "/images/hero.jpg",
        alt_text: "بسته‌ی قهوه‌ی کنیا ای‌ای",
        sort_order: 1,
      },
    ],
    attributes: [
      { name: "مبدأ", slug: "origin", value: "کنیا" },
      { name: "درجه‌بندی", slug: "grade", value: "AA" },
    ],
    grinds: [
      { id: 4, name: "ورتز و فیلتر" },
      { id: 3, name: "فرنچ‌پرس" },
      { id: 5, name: "دانه کامل" },
    ],
    weights: [
      { id: 31, grams: 250, price: 560000, is_available: false },
      { id: 32, grams: 500, price: 1064000, is_available: false },
    ],
    price_per_kg: 4256000,
    in_stock: false,
    created_at: "2026-10-22T09:00:00+03:30",
  },
  {
    id: 4,
    name: "گواتمالا آنتیگوا",
    slug: "guatemala-antigua",
    category: { id: 1, name: "قهوه تخصصی", slug: "specialty-coffee" },
    short_description: "قهوه‌ی تک‌مبدأ از منطقه‌ی آنتیگوا در گواتمالا.",
    description:
      "قهوه‌ی تک‌مبدأ گواتمالا. این محصول عمداً تصویر ندارد تا حالت جایگزین دیده شود.",
    story: "داده‌ی نمایشی.",
    images: [],
    attributes: [{ name: "مبدأ", slug: "origin", value: "گواتمالا" }],
    grinds: [
      { id: 1, name: "اسپرسو" },
      { id: 2, name: "موکاپات" },
      { id: 4, name: "ورتز و فیلتر" },
    ],
    weights: [
      { id: 41, grams: 250, price: 495000, is_available: true },
      { id: 42, grams: 500, price: 940000, is_available: true },
    ],
    price_per_kg: 3762000,
    in_stock: true,
    created_at: "2026-09-30T09:00:00+03:30",
  },
  {
    id: 5,
    name: "اسپرسو کلاسیک",
    slug: "classic-espresso",
    category: { id: 2, name: "اسپرسو", slug: "espresso" },
    short_description: "بلند مخصوص اسپرسو برای استفاده‌ی روزانه.",
    description: "بلند مخصوص اسپرسو. نوع آسیاب مناسب دستگاهت را انتخاب کن.",
    story: "این متن نمونه است.",
    images: [
      {
        id: 51,
        image: "/images/story.jpg",
        alt_text: "بسته‌ی اسپرسو کلاسیک",
        sort_order: 3,
      },
      {
        id: 52,
        image: "/images/hero.jpg",
        alt_text: "قهوه برای دستگاه اسپرسو",
        sort_order: 1,
      },
      {
        id: 53,
        image: "/images/story.jpg",
        alt_text: "دانه‌های قهوه",
        sort_order: 2,
      },
    ],
    attributes: [
      { name: "نوع", slug: "type", value: "بلند" },
      { name: "درجه‌ی رست", slug: "roast", value: "متوسط تا تیره" },
      { name: "روش پیشنهادی", slug: "brew-method", value: "دستگاه اسپرسو" },
    ],
    grinds: [
      { id: 1, name: "اسپرسو" },
      { id: 2, name: "موکاپات" },
      { id: 5, name: "دانه کامل" },
    ],
    weights: [
      { id: 51, grams: 250, price: 430000, is_available: true },
      { id: 52, grams: 500, price: 817000, is_available: true },
      { id: 53, grams: 1000, price: 1548000, is_available: true },
    ],
    price_per_kg: 1548000,
    in_stock: true,
    created_at: "2026-11-12T09:00:00+03:30",
  },
  {
    id: 6,
    name: "اسپرسو رست تیره",
    slug: "dark-roast-espresso",
    category: { id: 2, name: "اسپرسو", slug: "espresso" },
    short_description: "رست تیره برای دستگاه اسپرسو و موکاپات.",
    description:
      "رست تیره برای کسانی که دم‌آوری اسپرسو یا موکاپات را ترجیح می‌دهند.",
    story: "این متن نمونه است.",
    images: [
      {
        id: 61,
        image: "/images/hero.jpg",
        alt_text: "بسته‌ی اسپرسو رست تیره",
        sort_order: 1,
      },
    ],
    attributes: [
      { name: "درجه‌ی رست", slug: "roast", value: "تیره" },
      { name: "روش پیشنهادی", slug: "brew-method", value: "اسپرسو و موکاپات" },
    ],
    grinds: [
      { id: 1, name: "اسپرسو" },
      { id: 2, name: "موکاپات" },
    ],
    weights: [
      { id: 61, grams: 250, price: 410000, is_available: false },
      { id: 62, grams: 500, price: 779000, is_available: true },
      { id: 63, grams: 1000, price: 1476000, is_available: true },
    ],
    price_per_kg: 1476000,
    in_stock: true,
    created_at: "2026-10-10T09:00:00+03:30",
  },
  {
    id: 7,
    name: "اسپرسو برزیل سانتوس",
    slug: "brazil-santos-espresso",
    category: { id: 2, name: "اسپرسو", slug: "espresso" },
    short_description: "قهوه‌ی برزیلی برای دم‌آوری اسپرسو.",
    description: "قهوه‌ی برزیلی؛ فعلاً ناموجود.",
    story: "داده‌ی نمایشی.",
    images: [
      {
        id: 71,
        image: "/images/story.jpg",
        alt_text: "بسته‌ی اسپرسو برزیل",
        sort_order: 1,
      },
    ],
    attributes: [{ name: "مبدأ", slug: "origin", value: "برزیل" }],
    grinds: [
      { id: 1, name: "اسپرسو" },
      { id: 2, name: "موکاپات" },
      { id: 5, name: "دانه کامل" },
    ],
    weights: [
      { id: 71, grams: 250, price: 445000, is_available: false },
      { id: 72, grams: 500, price: 846000, is_available: false },
    ],
    price_per_kg: 3382000,
    in_stock: false,
    created_at: "2026-08-18T09:00:00+03:30",
  },
  {
    id: 8,
    name: "اسپرسو هاوس",
    slug: "house-espresso",
    category: { id: 2, name: "اسپرسو", slug: "espresso" },
    short_description: "ترکیب خانگی اسپیرال برای اسپرسو.",
    description:
      "ترکیب خانگی اسپیرال. این محصول فقط به‌صورت دانه کامل عرضه می‌شود، پس انتخاب آسیاب ندارد.",
    story: "این متن نمونه است.",
    images: [
      {
        id: 81,
        image: "/images/hero.jpg",
        alt_text: "بسته‌ی اسپرسو هاوس",
        sort_order: 1,
      },
    ],
    attributes: [
      { name: "نوع", slug: "type", value: "بلند" },
      { name: "عرضه", slug: "supply", value: "فقط دانه کامل" },
    ],
    grinds: [],
    weights: [
      { id: 81, grams: 250, price: 420000, is_available: true },
      { id: 82, grams: 500, price: 798000, is_available: true },
    ],
    price_per_kg: 3192000,
    in_stock: true,
    created_at: "2026-07-25T09:00:00+03:30",
  },
  {
    id: 9,
    name: "فیلتر اتیوپی گدئو",
    slug: "ethiopia-gedeo-filter",
    category: { id: 3, name: "قهوه فیلتر", slug: "filter-coffee" },
    short_description: "قهوه‌ی اتیوپی برای ورتز و کمکس.",
    description: "قهوه‌ی اتیوپی برای دم‌آوری فیلتر.",
    story: "این متن نمونه است.",
    images: [
      {
        id: 91,
        image: "/images/hero.jpg",
        alt_text: "بسته‌ی فیلتر اتیوپی گدئو",
        sort_order: 1,
      },
      {
        id: 92,
        image: "/images/story.jpg",
        alt_text: "دم‌آوری فیلتر",
        sort_order: 2,
      },
    ],
    attributes: [
      { name: "مبدأ", slug: "origin", value: "اتیوپی" },
      { name: "فرآوری", slug: "process", value: "طبیعی" },
      { name: "روش پیشنهادی", slug: "brew-method", value: "ورتز یا کمکس" },
    ],
    grinds: [
      { id: 3, name: "فرنچ‌پرس" },
      { id: 4, name: "ورتز و فیلتر" },
      { id: 5, name: "دانه کامل" },
    ],
    weights: [
      { id: 91, grams: 250, price: 540000, is_available: true },
      { id: 92, grams: 500, price: 1026000, is_available: true },
      { id: 93, grams: 1000, price: 1944000, is_available: true },
    ],
    price_per_kg: 1944000,
    in_stock: true,
    created_at: "2026-11-26T09:00:00+03:30",
  },
  {
    id: 10,
    name: "فیلتر کلمبیا نارینیو",
    slug: "colombia-narino-filter",
    category: { id: 3, name: "قهوه فیلتر", slug: "filter-coffee" },
    short_description: "قهوه‌ی کلمبیایی برای اروپرس و فرنچ‌پرس.",
    description: "قهوه‌ی کلمبیایی برای اروپرس و فرنچ‌پرس.",
    story: "این متن نمونه است.",
    images: [
      {
        id: 101,
        image: "/images/story.jpg",
        alt_text: "بسته‌ی فیلتر کلمبیا",
        sort_order: 1,
      },
    ],
    attributes: [
      { name: "مبدأ", slug: "origin", value: "کلمبیا" },
      { name: "روش پیشنهادی", slug: "brew-method", value: "اروپرس و فرنچ‌پرس" },
    ],
    grinds: [
      { id: 3, name: "فرنچ‌پرس" },
      { id: 4, name: "ورتز و فیلتر" },
      { id: 5, name: "دانه کامل" },
    ],
    weights: [
      { id: 101, grams: 250, price: 505000, is_available: true },
      { id: 102, grams: 500, price: 960000, is_available: true },
      { id: 103, grams: 1000, price: 1818000, is_available: true },
    ],
    price_per_kg: 1818000,
    in_stock: true,
    created_at: "2026-09-14T09:00:00+03:30",
  },
  {
    id: 11,
    name: "فیلتر روانداوی",
    slug: "rwanda-filter",
    category: { id: 3, name: "قهوه فیلتر", slug: "filter-coffee" },
    short_description: "قهوه‌ی تک‌مبدأ از رواندا برای دم‌آوری فیلتر.",
    description: "قهوه‌ی رواندا؛ فعلاً ناموجود.",
    story: "داده‌ی نمایشی.",
    images: [
      {
        id: 111,
        image: "/images/hero.jpg",
        alt_text: "بسته‌ی فیلتر رواندا",
        sort_order: 1,
      },
    ],
    attributes: [{ name: "مبدأ", slug: "origin", value: "رواندا" }],
    grinds: [
      { id: 3, name: "فرنچ‌پرس" },
      { id: 4, name: "ورتز و فیلتر" },
    ],
    weights: [
      { id: 111, grams: 250, price: 515000, is_available: false },
      { id: 112, grams: 500, price: 978000, is_available: false },
    ],
    price_per_kg: 3914000,
    in_stock: false,
    created_at: "2026-06-30T09:00:00+03:30",
  },
  {
    id: 12,
    name: "بلند صبحانه",
    slug: "breakfast-blend",
    category: { id: 4, name: "بلندها", slug: "coffee-blends" },
    short_description: "ترکیبی متعادل برای دم‌آوری صبح‌ها.",
    description:
      "ترکیبی متعادل برای دم‌آوری صبح‌ها. این محصول عمداً ویژگی ثبت‌شده ندارد، پس تب ویژگی‌ها پنهان می‌شود.",
    story: "این متن نمونه است.",
    images: [
      {
        id: 121,
        image: "/images/story.jpg",
        alt_text: "بسته‌ی بلند صبحانه",
        sort_order: 1,
      },
    ],
    attributes: [],
    grinds: [
      { id: 2, name: "موکاپات" },
      { id: 3, name: "فرنچ‌پرس" },
      { id: 4, name: "ورتز و فیلتر" },
    ],
    weights: [
      { id: 121, grams: 250, price: 390000, is_available: true },
      { id: 122, grams: 500, price: 741000, is_available: true },
      { id: 123, grams: 1000, price: 1404000, is_available: true },
    ],
    price_per_kg: 1404000,
    in_stock: true,
    created_at: "2026-10-28T09:00:00+03:30",
  },
  {
    id: 13,
    name: "بلند شب",
    slug: "evening-blend",
    category: { id: 4, name: "بلندها", slug: "coffee-blends" },
    short_description: "ترکیبی ملایم برای فرنچ‌پرس و موکاپات.",
    description:
      "ترکیبی ملایم برای فرنچ‌پرس و موکاپات. این محصول داستان ندارد، پس تب داستان پنهان می‌شود.",
    story: "",
    images: [],
    attributes: [{ name: "نوع", slug: "type", value: "بلند" }],
    grinds: [
      { id: 2, name: "موکاپات" },
      { id: 3, name: "فرنچ‌پرس" },
    ],
    weights: [
      { id: 131, grams: 250, price: 385000, is_available: true },
      { id: 132, grams: 500, price: 732000, is_available: true },
    ],
    price_per_kg: 2926000,
    in_stock: true,
    created_at: "2026-08-05T09:00:00+03:30",
  },
  {
    id: 14,
    name: "بلند سه‌مبدأ",
    slug: "three-origin-blend",
    category: { id: 4, name: "بلندها", slug: "coffee-blends" },
    short_description: "ترکیب سه قهوه از مبدأهای مختلف.",
    description: "ترکیب سه قهوه از مبدأهای مختلف.",
    story: "این متن نمونه است.",
    images: [
      {
        id: 141,
        image: "/images/hero.jpg",
        alt_text: "بسته‌ی بلند سه‌مبدأ",
        sort_order: 1,
      },
      {
        id: 142,
        image: "/images/story.jpg",
        alt_text: "سه نوع دانه‌ی قهوه",
        sort_order: 2,
      },
    ],
    attributes: [
      { name: "نوع", slug: "type", value: "بلند" },
      { name: "تعداد مبدأ", slug: "origins", value: "سه" },
    ],
    grinds: [
      { id: 1, name: "اسپرسو" },
      { id: 2, name: "موکاپات" },
      { id: 3, name: "فرنچ‌پرس" },
      { id: 4, name: "ورتز و فیلتر" },
      { id: 5, name: "دانه کامل" },
    ],
    weights: [
      { id: 141, grams: 250, price: 455000, is_available: true },
      { id: 142, grams: 500, price: 864000, is_available: true },
      { id: 143, grams: 1000, price: 1638000, is_available: true },
    ],
    price_per_kg: 1638000,
    in_stock: true,
    created_at: "2026-05-17T09:00:00+03:30",
  },
];

// export const mockCartItems: CartItem[] = [
//   {
//     id: "ethiopia-guji-340-whole",
//     productId: 1,
//     name: "اتیوپی گوجی",
//     origin: "Ethiopia · Guji",
//     category: "قهوه تخصصی",
//     image: "/images/landing/coffee pack.jpeg",
//     weight: "۳۴۰ گرم",
//     grind: "دانه کامل",
//     unitPrice: 485000,
//     quantity: 1,
//   },
//   {
//     id: "colombia-huila-250-filter",
//     productId: 2,
//     name: "کلمبیا هویلا",
//     origin: "Colombia · Huila",
//     category: "قهوه دمی",
//     image: "/images/landing/coffee pack.jpeg",
//     weight: "۲۵۰ گرم",
//     grind: "مناسب V60",
//     unitPrice: 395000,
//     quantity: 2,
//   },
//   {
//     id: "house-blend-500-espresso",
//     productId: 3,
//     name: "اسپیرال هاوس بلند",
//     origin: "House Blend",
//     category: "ترکیب اختصاصی",
//     image: "/images/landing/coffee pack.jpeg",
//     weight: "۵۰۰ گرم",
//     grind: null,
//     unitPrice: 620000,
//     quantity: 1,
//   },
// ];

export const initialCartItems: CartItem[] = [
  {
    id: 1,
    product_slug: "ethiopia-yirgacheffe",
    weight_id: 12,
    grind_id: 4,
    quantity: 2,
  }, // ۵۰۰ گرم، ورتز و فیلتر
  {
    id: 2,
    product_slug: "house-espresso",
    weight_id: 81,
    grind_id: null,
    quantity: 1,
  }, // ۲۵۰ گرم، بدون آسیاب
  {
    id: 3,
    product_slug: "classic-espresso",
    weight_id: 53,
    grind_id: 1,
    quantity: 1,
  }, // ۱ کیلوگرم، اسپرسو
  {
    id: 4,
    product_slug: "three-origin-blend",
    weight_id: 142,
    grind_id: 2,
    quantity: 1,
  }, // ۵۰۰ گرم، موکاپات
];

export const shippingMethods: ShippingMethod[] = [
  {
    id: "standard",
    title: "ارسال استاندارد",
    description:
      "هزینه و زمان ارسال پس از نهایی شدن اطلاعات سفارش مشخص می‌شود.",
  },
];

export const paymentMethods: PaymentMethod[] = [
  {
    id: "online",
    title: "پرداخت آنلاین",
    description: "پرداخت از طریق درگاه اینترنتی. این بخش هنوز فعال نیست.",
  },
];
