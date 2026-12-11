import { demoHref, requestHref } from "@/config/landing";
import { Container, LinkButton } from "./ui";
import Image from "next/image";

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="ml-section bg-cream pb-20 pt-32 sm:pt-36 lg:pb-28"
    >
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="ml-fade-up inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white px-4 py-1.5 text-sm font-medium text-brand">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-caramel"
              />
              منوی دیجیتال برای کسب‌وکارهای حرفه‌ای
            </p>

            <h1
              id="hero-title"
              className="ml-fade-up ml-delay-1 mt-6 text-3xl font-bold leading-[1.7] text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              منوی کسب‌وکارت رو هوشمندتر، ساده‌تر و همیشه به‌روز نگه دار
            </h1>

            <p className="ml-fade-up ml-delay-2 mt-6 max-w-xl text-base leading-9 text-ink/75 sm:text-lg">
              با منو لانژ، منوی دیجیتال کسب‌وکارت رو مدیریت کن، محصولات و
              قیمت‌ها رو به‌روزرسانی کن و با یک لینک یا QR Code در اختیار
              مشتری‌هات قرار بده.
            </p>

            <div className="ml-fade-up ml-delay-3 mt-8 flex flex-col gap-3 sm:flex-row">
              <LinkButton href={requestHref} withArrow>
                درخواست راه‌اندازی منو
              </LinkButton>
              <LinkButton href={demoHref} variant="secondary">
                مشاهده منوی نمونه
              </LinkButton>
            </div>

            <p className="mt-5 text-sm leading-7 text-ink/70">
              ثبت‌نام عمومی وجود نداره؛ حساب کسب‌وکار توسط تیم منو لانژ ساخته
              می‌شه.
            </p>
          </div>

          <div className="ml-fade-up ml-delay-2 flex items-center justify-center lg:justify-end">
            {/* Sage panel behind the phone gives the screenshot a surface. */}
            <div className="relative w-full max-w-[380px]">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 top-20 rounded-[2.5rem] bg-sage"
              />
              <Image
                src={"/images/mainpage/hero2.png"}
                alt="عکس منو برای صفحه اصلی"
                width={320}
                height={661}
                priority
                className="relative mx-auto h-auto w-[320px] max-w-full"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
