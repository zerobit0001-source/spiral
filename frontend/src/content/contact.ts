/**
 * Contact page content — single source of truth for all page-specific copy.
 *
 * Persian strings wrapped in [ ... ] are TODO placeholders for business
 * information that must be supplied. To complete an item:
 *   1. Replace `value` with the real text.
 *   2. Set `isPlaceholder: false`.
 *   3. Optionally set `href` (e.g. "tel:...", "mailto:...", a social URL) to
 *      make it clickable. Items without an `href` are never rendered as links.
 */

export interface ContactImageContent {
  label: string;
  src?: string;
  alt?: string;
}

export type ContactInfoIcon = "phone" | "mail" | "map-pin" | "clock";

export interface ContactInfoItem {
  icon: ContactInfoIcon;
  title: string;
  value: string;
  isPlaceholder: boolean;
  href?: string;
}

export type ContactSocialIcon = "instagram" | "telegram" | "whatsapp";

export interface ContactSocialItem {
  icon: ContactSocialIcon;
  label: string;
  value: string;
  isPlaceholder: boolean;
  href?: string;
}

export type ContactFieldName = "name" | "email" | "subject" | "message";

export interface ContactFieldContent {
  label: string;
  placeholder: string;
  requiredError: string;
  invalidError?: string;
}

export const contactContent = {
  seo: {
    title: "تماس با Spiral Coffee",
    description:
      "سؤالی درباره قهوه‌های ما دارید یا برای سفارشتان به کمک نیاز دارید؟ ما اینجاییم تا کمک کنیم.",
  },

  placeholderBadge: "نیاز به تکمیل",

  hero: {
    eyebrow: "در تماس باشید",
    title: "خوشحال می‌شویم صدای شما را بشنویم",
    subtitle:
      "سؤالی درباره قهوه‌های ما دارید یا برای سفارشتان به کمک نیاز دارید؟ ما اینجاییم تا کمک کنیم.",
    image: { label: "جایگاه تصویر صفحه تماس" } satisfies ContactImageContent,
  },

  info: {
    title: "بیایید در ارتباط باشیم",
    subtitle: "راهی را انتخاب کنید که برای شما مناسب‌تر است.",
    items: [
      {
        icon: "phone",
        title: "با ما تماس بگیرید",
        value: "[شماره تماس را اینجا وارد کنیم]",
        isPlaceholder: true,
      },
      {
        icon: "mail",
        title: "برای ما ایمیل بفرستید",
        value: "[آدرس ایمیل را اینجا وارد کنیم]",
        isPlaceholder: true,
      },
      {
        icon: "map-pin",
        title: "به ما سر بزنید",
        value: "[آدرس دقیق مجموعه را اینجا وارد کنیم]",
        isPlaceholder: true,
      },
      {
        icon: "clock",
        title: "ساعات کاری",
        value: "[روزها و ساعات کاری را اینجا وارد کنیم]",
        isPlaceholder: true,
      },
    ] as ContactInfoItem[],
  },

  form: {
    title: "برای ما پیام بفرستید",
    subtitle: "حرفی برای گفتن دارید؟ برایمان بنویسید، پاسخ شما را می‌دهیم.",
    fieldOrder: ["name", "email", "subject", "message"] as ContactFieldName[],
    fields: {
      name: {
        label: "نام و نام خانوادگی",
        placeholder: "نام کامل خود را وارد کنید",
        requiredError: "لطفاً نام و نام خانوادگی خود را وارد کنید.",
      },
      email: {
        label: "آدرس ایمیل",
        placeholder: "ایمیل خود را وارد کنید",
        requiredError: "لطفاً آدرس ایمیل خود را وارد کنید.",
        invalidError:
          "این آدرس ایمیل معتبر به نظر نمی‌رسد. لطفاً دوباره بررسی کنید.",
      },
      subject: {
        label: "موضوع",
        placeholder: "پیام شما درباره چیست؟",
        requiredError: "لطفاً موضوع پیام را وارد کنید.",
      },
      message: {
        label: "پیام",
        placeholder: "پیام خود را اینجا بنویسید...",
        requiredError: "لطفاً متن پیام را وارد کنید.",
      },
    } satisfies Record<ContactFieldName, ContactFieldContent>,
    requiredMark: "الزامی",
    errorSummary: "لطفاً موارد مشخص‌شده را بررسی و اصلاح کنید.",
    submitLabel: "ارسال پیام",
    // Demo-only: no message is actually sent. Replace once a backend exists.
    demoSuccess: "[ارسال واقعی پیام هنوز پیاده‌سازی نشده است.]",
  },

  social: {
    title: "ما را دنبال کنید",
    subtitle: "در ارتباط بمانید و بیشتر درباره Spiral Coffee بدانید.",
    items: [
      {
        icon: "instagram",
        label: "اینستاگرام",
        value: "[لینک شبکه اجتماعی را اینجا قرار دهیم]",
        isPlaceholder: true,
      },
      {
        icon: "telegram",
        label: "تلگرام",
        value: "[لینک شبکه اجتماعی را اینجا قرار دهیم]",
        isPlaceholder: true,
      },
      {
        icon: "whatsapp",
        label: "واتساپ",
        value: "[لینک شبکه اجتماعی را اینجا قرار دهیم]",
        isPlaceholder: true,
      },
    ] as ContactSocialItem[],
  },

  map: {
    title: "ما را پیدا کنید",
    subtitle: "[اینجا توضیح کوتاهی درباره موقعیت مکانی مجموعه قرار می‌دهیم.]",
    placeholderLabel: "جایگاه نقشه",
  },

  cta: {
    title: "به دنبال قهوه‌ی محبوب بعدی‌تان هستید؟",
    subtitle:
      "مجموعه‌ی ما را ببینید و چیزی ویژه برای فنجان بعدی‌تان پیدا کنید.",
    label: "مشاهده‌ی قهوه‌های ما",
    /** Shop / products route — confirm it matches the storefront's real route. */
    href: "/shop",
  },
};
