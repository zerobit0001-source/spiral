"use client";

import { useState, type FormEvent } from "react";
import { checkoutContent as t } from "@/content/checkout";
import {
  emptyRecipient,
  firstInvalidField,
  REQUIRED_FIELDS,
  validateRecipient,
} from "@/lib/checkout";
import { paymentMethods, shippingMethods } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type {
  CartLine,
  RecipientErrors,
  RecipientField,
  RecipientFormValues,
} from "@/types";
import { CheckoutSummary } from "./CheckoutSummary";
import { OptionCard } from "./OptionCard";
import Link from "next/link";

type Message = { type: "error" | "info"; text: string } | null;

const inputMeta: Partial<
  Record<
    RecipientField,
    {
      type?: string;
      inputMode?: "tel" | "numeric";
      autoComplete: string;
      dir?: "ltr";
    }
  >
> = {
  first_name: { autoComplete: "given-name" },
  last_name: { autoComplete: "family-name" },
  mobile: { type: "tel", inputMode: "tel", autoComplete: "tel", dir: "ltr" },
  province: { autoComplete: "address-level1" },
  city: { autoComplete: "address-level2" },
  postal_code: {
    inputMode: "numeric",
    autoComplete: "postal-code",
    dir: "ltr",
  },
  building_number: { autoComplete: "off" },
  unit_number: { autoComplete: "off" },
};

export function CheckoutView({ lines }: { lines: CartLine[] }) {
  const [values, setValues] = useState<RecipientFormValues>(emptyRecipient);
  const [errors, setErrors] = useState<RecipientErrors>({});
  const [shippingId, setShippingId] = useState<string | null>(
    shippingMethods[0]?.id ?? null,
  );
  const [paymentId, setPaymentId] = useState<string | null>(
    paymentMethods[0]?.id ?? null,
  );
  const [message, setMessage] = useState<Message>(null);

  const setField = (k: RecipientField, v: string) => {
    setValues((p) => ({ ...p, [k]: v }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
    setMessage(null);
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (lines.length === 0)
      return setMessage({ type: "error", text: t.errors.emptyCart });

    const found = validateRecipient(values);
    setErrors(found);
    const bad = firstInvalidField(found);
    if (bad) {
      setMessage({ type: "error", text: t.errors.form });
      document.getElementById(`checkout-${bad}`)?.focus();
      return;
    }
    if (!shippingId)
      return setMessage({ type: "error", text: t.errors.shipping });
    if (!paymentId)
      return setMessage({ type: "error", text: t.errors.payment });

    // اینجا سفارشی ثبت نمی‌شود. وقتی قرارداد بک‌اند نهایی شد، فراخوانی ثبت سفارش به همین نقطه می‌آید.
    setMessage({ type: "info", text: t.action.notAvailable });
  };

  const field = (k: RecipientField, multiline = false) => {
    const f = t.recipient.fields[k];
    const required = REQUIRED_FIELDS.includes(k);
    const id = `checkout-${k}`;
    const err = errors[k];
    const common = {
      id,
      name: k,
      value: values[k],
      placeholder: f.placeholder,
      required,
      "aria-required": required,
      "aria-invalid": err ? true : undefined,
      "aria-describedby": err ? `${id}-error` : undefined,
    };
    return (
      <div
        key={k}
        className={
          k === "address" || k === "notes" ? "sm:col-span-2" : undefined
        }
      >
        <label htmlFor={id} className="mb-2 block text-sm font-medium">
          {f.label}
          {required ? (
            <span aria-hidden="true" className="text-destructive">
              {" "}
              *
            </span>
          ) : (
            <span className="text-muted-foreground">
              {" "}
              {t.recipient.optional}
            </span>
          )}
        </label>
        {multiline ? (
          <Textarea
            {...common}
            rows={3}
            onChange={(e) => setField(k, e.target.value)}
          />
        ) : (
          <Input
            {...common}
            type={inputMeta[k]?.type ?? "text"}
            inputMode={inputMeta[k]?.inputMode}
            autoComplete={inputMeta[k]?.autoComplete}
            dir={inputMeta[k]?.dir}
            className="h-11"
            onChange={(e) => setField(k, e.target.value)}
          />
        )}
        {err && (
          <p id={`${id}-error`} className="mt-1.5 text-sm text-destructive">
            {err}
          </p>
        )}
      </div>
    );
  };

  const sectionTitle = "mb-4 text-lg font-semibold";

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="grid gap-8 lg:grid-cols-[1fr_24rem] lg:items-start lg:gap-10"
    >
      <div className="space-y-10">
        <section aria-labelledby="recipient-title">
          <h2 id="recipient-title" className={sectionTitle}>
            {t.recipient.title}
          </h2>
          <p className="-mt-2 mb-4 text-sm text-muted-foreground">
            {t.recipient.requiredNote}
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {field("first_name")}
            {field("last_name")}
            {field("mobile")}
            {field("postal_code")}
            {field("province")}
            {field("city")}
            {field("address", true)}
            {field("building_number")}
            {field("unit_number")}
            {field("notes", true)}
          </div>
        </section>

        <fieldset>
          <legend className={sectionTitle}>{t.shipping.title}</legend>
          <div className="space-y-3">
            {shippingMethods.map((m) => (
              <OptionCard
                key={m.id}
                name="shipping"
                id={m.id}
                title={m.title}
                description={m.description}
                badge={t.shipping.pendingBadge}
                checked={shippingId === m.id}
                selectedLabel={t.payment.selected}
                onSelect={() => {
                  setShippingId(m.id);
                  setMessage(null);
                }}
              />
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className={sectionTitle}>{t.payment.title}</legend>
          <div className="space-y-3">
            {paymentMethods.map((m) => (
              <OptionCard
                key={m.id}
                name="payment"
                id={m.id}
                title={m.title}
                description={m.description}
                checked={paymentId === m.id}
                selectedLabel={t.payment.selected}
                onSelect={() => {
                  setPaymentId(m.id);
                  setMessage(null);
                }}
              />
            ))}
          </div>
        </fieldset>
      </div>

      <aside aria-labelledby="summary-title" className="lg:sticky lg:top-24">
        <div className="rounded-xl bg-card p-5 ring-1 ring-foreground/10">
          <CheckoutSummary lines={lines} />
          <Link href={"/payment/result?status=success"}>
            <Button
              type="submit"
              size="lg"
              className="mt-6 h-12 w-full text-base"
              disabled={lines.length === 0}
            >
              {t.action.submit}
            </Button>
          </Link>
          <div
            role={message?.type === "error" ? "alert" : "status"}
            aria-live="polite"
            className="mt-3 min-h-5 text-sm"
          >
            {message && (
              <p
                className={
                  message.type === "error"
                    ? "text-destructive"
                    : "text-muted-foreground"
                }
              >
                {message.text}
              </p>
            )}
          </div>
        </div>
      </aside>
    </form>
  );
}
