"use client";

import { useId, useState } from "react";
import {
  ChevronDown,
  Coffee,
  CreditCard,
  LifeBuoy,
  Pencil,
  ShoppingBag,
  Truck,
  UserRound,
  type LucideIcon,
} from "lucide-react";

import { LocalizedText } from "@/components/shared/localized-text";
import type {
  FaqCategory,
  FaqCategoryId,
  FaqIconName,
  FaqItem,
} from "@/content/faq";
import { cn } from "@/lib/utils";

const ICONS: Record<FaqIconName, LucideIcon> = {
  coffee: Coffee,
  "shopping-bag": ShoppingBag,
  "credit-card": CreditCard,
  truck: Truck,
  user: UserRound,
  "life-buoy": LifeBuoy,
};

interface FaqExplorerProps {
  categories: FaqCategory[];
  items: FaqItem[];
  navLabel: string;
  placeholderBadge: string;
}

export function FaqExplorer({
  categories,
  items,
  navLabel,
  placeholderBadge,
}: FaqExplorerProps) {
  const [active, setActive] = useState<FaqCategoryId>(categories[0]?.id);
  const [openId, setOpenId] = useState<string | null>(null);

  const generatedId = useId();

  if (!categories.length) return null;

  const activeCategory =
    categories.find((category) => category.id === active) ?? categories[0];

  const visible = items.filter((item) => item.category === activeCategory.id);

  function selectCategory(id: FaqCategoryId) {
    setActive(id);
    setOpenId(null);
  }

  return (
    <div className="grid min-w-0 grid-cols-1 gap-6 md:gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Categories */}
      <nav aria-label={navLabel} className="min-w-0 lg:col-span-4">
        <ul
          className={cn(
            "flex min-w-0 gap-2",
            "overflow-x-auto overscroll-x-contain",
            "px-5 py-1 -mx-5",
            "sm:px-8 sm:-mx-8",
            "md:grid md:grid-cols-2 md:overflow-visible",
            "md:px-0 md:mx-0",
            "lg:sticky lg:top-24 lg:flex lg:flex-col",
          )}
          style={{ scrollbarWidth: "none" }}
        >
          {categories.map((category) => {
            const Icon = ICONS[category.icon];
            const selected = category.id === active;

            return (
              <li key={category.id} className="min-w-0 shrink-0 md:shrink">
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => selectCategory(category.id)}
                  className={cn(
                    "font-persian flex w-full items-center gap-2.5",
                    "rounded-lg px-3 py-3 text-sm font-medium",
                    "text-start transition-colors",
                    "outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    "md:justify-start md:px-3",
                    "lg:gap-3 lg:px-4",
                    selected
                      ? "bg-primary text-primary-foreground"
                      : "bg-card text-foreground ring-1 ring-foreground/10 hover:bg-secondary",
                  )}
                >
                  <Icon
                    aria-hidden="true"
                    className="size-4 shrink-0"
                    strokeWidth={1.75}
                  />

                  <span className="whitespace-nowrap md:whitespace-normal">
                    {category.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Questions */}
      <section
        aria-labelledby={`${generatedId}-title`}
        className="min-w-0 lg:col-span-8"
      >
        <h2
          id={`${generatedId}-title`}
          className="font-persian mb-4 text-lg font-semibold sm:text-xl"
        >
          {activeCategory.label}
        </h2>

        {visible.length > 0 ? (
          <ul className="min-w-0 overflow-hidden rounded-xl bg-card px-4 ring-1 ring-foreground/10 sm:px-5 md:px-6 lg:px-8">
            {visible.map((item) => {
              const open = openId === item.id;
              const triggerId = `${generatedId}-${item.id}-trigger`;
              const panelId = `${generatedId}-${item.id}-panel`;

              return (
                <li key={item.id} className="min-w-0 border-b last:border-b-0">
                  <h3>
                    <button
                      type="button"
                      id={triggerId}
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setOpenId(open ? null : item.id)}
                      className={cn(
                        "font-persian flex w-full min-w-0",
                        "items-start justify-between gap-3",
                        "py-4 text-start text-sm font-semibold",
                        "leading-7 transition-colors",
                        "outline-none hover:text-muted-foreground",
                        "focus-visible:ring-2 focus-visible:ring-ring",
                        "sm:gap-4 sm:py-5 sm:text-base",
                        "lg:text-lg lg:leading-8",
                      )}
                    >
                      <span className="min-w-0 flex-1 break-words">
                        {item.question}
                      </span>

                      <ChevronDown
                        aria-hidden="true"
                        className={cn(
                          "mt-1 size-5 shrink-0",
                          "text-muted-foreground",
                          "transition-transform duration-300",
                          "motion-reduce:transition-none",
                          open && "rotate-180",
                        )}
                      />
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    inert={!open}
                    className={cn(
                      "grid min-w-0 transition-[grid-template-rows]",
                      "duration-300 ease-out",
                      "motion-reduce:transition-none",
                      open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                  >
                    <div className="min-w-0 overflow-hidden">
                      <div className="pb-5 sm:pb-6">
                        {item.isPlaceholder ? (
                          <div
                            data-placeholder="true"
                            className={cn(
                              "flex min-w-0 flex-col items-start",
                              "gap-2 rounded-lg border border-dashed",
                              "border-foreground/25 bg-secondary/40",
                              "px-3 py-3 sm:px-4",
                            )}
                          >
                            <LocalizedText
                              as="p"
                              text={item.answer}
                              className="text-sm leading-7 text-muted-foreground sm:text-base"
                            />

                            <span className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-secondary px-2.5 py-1 text-xs font-medium">
                              <Pencil
                                aria-hidden="true"
                                className="size-3 shrink-0"
                                strokeWidth={1.75}
                              />

                              <LocalizedText
                                as="span"
                                text={placeholderBadge}
                              />
                            </span>
                          </div>
                        ) : (
                          <LocalizedText
                            as="p"
                            text={item.answer}
                            className="text-sm leading-7 text-foreground/85 sm:text-base sm:leading-8"
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="rounded-xl bg-card px-5 py-8 text-center text-sm text-muted-foreground ring-1 ring-foreground/10">
            سؤالی در این دسته‌بندی وجود ندارد.
          </div>
        )}
      </section>
    </div>
  );
}
