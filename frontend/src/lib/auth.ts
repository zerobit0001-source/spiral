import { authContent as t } from "@/content/auth";

const nf = new Intl.NumberFormat("fa-IR");
export const faNumber = (n: number) => nf.format(n);

/** ارقام فارسی و عربی را به لاتین تبدیل می‌کند */
export function normalizeDigits(s: string): string {
  return s
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
}

// قالب‌های پذیرفته‌شده‌ی بلوپرینت: 09…، +989…، 989…، 9…
const PHONE_RE = /^(?:\+?98|0)?9\d{9}$/;

export function cleanPhone(raw: string): string {
  return normalizeDigits(raw).replace(/[\s-]/g, "");
}

export function validatePhone(raw: string): string | null {
  const v = cleanPhone(raw);
  if (!v) return t.phone.errors.required;
  return PHONE_RE.test(v) ? null : t.phone.errors.invalid;
}

/** هدایت پس از ورود فقط به مسیر داخلی امن */
export function sanitizeRedirect(next: string | string[] | undefined): string {
  const v = Array.isArray(next) ? next[0] : next;
  if (!v || !v.startsWith("/") || v.startsWith("//") || v.includes("\\") || /[\r\n]/.test(v)) return "/";
  if (v === "/login" || v.startsWith("/login?") || v.startsWith("/login/")) return "/";
  return v;
}

/** قوانین ثابت بلوپرینت؛ بقیه‌ی قوانین (رایج بودن و …) را فقط سرور تشخیص می‌دهد */
export function validateNewPassword(pw: string): string | null {
  if (!pw) return t.forgot.errors.required;
  if (pw.length < 8) return t.forgot.errors.short;
  if (/^\d+$/.test(pw)) return t.forgot.errors.numeric;
  return null;
}

/** نمای محلی خطا؛ تایپ سراسری جدید ساخته نمی‌شود. */
export interface ParsedAuthError {
  code: string;
  message: string;
  details: Record<string, string[]> | string[] | null;
  retry_after?: number;
}

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null;

/**
 * خطای هوک‌ها را به ParsedAuthError تبدیل می‌کند. سه شکل را می‌پذیرد:
 * ۱) خطای RTK Query با بدنه‌ی {error:{code,message,details}}، ۲) خود بدنه، ۳) شیء نرمال‌شده‌ی {code,message,details}.
 */
export function parseAuthError(err: unknown): ParsedAuthError {
  if (isObj(err)) {
    const fromEnvelope = (v: unknown): ParsedAuthError | null => {
      if (!isObj(v) || !isObj(v.error) || typeof v.error.code !== "string") return null;
      const e = v.error;
      return {
        code: e.code as string,
        message: typeof e.message === "string" ? e.message : "",
        details: (e.details ?? null) as ParsedAuthError["details"],
        retry_after: typeof v.retry_after === "number" ? v.retry_after : undefined,
      };
    };
    const direct = fromEnvelope(err.data) ?? fromEnvelope(err);
    if (direct) return direct;
    if (typeof err.code === "string" && typeof err.message === "string") {
      return {
        code: err.code,
        message: err.message,
        details: (err.details ?? null) as ParsedAuthError["details"],
        retry_after: typeof err.retry_after === "number" ? err.retry_after : undefined,
      };
    }
    if (err.status === "FETCH_ERROR") return { code: "network", message: t.generic.network, details: null };
  }
  return { code: "unknown", message: t.generic.error, details: null };
}

export interface ErrorView {
  form?: string;
  fields: Record<string, string>;
}

/** پیام فارسی بک‌اند حفظ می‌شود؛ خطای فیلدها جدا از خطای کلی برمی‌گردد. */
export function describeError(e: ParsedAuthError): ErrorView {
  const fields: Record<string, string> = {};
  if (e.code === "invalid" && e.details) {
    if (Array.isArray(e.details)) return { form: e.details[0] ?? t.generic.error, fields };
    for (const [k, list] of Object.entries(e.details)) if (list?.[0]) fields[k] = list[0];
    if (Object.keys(fields).length) return { fields };
  }
  if (e.code === "throttled") {
    return {
      form: e.retry_after !== undefined
        ? t.generic.throttled.replace("{n}", faNumber(e.retry_after))
        : e.message || t.generic.throttled.replace("{n}", "چند"),
      fields,
    };
  }
  const message = e.message && e.message !== "Request failed." ? e.message : t.generic.error;
  return { form: message, fields };
}

export function formatTimer(totalSeconds: number): string {
  const s = Math.max(0, totalSeconds);
  const mm = Math.floor(s / 60).toString().padStart(2, "0");
  const ss = (s % 60).toString().padStart(2, "0");
  return `${faNumber(Number(mm)).padStart(1, "۰")}:${ss.replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)])}`;
}
