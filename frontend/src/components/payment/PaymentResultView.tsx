import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Clock3,
  Info,
  RefreshCw,
  ChevronLeft,
  ShoppingBag,
} from "lucide-react";
import { paymentResultContent as t } from "@/content/payment-result";
import { buttonVariants } from "@/components/ui/button";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import type { PaymentStatus } from "@/types";

const statusPresentation = {
  success: {
    Icon: CheckCircle2,
    iconClass: "text-emerald-700 dark:text-emerald-400",
    iconSurface: "bg-emerald-500/10",
    badgeClass: "bg-emerald-500/10 text-emerald-800 dark:text-emerald-300",
  },
  failed: {
    Icon: AlertCircle,
    iconClass: "text-destructive",
    iconSurface: "bg-destructive/10",
    badgeClass: "bg-destructive/10 text-destructive",
  },
  pending: {
    Icon: Clock3,
    iconClass: "text-amber-700 dark:text-amber-400",
    iconSurface: "bg-amber-500/10",
    badgeClass: "bg-amber-500/10 text-amber-800 dark:text-amber-300",
  },
} as const;

export function PaymentResultView({ status }: { status: PaymentStatus }) {
  const content = t.statuses[status];
  const { Icon, iconClass, iconSurface, badgeClass } = statusPresentation[status];

  const primaryHref = status === "failed" ? t.links.checkout : t.links.shop;
  const PrimaryIcon = status === "failed" ? RefreshCw : ArrowLeft;

  return (
    <div className="mx-auto max-w-5xl px-5 pb-20 pt-6 md:px-8 md:pt-10">
      <Breadcrumb aria-label={t.breadcrumb.label} className="mb-8">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild><Link href="/">{t.breadcrumb.home}</Link></BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator><ChevronLeft className="size-4" /></BreadcrumbSeparator>
          <BreadcrumbItem>
            <BreadcrumbLink asChild><Link href={t.links.shop}>{t.breadcrumb.shop}</Link></BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator><ChevronLeft className="size-4" /></BreadcrumbSeparator>
          <BreadcrumbItem><BreadcrumbPage>{t.breadcrumb.current}</BreadcrumbPage></BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="mx-auto max-w-2xl">
        <div className="mb-6 flex gap-3 rounded-xl border border-border bg-card p-4" role="note">
          <Info className="mt-0.5 size-5 shrink-0 text-brand-caramel" aria-hidden="true" />
          <div>
            <p className="text-sm font-semibold">{t.demoNotice.title}</p>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">{t.demoNotice.description}</p>
          </div>
        </div>

        <section aria-labelledby="payment-result-title" className="rounded-2xl border border-border bg-card px-5 py-8 text-center shadow-sm sm:px-10 sm:py-10">
          <div className={`mx-auto flex size-20 items-center justify-center rounded-full ${iconSurface}`}>
            <Icon className={`size-10 ${iconClass}`} strokeWidth={1.6} aria-hidden="true" />
          </div>

          <p className="mt-6 text-sm font-medium text-muted-foreground">{content.eyebrow}</p>
          <h1 id="payment-result-title" className="mt-2 text-2xl font-bold leading-relaxed sm:text-3xl">
            {content.title}
          </h1>
          <span className={`mt-4 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${badgeClass}`}>
            {content.statusLabel}
          </span>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-muted-foreground">
            {content.description}
          </p>

          <div className="mt-8 rounded-xl border border-border bg-background p-5 text-start sm:p-6">
            <h2 className="text-base font-semibold">{content.detailsTitle}</h2>
            <dl className="mt-4 divide-y divide-border">
              {Object.entries(content.details).map(([key, value]) => (
                <div key={key} className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <dt className="text-sm text-muted-foreground">{value[0]}</dt>
                  <dd className="text-sm font-medium leading-6 sm:max-w-[65%] sm:text-end">{value[1]}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href={primaryHref} className={buttonVariants({ size: "lg" }) + " h-12 gap-2 px-6"}>
              {content.primaryAction}
              <PrimaryIcon className="size-4" aria-hidden="true" />
            </Link>
            <Link href={t.links.cart} className={buttonVariants({ variant: "outline", size: "lg" }) + " h-12 gap-2 px-6"}>
              <ShoppingBag className="size-4" aria-hidden="true" />
              {content.secondaryAction}
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
}

