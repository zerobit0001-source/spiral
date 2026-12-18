export const accountContent = {
  metadata: { title: "حساب کاربری | اسپیرال کافی", description: "مدیریت حساب کاربری و سفارش‌های اسپیرال کافی" },
  nav: [
    { href: "/account", label: "نمای کلی", icon: "layout" },
    { href: "/account/profile", label: "اطلاعات شخصی", icon: "user" },
    { href: "/account/addresses", label: "آدرس‌ها", icon: "map" },
    { href: "/account/orders", label: "سفارش‌های من", icon: "package" },
    { href: "/account/security", label: "امنیت حساب", icon: "shield" },
  ],
  common: { account: "حساب کاربری", welcome: "خوش برگشتی", logout: "خروج از حساب", viewAll: "مشاهده همه", edit: "ویرایش", save: "ذخیره تغییرات", cancel: "انصراف", close: "بستن", toman: "تومان", empty: "موردی برای نمایش وجود ندارد", back: "بازگشت" },
  overview: {
    eyebrow: "فضای شخصی شما", title: "نمای کلی حساب", greeting: "سلام، امیررضا", description: "از اینجا می‌تونی سفارش‌ها و اطلاعات حسابت رو مدیریت کنی.",
    stats: [{ label: "کل سفارش‌ها", value: "۳", hint: "سفارش ثبت‌شده" }, { label: "آدرس‌های ذخیره‌شده", value: "۲", hint: "آدرس تحویل" }],
    quickTitle: "دسترسی سریع", quick: [{ title: "اطلاعات شخصی", description: "مشاهده و ویرایش مشخصات", href: "/account/profile" }, { title: "مدیریت آدرس‌ها", description: "آدرس‌های ارسال سفارش", href: "/account/addresses" }, { title: "امنیت حساب", description: "مدیریت رمز عبور", href: "/account/security" }],
    recent: "آخرین سفارش‌ها", address: "آدرس پیش‌فرض", defaultAddress: "خانه · تهران، سعادت‌آباد، خیابان سرو غربی، پلاک ۱۲"
  },
  profile: { eyebrow: "حساب کاربری", title: "اطلاعات شخصی", description: "مشخصات حساب خودت رو مشاهده و ویرایش کن.", firstName: "نام", lastName: "نام خانوادگی", phone: "شماره موبایل", email: "ایمیل", phoneHint: "شماره موبایل قابل ویرایش نیست.", success: "تغییرات به‌صورت نمایشی ذخیره شد." },
  addresses: { eyebrow: "تحویل سفارش‌ها", title: "آدرس‌های من", description: "آدرس‌هایی که برای تحویل سفارش استفاده می‌کنی مدیریت کن.", add: "افزودن آدرس", edit: "ویرایش آدرس", addTitle: "آدرس جدید", editTitle: "ویرایش آدرس", fieldTitle: "عنوان آدرس", recipient: "نام تحویل‌گیرنده", phone: "شماره تماس", province: "استان", city: "شهر", line: "نشانی دقیق", postal: "کد پستی", makeDefault: "انتخاب به‌عنوان آدرس پیش‌فرض", default: "پیش‌فرض", remove: "حذف", empty: "هنوز آدرسی ثبت نکردی." },
  orders: { eyebrow: "خریدهای شما", title: "سفارش‌های من", description: "وضعیت و جزئیات سفارش‌های ثبت‌شده رو دنبال کن.", all: "همه", empty: "سفارشی در این دسته وجود ندارد.", order: "سفارش", date: "تاریخ", total: "مبلغ", status: "وضعیت", detail: "جزئیات سفارش" },
  detail: { eyebrow: "پیگیری خرید", title: "جزئیات سفارش", items: "اقلام سفارش", shipping: "اطلاعات ارسال", payment: "خلاصه پرداخت", recipient: "تحویل‌گیرنده", address: "نشانی", method: "روش پرداخت", subtotal: "جمع محصولات", shippingCost: "هزینه ارسال", total: "مبلغ نهایی" },
  security: { eyebrow: "حریم خصوصی", title: "امنیت حساب", description: "برای محافظت از حساب خود، رمز عبور مطمئنی انتخاب کن.", current: "رمز عبور فعلی", password: "رمز عبور جدید", confirm: "تکرار رمز عبور جدید", save: "تغییر رمز عبور", hint: "برای این نسخه نمایشی، اطلاعات فقط در همین صفحه بررسی می‌شوند.", success: "رمز عبور به‌صورت نمایشی تغییر کرد.", mismatch: "تکرار رمز عبور با رمز جدید یکسان نیست.", tooShort: "رمز عبور باید حداقل ۸ کاراکتر باشد." },
  statuses: { pending: "در انتظار پرداخت", processing: "در حال آماده‌سازی", shipped: "ارسال‌شده", delivered: "تحویل‌شده", cancelled: "لغوشده" },
};
