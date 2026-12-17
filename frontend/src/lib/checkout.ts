import { checkoutContent as t } from "@/content/checkout";
import type {
  RecipientErrors,
  RecipientField,
  RecipientFormValues,
} from "@/types";

export const REQUIRED_FIELDS: readonly RecipientField[] = [
  "first_name",
  "last_name",
  "mobile",
  "province",
  "city",
  "address",
  "postal_code",
];
/** ترتیب نمایش فیلدها؛ برای فوکوس روی اولین خطا هم استفاده می‌شود */
export const FIELD_ORDER: readonly RecipientField[] = [
  "first_name",
  "last_name",
  "mobile",
  "province",
  "city",
  "address",
  "postal_code",
  "building_number",
  "unit_number",
  "notes",
];

export const emptyRecipient: RecipientFormValues = {
  first_name: "",
  last_name: "",
  mobile: "",
  province: "",
  city: "",
  address: "",
  postal_code: "",
  building_number: "",
  unit_number: "",
  notes: "",
};

/** ارقام فارسی و عربی را به لاتین تبدیل می‌کند */
export function toLatinDigits(s: string): string {
  return s
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
}

const MOBILE_RE = /^(?:\+?98|0)?9\d{9}$/;
const POSTAL_RE = /^\d{10}$/;

export function validateRecipient(v: RecipientFormValues): RecipientErrors {
  const e: RecipientErrors = {};
  const val = (k: RecipientField) => v[k].trim();

  for (const k of REQUIRED_FIELDS) if (!val(k)) e[k] = t.errors.required;

  if (!e.first_name && val("first_name").length < 2)
    e.first_name = t.errors.name;
  if (!e.last_name && val("last_name").length < 2) e.last_name = t.errors.name;
  if (
    !e.mobile &&
    !MOBILE_RE.test(toLatinDigits(val("mobile")).replace(/[\s-]/g, ""))
  )
    e.mobile = t.errors.mobile;
  if (
    !e.postal_code &&
    !POSTAL_RE.test(toLatinDigits(val("postal_code")).replace(/[\s-]/g, ""))
  )
    e.postal_code = t.errors.postal_code;
  if (!e.address && val("address").length < 10) e.address = t.errors.address;
  if (val("notes").length > 500) e.notes = t.errors.notes;
  return e;
}

export const firstInvalidField = (
  e: RecipientErrors,
): RecipientField | undefined => FIELD_ORDER.find((k) => e[k]);
