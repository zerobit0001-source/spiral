/**
 * FAQ page content — single source of truth for all page-specific copy.
 *
 * Answers wrapped in [ ... ] with `isPlaceholder: true` are TODOs for business
 * policies that must be supplied (shipping, payment, returns, ...). To complete
 * one: replace `answer` with the real text and set `isPlaceholder: false`.
 *
 * The non-placeholder answers only describe how the website itself works
 * (product pages, account login, saved addresses) per the current API
 * blueprint — re-check them if those flows change.
 */

export type FaqCategoryId =
  | "products"
  | "ordering"
  | "payment"
  | "shipping"
  | "account"
  | "support";

export type FaqIconName =
  | "coffee"
  | "shopping-bag"
  | "credit-card"
  | "truck"
  | "user"
  | "life-buoy";

export interface FaqCategory {
  id: FaqCategoryId;
  label: string;
  icon: FaqIconName;
}

export interface FaqItem {
  id: string;
  category: FaqCategoryId;
  question: string;
  answer: string;
  isPlaceholder: boolean;
}

const categories: FaqCategory[] = [
  { id: "products", label: "محصولات و قهوه", icon: "coffee" },
  { id: "ordering", label: "ثبت و پیگیری سفارش", icon: "shopping-bag" },
  { id: "payment", label: "پرداخت", icon: "credit-card" },
  { id: "shipping", label: "ارسال و تحویل", icon: "truck" },
  { id: "account", label: "حساب کاربری", icon: "user" },
  { id: "support", label: "مرجوعی و پشتیبانی", icon: "life-buoy" },
];

const items: FaqItem[] = [
  // ── محصولات و قهوه ─────────────────────────────────────────────
  {
    id: "products-weights",
    category: "products",
    question: "چه وزن‌هایی برای خرید قهوه وجود دارد؟",
    answer:
      "وزن‌های قابل خرید برای هر محصول در صفحه‌ی همان محصول نمایش داده می‌شود و ممکن است از یک محصول به محصول دیگر متفاوت باشد. قیمت هر وزن هم همان‌جا، کنار آن دیده می‌شود.",
    isPlaceholder: false,
  },
  {
    id: "products-grind",
    category: "products",
    question: "آسیاب مناسب قهوه‌ام را چطور انتخاب کنم؟",
    answer:
      "اگر برای محصول گزینه‌ی آسیاب تعریف شده باشد، هنگام خرید باید یکی از گزینه‌ها را انتخاب کنید و این گزینه‌ها برای هر محصول می‌تواند متفاوت باشد. معمولاً آسیاب را بر اساس روش دم‌آوری انتخاب می‌کنند؛ اگر مطمئن نیستید، قبل از خرید از بخش پشتیبانی بپرسید.",
    isPlaceholder: false,
  },
  {
    id: "products-details",
    category: "products",
    question: "مشخصات هر قهوه، مثل منشأ و طعم، را کجا ببینم؟",
    answer:
      "در صفحه‌ی هر محصول، علاوه بر داستان و معرفی قهوه، مشخصات تخصصی آن هم نمایش داده می‌شود. این مشخصات برای هر قهوه می‌تواند متفاوت باشد.",
    isPlaceholder: false,
  },
  {
    id: "products-storage",
    category: "products",
    question: "قهوه را چطور نگهداری کنم؟",
    answer: "[اینجا باید توصیه‌های نگهداری قهوه را وارد کنیم.]",
    isPlaceholder: true,
  },

  // ── ثبت و پیگیری سفارش ─────────────────────────────────────────
  {
    id: "ordering-how",
    category: "ordering",
    question: "چطور سفارش بدهم؟",
    answer:
      "صفحه‌ی محصول را باز کنید، وزن (و در صورت وجود، آسیاب) را انتخاب کنید و محصول را به سبد خرید اضافه کنید. سپس اطلاعات ارسال را وارد کنید و پرداخت را انجام دهید.",
    isPlaceholder: false,
  },
  {
    id: "ordering-history",
    category: "ordering",
    question: "سفارش‌های قبلی‌ام را کجا ببینم؟",
    answer: "[اینجا باید محل مشاهده‌ی سفارش‌های قبلی را وارد کنیم.]",
    isPlaceholder: true,
  },
  {
    id: "ordering-tracking",
    category: "ordering",
    question: "سفارشم را چطور پیگیری کنم؟",
    answer: "[اینجا باید روش پیگیری سفارش را وارد کنیم.]",
    isPlaceholder: true,
  },
  {
    id: "ordering-cancel",
    category: "ordering",
    question: "آیا می‌توانم سفارشم را لغو یا ویرایش کنم؟",
    answer: "[اینجا باید شرایط لغو و ویرایش سفارش را وارد کنیم.]",
    isPlaceholder: true,
  },

  // ── پرداخت ────────────────────────────────────────────────────
  {
    id: "payment-methods",
    category: "payment",
    question: "چه روش‌های پرداختی وجود دارد؟",
    answer: "[اینجا باید روش‌های پرداخت فروشگاه را وارد کنیم.]",
    isPlaceholder: true,
  },
  {
    id: "payment-failed",
    category: "payment",
    question: "اگر پرداخت ناموفق بود چه کنم؟",
    answer: "[اینجا باید راهنمای پرداخت ناموفق را وارد کنیم.]",
    isPlaceholder: true,
  },
  {
    id: "payment-total",
    category: "payment",
    question: "مبلغ نهایی سفارش چگونه محاسبه می‌شود؟",
    answer: "[اینجا باید توضیح مبلغ نهایی و هزینه‌های سفارش را وارد کنیم.]",
    isPlaceholder: true,
  },

  // ── ارسال و تحویل ─────────────────────────────────────────────
  {
    id: "shipping-terms",
    category: "shipping",
    question: "شرایط ارسال سفارش چیست؟",
    answer: "[اینجا باید شرایط ارسال سفارش را وارد کنیم.]",
    isPlaceholder: true,
  },
  {
    id: "shipping-areas",
    category: "shipping",
    question: "سفارش‌ها به کدام شهرها ارسال می‌شود؟",
    answer: "[اینجا باید شهرها و مناطق تحت پوشش ارسال را وارد کنیم.]",
    isPlaceholder: true,
  },
  {
    id: "shipping-time",
    category: "shipping",
    question: "ارسال سفارش چقدر طول می‌کشد؟",
    answer: "[اینجا باید زمان ارسال و تحویل سفارش را وارد کنیم.]",
    isPlaceholder: true,
  },
  {
    id: "shipping-cost",
    category: "shipping",
    question: "هزینه ارسال چقدر است؟",
    answer: "[اینجا باید هزینه و روش‌های ارسال را وارد کنیم.]",
    isPlaceholder: true,
  },

  // ── حساب کاربری ───────────────────────────────────────────────
  {
    id: "account-login",
    category: "account",
    question: "چطور ثبت‌نام کنم یا وارد حسابم شوم؟",
    answer:
      "ورود و ثبت‌نام یکی هستند: شماره موبایل خود را وارد کنید و کد تأیید پیامکی را بزنید. اگر قبلاً ثبت‌نام نکرده باشید، حساب شما به‌طور خودکار ساخته می‌شود.",
    isPlaceholder: false,
  },
  {
    id: "account-password",
    category: "account",
    question: "آیا حتماً باید رمز عبور داشته باشم؟",
    answer:
      "نه. می‌توانید فقط با کد تأیید پیامکی وارد شوید. اگر خواستید، بعداً از بخش حساب کاربری رمز عبور تعیین کنید و با آن هم وارد شوید.",
    isPlaceholder: false,
  },
  {
    id: "account-forgot",
    category: "account",
    question: "رمز عبورم را فراموش کرده‌ام، چه کنم؟",
    answer:
      "شماره موبایل خود را وارد کنید تا کد تأیید پیامکی برایتان ارسال شود، سپس همراه کد، رمز عبور جدیدتان را ثبت کنید. بعد از تغییر رمز، لازم است در دستگاه‌های دیگر دوباره وارد شوید.",
    isPlaceholder: false,
  },
  {
    id: "account-sms",
    category: "account",
    question: "کد تأیید پیامکی به دستم نرسید، چه کنم؟",
    answer:
      "کد تأیید مدت کوتاهی اعتبار دارد. اگر نرسید، پس از پایان زمان انتظاری که روی صفحه نشان داده می‌شود می‌توانید دوباره درخواست کد بدهید.",
    isPlaceholder: false,
  },
  {
    id: "account-addresses",
    category: "account",
    question: "آدرس‌های خودم را چطور مدیریت کنم؟",
    answer:
      "در حساب کاربری می‌توانید آدرس جدید اضافه کنید، آدرس‌ها را ویرایش یا حذف کنید و یکی را به‌عنوان آدرس پیش‌فرض انتخاب کنید.",
    isPlaceholder: false,
  },

  // ── مرجوعی و پشتیبانی ─────────────────────────────────────────
  {
    id: "support-returns",
    category: "support",
    question: "شرایط مرجوعی کالا چیست؟",
    answer: "[اینجا باید قوانین بازگشت کالا را وارد کنیم.]",
    isPlaceholder: true,
  },
  {
    id: "support-damaged",
    category: "support",
    question: "اگر سفارشم آسیب‌دیده یا اشتباه بود چه کنم؟",
    answer: "[اینجا باید روش گزارش مشکل سفارش را وارد کنیم.]",
    isPlaceholder: true,
  },
  {
    id: "support-contact",
    category: "support",
    question: "چطور با پشتیبانی در تماس باشم؟",
    answer:
      "از صفحه‌ی «تماس با ما» می‌توانید راه‌های ارتباطی را ببینید یا پیامتان را برایمان بنویسید.",
    isPlaceholder: false,
  },
];

export const faqContent = {
  seo: {
    title: "سؤالات متداول",
    description:
      "پاسخ پرسش‌های پرتکرار شما درباره محصولات، سفارش‌ها و خدمات اسپیرال.",
  },

  hero: {
    title: "سؤالات متداول",
    subtitle:
      "پاسخ پرسش‌های پرتکرار شما درباره محصولات، سفارش‌ها و خدمات اسپیرال.",
  },

  navLabel: "دسته‌بندی سؤالات",
  placeholderBadge: "نیاز به تکمیل",
  categories,
  items,

  cta: {
    title: "پاسخ سؤالت رو پیدا نکردی؟",
    subtitle:
      "تیم پشتیبانی Spiral Coffee آماده‌ی کمک به شماست. پیامتان را برایمان بنویسید.",
    label: "تماس با ما",
    /** Existing Contact Us page. */
    href: "/contact",
  },
};
