"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ChevronsUpDown } from "lucide-react";
import { shopContent as t } from "@/content/shop";
import { buildShopHref, type Ordering } from "@/lib/shop";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

interface Props {
  categories: { id: number | string; name: string; slug: string }[];
  selectedSlug?: string;
  search: string;
  ordering: Ordering;
  inStock: boolean;
}

export function CategoryPicker({
  categories,
  selectedSlug,
  search,
  ordering,
  inStock,
}: Props) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const selected = categories.find((c) => c.slug === selectedSlug);

  const go = (slug?: string) => {
    setOpen(false);
    router.push(
      buildShopHref({ categorySlug: slug, search, ordering, inStock }),
    );
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-label={t.category.button}
        className="flex h-11 w-full items-center justify-between rounded-md border border-input bg-background px-3 text-sm shadow-xs outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring sm:w-60"
      >
        <span className="truncate">
          {selected ? selected.name : t.category.all}
        </span>

        <ChevronsUpDown className="size-4 shrink-0 opacity-60" />
      </PopoverTrigger>

      <PopoverContent
        align="start"
        className="w-[var(--radix-popover-trigger-width)] min-w-60 p-0"
      >
        <Command>
          <CommandInput placeholder={t.category.searchPlaceholder} />

          <CommandList>
            <CommandEmpty>{t.category.empty}</CommandEmpty>

            <CommandGroup>
              <CommandItem
                value={t.category.all}
                onSelect={() => go(undefined)}
                className="min-h-10"
              >
                <Check
                  className={cn(
                    "size-4",
                    selectedSlug ? "opacity-0" : "opacity-100",
                  )}
                />
                {t.category.all}
              </CommandItem>

              {categories.map((c) => (
                <CommandItem
                  key={c.id}
                  value={c.name}
                  onSelect={() => go(c.slug)}
                  className="min-h-10"
                >
                  <Check
                    className={cn(
                      "size-4",
                      c.slug === selectedSlug ? "opacity-100" : "opacity-0",
                    )}
                  />
                  {c.name}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
