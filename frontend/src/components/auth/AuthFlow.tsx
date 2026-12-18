"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Coffee,
  Eye,
  EyeOff,
  KeyRound,
  LoaderCircle,
  LockKeyhole,
  MessageSquareText,
  Phone,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";

import {
  useLoginMutation,
  useRequestOtpMutation,
  useResetPasswordMutation,
  useVerifyOtpMutation,
} from "@/api/auth/auth.api";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import type { User } from "@/types";

type AuthStep =
  | "phone"
  | "otp"
  | "password"
  | "forgot-phone"
  | "forgot-otp"
  | "forgot-password"
  | "success";

type ApiErrorShape = {
  status?: number | string;
  data?: {
    error?: {
      code?: string;
      message?: string;
      details?: Record<string, string[]> | string[] | string | null;
    };
  };
};
type ApiErrorDetails = Record<string, string[]> | string[] | string | null;

function toEnglishDigits(value: string) {
  return value
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 1776))
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 1632));
}

function getApiError(error: unknown): {
  message: string;
  code?: string;
  details?: ApiErrorDetails;
} {
  if (typeof error !== "object" || error === null) {
    return { message: "خطایی غیرمنتظره رخ داد.", code: undefined, details: null };
  }

  const apiError = error as ApiErrorShape;
  return {
    message:
      apiError.data?.error?.message ??
      (apiError.status === "FETCH_ERROR"
        ? "ارتباط با سرور برقرار نشد. اتصال اینترنت را بررسی کنید."
        : "در انجام درخواست مشکلی پیش آمد. دوباره تلاش کنید."),
    code: apiError.data?.error?.code,
    details: apiError.data?.error?.details ?? null,
  };
}

function getFieldError(
  details: Record<string, string[]> | string[] | string | null | undefined,
  field: string,
) {
  if (!details || Array.isArray(details) || typeof details === "string") {
    return undefined;
  }

  return details[field]?.[0];
}

function formatPhone(phone: string) {
  return toEnglishDigits(phone).trim();
}

function Countdown({ seconds }: { seconds: number }) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return (
    <span dir="ltr" className="font-english tabular-nums">
      {String(minutes).padStart(2, "0")}:{String(remainingSeconds).padStart(2, "0")}
    </span>
  );
}

export function AuthFlow({ redirectTo }: { redirectTo: string }) {
  const router = useRouter();

  const [step, setStep] = useState<AuthStep>("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [forgotOtp, setForgotOtp] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [expiresIn, setExpiresIn] = useState(0);
  const [resendAfter, setResendAfter] = useState(0);
  const [formError, setFormError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [otpError, setOtpError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [newPasswordError, setNewPasswordError] = useState("");
  const [successUser, setSuccessUser] = useState<User | null>(null);
  const [successMessage, setSuccessMessage] = useState("");

  const [requestOtp, requestOtpState] = useRequestOtpMutation();
  const [verifyOtp, verifyOtpState] = useVerifyOtpMutation();
  const [login, loginState] = useLoginMutation();
  const [resetPassword, resetPasswordState] = useResetPasswordMutation();

  const isOtpStep = step === "otp" || step === "forgot-otp";
  const hasCountdown = expiresIn > 0 || resendAfter > 0;
  const currentPhone = formatPhone(phone);

  useEffect(() => {
    if (!isOtpStep || (expiresIn <= 0 && resendAfter <= 0)) return;

    const intervalId = window.setInterval(() => {
      setExpiresIn((value) => Math.max(0, value - 1));
      setResendAfter((value) => Math.max(0, value - 1));
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [isOtpStep, hasCountdown]);

  function clearErrors() {
    setFormError("");
    setPhoneError("");
    setOtpError("");
    setPasswordError("");
    setNewPasswordError("");
  }

  function handleRequestError(error: unknown, field: "phone_number" | "code" | "new_password" = "phone_number") {
    const parsed = getApiError(error);
    const fieldError = getFieldError(parsed.details, field);

    if (field === "phone_number") setPhoneError(fieldError ?? "");
    if (field === "code") setOtpError(fieldError ?? "");
    if (field === "new_password") setNewPasswordError(fieldError ?? "");

    setFormError(parsed.message);
  }

  async function sendOtp(mode: "login" | "forgot") {
    clearErrors();
    if (!currentPhone) {
      setPhoneError("شماره موبایل را وارد کنید.");
      return;
    }

    try {
      const result = await requestOtp({ phone_number: currentPhone }).unwrap();
      setExpiresIn(result.expires_in);
      setResendAfter(result.resend_after);
      setOtp("");
      setForgotOtp("");
      setStep(mode === "login" ? "otp" : "forgot-otp");
    } catch (error) {
      handleRequestError(error);
    }
  }

  async function handleVerifyOtp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    clearErrors();

    const code = toEnglishDigits(otp).replace(/\D/g, "");
    if (code.length !== 6) {
      setOtpError("کد تأیید باید ۶ رقم باشد.");
      return;
    }

    try {
      const result = await verifyOtp({
        phone_number: currentPhone,
        code,
      }).unwrap();

      setSuccessUser(result.user);
      setSuccessMessage(
        result.is_new_user
          ? "حساب شما با موفقیت ساخته شد. خوش آمدید!"
          : "با موفقیت وارد حساب خود شدید.",
      );
      setStep("success");
    } catch (error) {
      handleRequestError(error, "code");
    }
  }

  async function handlePasswordLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    clearErrors();

    if (!currentPhone) {
      setPhoneError("شماره موبایل را وارد کنید.");
      return;
    }
    if (!password) {
      setPasswordError("رمز عبور را وارد کنید.");
      return;
    }

    try {
      const result = await login({
        phone_number: currentPhone,
        password,
      }).unwrap();
      setSuccessUser(result.user);
      setSuccessMessage("با موفقیت وارد حساب خود شدید.");
      setStep("success");
    } catch (error) {
      const parsed = getApiError(error);
      setFormError(
        parsed.code === "invalid_credentials"
          ? "شماره موبایل یا رمز عبور صحیح نیست. می‌توانید با کد تأیید وارد شوید."
          : parsed.message,
      );
    }
  }

  async function handleResetPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    clearErrors();

    if (newPassword.length < 8) {
      setNewPasswordError("رمز عبور باید حداقل ۸ کاراکتر باشد.");
      return;
    }
    if (/^\d+$/.test(newPassword)) {
      setNewPasswordError("رمز عبور نمی‌تواند فقط شامل عدد باشد.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setFormError("تکرار رمز عبور با رمز جدید مطابقت ندارد.");
      return;
    }

    try {
      await resetPassword({
        phone_number: currentPhone,
        code: toEnglishDigits(forgotOtp).replace(/\D/g, ""),
        new_password: newPassword,
      }).unwrap();
      setSuccessMessage("رمز عبور با موفقیت تغییر کرد. حالا می‌توانی با رمز جدید وارد شوی.");
      setSuccessUser(null);
      setStep("success");
    } catch (error) {
      handleRequestError(error, "new_password");
    }
  }

  function changeStep(nextStep: AuthStep) {
    clearErrors();
    setStep(nextStep);
  }

  function finish() {
    router.replace(redirectTo);
  }

  const isBusy =
    requestOtpState.isLoading ||
    verifyOtpState.isLoading ||
    loginState.isLoading ||
    resetPasswordState.isLoading;

  return (
    <section className="relative isolate overflow-hidden bg-background px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
      <div className="pointer-events-none absolute -right-32 top-12 -z-10 size-80 rounded-full bg-accent/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-36 -left-24 -z-10 size-96 rounded-full bg-secondary/70 blur-3xl" />

      <div className="mx-auto grid w-full max-w-5xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="hidden space-y-6 lg:block">
          <div className="flex size-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
            <Coffee className="size-7" />
          </div>
          <div className="space-y-3">
            <p className="font-english text-xs font-semibold tracking-[0.28em] text-accent">
              SPIRAL COFFEE
            </p>
            <h1 className="max-w-md text-4xl leading-[1.5] font-semibold tracking-tight text-foreground">
              تجربه‌ی قهوه‌ی خوب، از همین‌جا شروع می‌شود.
            </h1>
            <p className="max-w-sm text-sm leading-8 text-muted-foreground">
              برای ادامه‌ی خرید و دسترسی به سفارش‌هایت، وارد حساب اسپیرال کافی شو.
            </p>
          </div>
          <div className="flex items-center gap-3 border-t border-border pt-6 text-sm text-muted-foreground">
            <ShieldCheck className="size-5 text-accent" />
            ورود امن با کد یک‌بارمصرف
          </div>
        </div>

        <Card className="mx-auto w-full max-w-lg border-border/80 bg-card shadow-sm">
          <CardContent className="gap-6 p-5 sm:p-8">
            <div className="space-y-3 text-center lg:text-right">
              <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-secondary text-secondary-foreground lg:hidden">
                <Coffee className="size-6" />
              </div>
              <p className="font-english text-[10px] font-semibold tracking-[0.25em] text-accent lg:hidden">
                SPIRAL COFFEE
              </p>
              <p className="text-xs font-medium text-muted-foreground">حساب کاربری اسپیرال</p>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                {step === "phone" && "ورود یا ثبت‌نام"}
                {step === "otp" && "تأیید شماره موبایل"}
                {step === "password" && "ورود با رمز عبور"}
                {step === "forgot-phone" && "بازیابی رمز عبور"}
                {step === "forgot-otp" && "کد بازیابی را وارد کنید"}
                {step === "forgot-password" && "انتخاب رمز جدید"}
                {step === "success" && "همه‌چیز آماده است"}
              </h2>
              <p className="text-sm leading-7 text-muted-foreground">
                {step === "phone" && "شماره موبایلت را وارد کن تا کد ورود برایت ارسال شود."}
                {step === "otp" && `کد ۶ رقمی ارسال‌شده به ${phone} را وارد کن.`}
                {step === "password" && "برای ورود، شماره موبایل و رمز عبورت را وارد کن."}
                {step === "forgot-phone" && "برای بازیابی رمز، ابتدا شماره موبایل خود را تأیید کن."}
                {step === "forgot-otp" && `کد بازیابی ارسال‌شده به ${phone} را وارد کن.`}
                {step === "forgot-password" && "یک رمز عبور جدید و مطمئن انتخاب کن."}
                {step === "success" && successMessage}
              </p>
            </div>

            {formError && (
              <div
                role="alert"
                className="rounded-lg border border-destructive/25 bg-destructive/5 px-4 py-3 text-sm leading-6 text-destructive"
              >
                {formError}
              </div>
            )}

            {step === "phone" && (
              <form
                className="space-y-5"
                onSubmit={(event) => {
                  event.preventDefault();
                  void sendOtp("login");
                }}
              >
                <Field id="phone-number" label="شماره موبایل" error={phoneError}>
                  <div className="relative">
                    <Phone className="absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="phone-number"
                      autoComplete="tel"
                      inputMode="tel"
                      type="tel"
                      dir="ltr"
                      value={phone}
                      onChange={(event) => {
                        setPhone(event.target.value);
                        setPhoneError("");
                      }}
                      placeholder="0912 345 6789"
                      aria-invalid={Boolean(phoneError)}
                      className="h-12 rounded-lg pr-10 text-left font-english"
                    />
                  </div>
                </Field>
                <Button type="submit" size="lg" className="h-12 w-full" disabled={isBusy}>
                  {requestOtpState.isLoading ? <LoadingLabel label="در حال ارسال کد" /> : <>دریافت کد تأیید <ArrowLeft className="size-4" /></>}
                </Button>
                <div className="relative py-1 text-center text-xs text-muted-foreground before:absolute before:top-1/2 before:right-0 before:left-0 before:border-t before:border-border before:content-['']">
                  <span className="relative bg-card px-3">یا</span>
                </div>
                <Button type="button" variant="outline" size="lg" className="h-12 w-full" onClick={() => changeStep("password")}>
                  <KeyRound className="size-4" /> ورود با رمز عبور
                </Button>
              </form>
            )}

            {step === "otp" && (
              <form className="space-y-5" onSubmit={handleVerifyOtp}>
                <OtpField value={otp} onChange={(value) => { setOtp(value); setOtpError(""); }} error={otpError} />
                {expiresIn === 0 && <p role="status" className="text-xs leading-6 text-destructive">مهلت این کد به پایان رسیده است. برای ادامه، کد جدید درخواست کن.</p>}
                <Button type="submit" size="lg" className="h-12 w-full" disabled={isBusy || expiresIn === 0}>
                  {verifyOtpState.isLoading ? <LoadingLabel label="در حال بررسی" /> : <>تأیید و ادامه <ArrowLeft className="size-4" /></>}
                </Button>
                <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
                  <span>اعتبار کد: <Countdown seconds={expiresIn} /></span>
                  <button
                    type="button"
                    disabled={resendAfter > 0 || isBusy}
                    onClick={() => void sendOtp("login")}
                    className="inline-flex items-center gap-1.5 font-medium text-foreground transition-colors hover:text-accent disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <RefreshCw className="size-3.5" />
                    {resendAfter > 0 ? <>ارسال مجدد تا <Countdown seconds={resendAfter} /></> : "ارسال مجدد کد"}
                  </button>
                </div>
                <button type="button" onClick={() => changeStep("phone")} className="flex w-full items-center justify-center gap-2 text-sm text-muted-foreground hover:text-foreground">
                  <ArrowRight className="size-4" /> ویرایش شماره موبایل
                </button>
              </form>
            )}

            {step === "password" && (
              <form className="space-y-5" onSubmit={handlePasswordLogin}>
                <Field id="login-phone" label="شماره موبایل" error={phoneError}>
                  <Input
                    id="login-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(event) => { setPhone(event.target.value); setPhoneError(""); }}
                    placeholder="0912 345 6789"
                    aria-invalid={Boolean(phoneError)}
                    className="h-12 text-left font-english"
                  />
                </Field>
                <Field id="login-password" label="رمز عبور" error={passwordError}>
                  <div className="relative">
                    <LockKeyhole className="absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="login-password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      placeholder="رمز عبور"
                      aria-invalid={Boolean(passwordError)}
                      className="h-12 pr-10 pl-11"
                    />
                    <button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "مخفی کردن رمز عبور" : "نمایش رمز عبور"} className="absolute top-1/2 left-3.5 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                      {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                  </div>
                </Field>
                <div className="flex justify-start">
                  <button type="button" onClick={() => changeStep("forgot-phone")} className="text-xs font-medium text-accent hover:underline">فراموشی رمز عبور</button>
                </div>
                <Button type="submit" size="lg" className="h-12 w-full" disabled={isBusy}>
                  {loginState.isLoading ? <LoadingLabel label="در حال ورود" /> : <>ورود <ArrowLeft className="size-4" /></>}
                </Button>
                <button type="button" onClick={() => changeStep("phone")} className="flex w-full items-center justify-center gap-2 text-sm text-muted-foreground hover:text-foreground">
                  <MessageSquareText className="size-4" /> ورود با کد تأیید
                </button>
              </form>
            )}

            {step === "forgot-phone" && (
              <form className="space-y-5" onSubmit={(event) => { event.preventDefault(); void sendOtp("forgot"); }}>
                <Field id="forgot-phone-number" label="شماره موبایل" error={phoneError}>
                  <Input
                    id="forgot-phone-number"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(event) => { setPhone(event.target.value); setPhoneError(""); }}
                    placeholder="0912 345 6789"
                    aria-invalid={Boolean(phoneError)}
                    className="h-12 text-left font-english"
                  />
                </Field>
                <Button type="submit" size="lg" className="h-12 w-full" disabled={isBusy}>
                  {requestOtpState.isLoading ? <LoadingLabel label="در حال ارسال کد" /> : <>ارسال کد بازیابی <ArrowLeft className="size-4" /></>}
                </Button>
                <BackButton onClick={() => changeStep("password")} label="بازگشت به ورود" />
              </form>
            )}

            {step === "forgot-otp" && (
              <form className="space-y-5" onSubmit={(event) => { event.preventDefault(); const code = toEnglishDigits(forgotOtp).replace(/\D/g, ""); if (code.length !== 6) { setOtpError("کد تأیید باید ۶ رقم باشد."); return; } setOtpError(""); setStep("forgot-password"); }}>
                <OtpField value={forgotOtp} onChange={(value) => { setForgotOtp(value); setOtpError(""); }} error={otpError} />
                <div className="flex items-center justify-between gap-3 text-xs text-muted-foreground">
                  <span>اعتبار کد: <Countdown seconds={expiresIn} /></span>
                  <button type="button" disabled={resendAfter > 0 || isBusy} onClick={() => void sendOtp("forgot")} className="font-medium text-foreground disabled:opacity-45">
                    {resendAfter > 0 ? <>ارسال مجدد تا <Countdown seconds={resendAfter} /></> : "ارسال مجدد کد"}
                  </button>
                </div>
                {expiresIn === 0 && <p role="status" className="text-xs leading-6 text-destructive">مهلت این کد به پایان رسیده است. برای ادامه، کد جدید درخواست کن.</p>}
                <Button type="submit" size="lg" className="h-12 w-full" disabled={expiresIn === 0}>تأیید کد و ادامه <ArrowLeft className="size-4" /></Button>
                <BackButton onClick={() => changeStep("forgot-phone")} label="ویرایش شماره موبایل" />
              </form>
            )}

            {step === "forgot-password" && (
              <form className="space-y-5" onSubmit={handleResetPassword}>
                <Field id="new-password" label="رمز عبور جدید" error={newPasswordError}>
                  <PasswordInput id="new-password" value={newPassword} onChange={(value) => { setNewPassword(value); setNewPasswordError(""); }} visible={showNewPassword} onToggle={() => setShowNewPassword((value) => !value)} placeholder="حداقل ۸ کاراکتر" autoComplete="new-password" invalid={Boolean(newPasswordError)} />
                </Field>
                <Field id="confirm-password" label="تکرار رمز عبور">
                  <PasswordInput id="confirm-password" value={confirmPassword} onChange={setConfirmPassword} visible={showConfirmPassword} onToggle={() => setShowConfirmPassword((value) => !value)} placeholder="رمز عبور را دوباره وارد کنید" autoComplete="new-password" />
                </Field>
                <p className="text-xs leading-6 text-muted-foreground">رمز عبور باید حداقل ۸ کاراکتر باشد و فقط از عدد تشکیل نشده باشد. اعتبارسنجی نهایی طبق قوانین سرور انجام می‌شود.</p>
                <Button type="submit" size="lg" className="h-12 w-full" disabled={isBusy}>
                  {resetPasswordState.isLoading ? <LoadingLabel label="در حال تغییر رمز" /> : <>ثبت رمز جدید <ArrowLeft className="size-4" /></>}
                </Button>
                <BackButton onClick={() => changeStep("forgot-otp")} label="بازگشت به تأیید کد" />
              </form>
            )}

            {step === "success" && (
              <div className="space-y-5">
                <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-accent/15 text-accent">
                  <ShieldCheck className="size-8" />
                </div>
                {successUser && (
                  <p className="text-center text-sm text-muted-foreground">
                    {successUser.first_name ? `${successUser.first_name} عزیز، ` : ""}به اسپیرال کافی خوش آمدی.
                  </p>
                )}
                <Button type="button" size="lg" className="h-12 w-full" onClick={finish}>
                  {successUser ? "ادامه به فروشگاه" : "بازگشت به فروشگاه"} <ArrowLeft className="size-4" />
                </Button>
                {!successUser && (
                  <button type="button" onClick={() => { setPassword(""); setNewPassword(""); setConfirmPassword(""); changeStep("password"); }} className="w-full text-center text-sm text-muted-foreground hover:text-foreground">
                    ورود با رمز جدید
                  </button>
                )}
              </div>
            )}

            {step !== "success" && (
              <div className="border-t border-border pt-5 text-center text-xs leading-6 text-muted-foreground">
                با ادامه، شرایط استفاده و سیاست حفظ حریم خصوصی اسپیرال کافی را می‌پذیری.
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-medium text-foreground">
        {label}
      </label>
      {children}
      {error && <p role="alert" className="text-xs leading-5 text-destructive">{error}</p>}
    </div>
  );
}

function OtpField({
  value,
  onChange,
  error,
}: {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}) {
  return (
    <Field id="otp-code" label="کد تأیید ۶ رقمی" error={error}>
      <Input
        id="otp-code"
        value={value}
        onChange={(event) => onChange(toEnglishDigits(event.target.value).replace(/\D/g, "").slice(0, 6))}
        onPaste={(event) => {
          event.preventDefault();
          onChange(toEnglishDigits(event.clipboardData.getData("text")).replace(/\D/g, "").slice(0, 6));
        }}
        inputMode="numeric"
        autoComplete="one-time-code"
        type="text"
        dir="ltr"
        maxLength={6}
        placeholder="------"
        aria-label="کد تأیید شش رقمی"
        aria-invalid={Boolean(error)}
        className="h-14 text-center font-english text-xl tracking-[0.65em]"
      />
    </Field>
  );
}

function PasswordInput({
  value,
  onChange,
  visible,
  onToggle,
  placeholder,
  autoComplete,
  id,
  invalid = false,
}: {
  value: string;
  onChange: (value: string) => void;
  visible: boolean;
  onToggle: () => void;
  placeholder: string;
  autoComplete: string;
  id: string;
  invalid?: boolean;
}) {
  return (
    <div className="relative">
      <Input
        id={id}
        type={visible ? "text" : "password"}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-invalid={invalid}
        className="h-12 pl-11"
      />
      <button type="button" onClick={onToggle} aria-label={visible ? "مخفی کردن رمز عبور" : "نمایش رمز عبور"} className="absolute top-1/2 left-3.5 -translate-y-1/2 text-muted-foreground hover:text-foreground">
        {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
      </button>
    </div>
  );
}

function BackButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button type="button" onClick={onClick} className="flex w-full items-center justify-center gap-2 text-sm text-muted-foreground hover:text-foreground">
      <ArrowRight className="size-4" /> {label}
    </button>
  );
}

function LoadingLabel({ label }: { label: string }) {
  return <><LoaderCircle className="size-4 animate-spin" /> {label}...</>;
}
