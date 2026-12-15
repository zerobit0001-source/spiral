export const productContent = {
  breadcrumb: { label: "مسیر صفحه", home: "خانه", shop: "فروشگاه" },
  availability: { inStock: "موجود", outOfStock: "ناموجود" },
  price: { label: "قیمت", currency: "تومان", unavailable: "این محصول در حال حاضر ناموجود است." },
  weight: { label: "وزن", unitGram: "گرم", unitKg: "کیلوگرم", unavailableSuffix: "ناموجود" },
  grind: { label: "نوع آسیاب", hint: "برای ادامه یک نوع آسیاب انتخاب کن." },
  quantity: { label: "تعداد", increase: "افزایش تعداد", decrease: "کاهش تعداد" },
  addToCart: "افزودن به سبد خرید",
  unavailableButton: "ناموجود",
  feedback: {
    added: "محصول با موفقیت به سبد خرید اضافه شد.",
    errors: {
      unavailable: "این محصول در حال حاضر ناموجود است.",
      weight: "لطفاً یک وزن موجود انتخاب کن.",
      grind: "لطفاً نوع آسیاب را انتخاب کن.",
      quantity: "تعداد باید حداقل یک باشد.",
    },
  },
  tabs: { label: "اطلاعات محصول", description: "توضیحات محصول", story: "داستان محصول", attributes: "ویژگی‌ها" },
  gallery: { thumbnails: "تصاویر محصول", show: "نمایش تصویر", fallback: "تصویر محصول موجود نیست" },
  related: { heading: "محصولات مرتبط" },
  stickyLabel: "خرید سریع",
  notFound: {
    title: "این محصول پیدا نشد",
    text: "ممکن است آدرس اشتباه باشد یا محصول دیگر وجود نداشته باشد.",
    cta: "بازگشت به فروشگاه",
  },
  metadata: { siteName: "اسپیرال" },
} as const;
