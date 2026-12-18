/* =========================================
   Common Types
========================================= */

export type Toman = number;

export interface ApiError {
  error: {
    code: string;
    message: string;
    details: Record<string, string[]> | string[] | null;
  };
}

export interface Paginated<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

/* =========================================
   API Result
   Frontend utility type
========================================= */

export type ApiResult<T> =
  | {
      ok: true;
      data: T;
    }
  | {
      ok: false;
      error?: string;
    };

/* =========================================
   Authentication
========================================= */

export interface User {
  id: number;
  phone_number: string;
  first_name: string;
  last_name: string;
  email: string;
  has_password: boolean;
}

export interface OtpRequestPayload {
  phone_number: string;
}

export interface OtpRequestResult {
  detail: string;
  expires_in: number;
  resend_after: number;
}

export interface OtpVerifyPayload {
  phone_number: string;
  code: string;
}

/** Browser-safe result. JWTs are only stored in HttpOnly cookies. */
export interface OtpVerifyResponse {
  is_new_user: boolean;
  user: User;
}

export interface LoginPayload {
  phone_number: string;
  password: string;
}

/** Browser-safe result. JWTs are only stored in HttpOnly cookies. */
export interface LoginResponse {
  user: User;
}

export interface PasswordResetPayload {
  phone_number: string;
  code: string;
  new_password: string;
}

export interface PasswordResetResponse {
  detail: string;
}

export type PaymentStatus = "success" | "failed" | "pending";

/* =========================================
   Addresses
========================================= */

export interface Address {
  id: number;
  title: string;
  recipient_name: string;
  recipient_phone: string;
  province: string;
  city: string;
  address_line: string;
  postal_code: string;
  is_default: boolean;
  created_at: string;
  updated_at: string;
}

/* =========================================
   Categories
========================================= */

export interface CategoryBrief {
  id: number;
  name: string;
  slug: string;
}

export interface Category extends CategoryBrief {
  description: string;
  image: string | null;
}

/* =========================================
   Products
========================================= */

export interface ProductListItem {
  id: number;
  name: string;
  slug: string;
  category: CategoryBrief;
  short_description: string;
  primary_image: string | null;
  min_price: Toman | null;
  in_stock: boolean;
}

export interface ProductImage {
  id: number;
  image: string;
  alt_text: string;
  sort_order: number;
}

export interface ProductAttribute {
  name: string;
  slug: string;
  value: string;
}

export interface ProductGrind {
  id: number;
  name: string;
}

export interface ProductWeight {
  id: number;
  grams: number;
  price: Toman;
  is_available: boolean;
}

export interface ProductDetail {
  id: number;
  name: string;
  slug: string;
  category: CategoryBrief;
  short_description: string;
  description: string;
  story: string;
  images: ProductImage[];
  attributes: ProductAttribute[];
  grinds: ProductGrind[];
  weights: ProductWeight[];
  price_per_kg: Toman;
  in_stock: boolean;
  created_at: string;
}

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  cover_image: string | null;
  category: string;
  published_at: string; // ISO 8601
  reading_time: number;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
  image: string | null;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  category: Pick<Category, "id" | "name" | "slug">;
  short_description: string;
  primary_image: string | null;
  min_price: number; // تومان؛ از داده می‌آید و در فرانت محاسبه نمی‌شود
  in_stock: boolean;
  created_at?: string; // ISO؛ فقط برای مرتب‌سازی جدیدترین/قدیمی‌ترین
}

export interface ProductImage {
  id: number;
  image: string;
  alt_text: string;
  sort_order: number;
}
export interface ProductAttribute {
  name: string;
  slug: string;
  value: string;
}
export interface ProductGrind {
  id: number;
  name: string;
}
export interface ProductWeight {
  id: number;
  grams: number;
  price: number; // قیمت خرید (تومان)؛ مستقیم از داده خوانده می‌شود
  is_available: boolean;
}
export interface ProductDetail {
  id: number;
  name: string;
  slug: string;
  category: CategoryBrief;
  short_description: string;
  description: string;
  story: string;
  images: ProductImage[];
  attributes: ProductAttribute[];
  grinds: ProductGrind[];
  weights: ProductWeight[];
  price_per_kg: number; // فقط اطلاعاتی؛ هرگز قیمت خرید نیست
  in_stock: boolean;
  created_at: string;
}

// export type CartItem = {
//   id: string;
//   productId: number;
//   name: string;
//   origin: string;
//   category: string;
//   image: string;
//   weight: string;
//   grind: string | null;
//   unitPrice: number;
//   quantity: number;
// };

export interface CartItem {
  id: number;
  product_slug: string;
  weight_id: number;
  grind_id: number | null; // null برای محصولی که آسیاب ندارد
  quantity: number;
}

/** نمای آماده‌ی نمایش یک ردیف سبد (سرور می‌سازد، کلاینت فقط می‌خواند). */
export interface CartLine {
  id: number;
  slug: string;
  name: string;
  category: string;
  image: string | null;
  image_alt: string;
  weight_grams: number;
  grind_name: string | null;
  unit_price: number; // price همان وزن از داده
  quantity: number;
}

export type RecipientField =
  | "first_name"
  | "last_name"
  | "mobile"
  | "province"
  | "city"
  | "address"
  | "postal_code"
  | "building_number"
  | "unit_number"
  | "notes";

export type RecipientFormValues = Record<RecipientField, string>;
export type RecipientErrors = Partial<Record<RecipientField, string>>;

export interface ShippingMethod {
  id: string;
  title: string;
  description: string; // بدون قیمت و زمان؛ هنوز تعریف نشده
}

export interface PaymentMethod {
  id: string;
  title: string;
  description: string;
}
