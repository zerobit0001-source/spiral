"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { CircleAlert, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LocalizedText } from "@/components/shared/localized-text";
import { contactContent, type ContactFieldName } from "@/content/contact";
import { cn } from "@/lib/utils";

type Values = Record<ContactFieldName, string>;
type Errors = Partial<Record<ContactFieldName, string>>;

const EMPTY: Values = { name: "", email: "", subject: "", message: "" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const { form } = contactContent;

function validate(values: Values): Errors {
  const errors: Errors = {};
  for (const name of form.fieldOrder) {
    const value = values[name].trim();
    if (!value) {
      errors[name] = form.fields[name].requiredError;
    } else if (name === "email" && !EMAIL_PATTERN.test(value)) {
      errors[name] = form.fields.email.invalidError;
    }
  }
  return errors;
}

const controlClass = "font-persian h-11 text-base";
const textareaClass =
  "font-persian min-h-36 w-full resize-y rounded-md border border-input bg-transparent px-2.5 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 md:text-sm";

/**
 * Frontend-only contact form. Validates on the client and shows a demo
 * message. Nothing is sent anywhere.
 */
export function ContactForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [demoDone, setDemoDone] = useState(false);

  const hasErrors = Object.keys(errors).length > 0;

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const name = event.target.name as ContactFieldName;
    const value = event.target.value;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
    setDemoDone(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);

    const firstInvalid = form.fieldOrder.find((name) => found[name]);
    if (firstInvalid) {
      setDemoDone(false);
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }

    // Frontend-only: no request is made. Reset and show the demo notice.
    setValues(EMPTY);
    setDemoDone(true);
  }

  function renderField(name: ContactFieldName) {
    const field = form.fields[name];
    const id = `contact-${name}`;
    const errorId = `${id}-error`;
    const error = errors[name];

    const shared = {
      id,
      name,
      value: values[name],
      onChange: handleChange,
      placeholder: field.placeholder,
      "aria-required": true as const,
      "aria-invalid": error ? (true as const) : undefined,
      "aria-describedby": error ? errorId : undefined,
    };

    return (
      <div
        key={name}
        className={cn(
          "flex flex-col gap-2",
          name === "subject" || name === "message"
            ? "md:col-span-2"
            : undefined,
        )}
      >
        <label htmlFor={id} className="font-persian text-sm font-medium">
          {field.label}
          <span aria-hidden="true" className="ms-1 text-destructive">
            *
          </span>
          <span className="sr-only"> ({form.requiredMark})</span>
        </label>

        {name === "message" ? (
          <textarea {...shared} rows={6} className={textareaClass} />
        ) : name === "email" ? (
          // Email addresses are LTR; keep them aligned to the reading edge.
          <Input
            {...shared}
            type="email"
            inputMode="email"
            autoComplete="email"
            dir="ltr"
            className={cn(controlClass, "text-right")}
          />
        ) : (
          <Input
            {...shared}
            type="text"
            autoComplete={name === "name" ? "name" : "off"}
            className={controlClass}
          />
        )}

        {error ? (
          <p
            id={errorId}
            className="font-persian flex items-start gap-1.5 text-sm text-destructive"
          >
            <CircleAlert aria-hidden="true" className="mt-1 size-4 shrink-0" />
            <span>{error}</span>
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      aria-labelledby="contact-form-title"
      className="flex flex-col gap-6"
    >
      <div className="grid gap-6 md:grid-cols-2">
        {form.fieldOrder.map(renderField)}
      </div>

      <div aria-live="polite" className="flex flex-col gap-4">
        {hasErrors ? (
          <p className="font-persian flex items-start gap-2 rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">
            <CircleAlert aria-hidden="true" className="mt-1 size-4 shrink-0" />
            <span>{form.errorSummary}</span>
          </p>
        ) : null}

        {demoDone ? (
          <div
            role="status"
            className="flex items-start gap-3 rounded-lg border border-dashed border-foreground/25 bg-secondary/50 px-4 py-3"
          >
            <Info
              aria-hidden="true"
              className="mt-1 size-4 shrink-0 text-foreground"
            />
            <LocalizedText
              as="p"
              text={form.demoSuccess}
              className="text-sm leading-7 text-foreground"
            />
          </div>
        ) : null}
      </div>

      <Button
        type="submit"
        size="lg"
        className="h-12 w-full px-8 text-base sm:w-auto sm:self-start"
      >
        <LocalizedText
          as="span"
          text={form.submitLabel}
          className="font-medium"
        />
      </Button>
    </form>
  );
}
