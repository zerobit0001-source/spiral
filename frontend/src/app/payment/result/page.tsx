import type { Metadata } from "next";
import { PaymentResultView } from "@/components/payment/PaymentResultView";
import { paymentResultContent } from "@/content/payment-result";
import type { PaymentStatus } from "@/types";

export const metadata: Metadata = {
  title: { absolute: paymentResultContent.metadata.title },
  robots: { index: false, follow: false },
};

type PaymentResultPageProps = {
  searchParams: Promise<{ status?: string }>;
};

const isPaymentStatus = (value: string | undefined): value is PaymentStatus =>
  value === "success" || value === "failed" || value === "pending";

export default async function PaymentResultPage({
  searchParams,
}: PaymentResultPageProps) {
  const params = await searchParams;
  const status = isPaymentStatus(params.status) ? params.status : "pending";

  return <PaymentResultView status={status} />;
}
