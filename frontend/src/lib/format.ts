const nf = new Intl.NumberFormat("fa-IR");

/** فقط قالب‌بندی؛ هیچ محاسبه‌ای روی قیمت انجام نمی‌شود. */
export function formatPrice(
  value: number | string | null | undefined,
): string | null {
  if (value === null || value === undefined || value === "") return null;
  const n = Number(value);
  return Number.isFinite(n) ? nf.format(n) : null;
}

const faNumber = new Intl.NumberFormat("fa-IR");

/** Formats a number with Persian digits, e.g. 12 → ۱۲. */
export function formatNumber(value: number): string {
  return faNumber.format(value);
}
