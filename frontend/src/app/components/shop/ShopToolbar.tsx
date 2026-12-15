"use client";

import { type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { shopContent as t } from "@/content/shop";
import { buildShopHref, ORDERINGS, type Ordering } from "@/lib/shop";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetClose, SheetContent, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export interface ShopState {
  categorySlug?: string;
  search: string;
  ordering: Ordering;
  inStock: boolean;
}

function useShopNav(state: ShopState) {
  const router = useRouter();
  // هر تغییر فیلتر، صفحه را به ۱ برمی‌گرداند (page در href نمی‌آید)
  return (patch: Partial<ShopState>) =>
    router.push(buildShopHref({ ...state, ...patch }), { scroll: false });
}

function FilterControls({ state, idPrefix }: { state: ShopState; idPrefix: string }) {
  const nav = useShopNav(state);
  return (
    <>
      <div className="flex flex-col gap-2 md:w-52">
        <label htmlFor={`${idPrefix}-sort`} className="text-sm font-medium md:sr-only">{t.filters.sortLabel}</label>
        <Select value={state.ordering} onValueChange={(v) => nav({ ordering: v as Ordering })}>
          <SelectTrigger id={`${idPrefix}-sort`} aria-label={t.filters.sortLabel} className="h-11 w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {ORDERINGS.map((o) => (
              <SelectItem key={o} value={o}>{t.ordering[o]}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex min-h-11 items-center gap-2">
        <Checkbox id={`${idPrefix}-stock`} checked={state.inStock}
          onCheckedChange={(v) => nav({ inStock: v === true })} />
        <label htmlFor={`${idPrefix}-stock`} className="cursor-pointer text-sm">{t.filters.inStockLabel}</label>
      </div>
    </>
  );
}

export function ShopToolbar({ state }: { state: ShopState }) {
  const nav = useShopNav(state);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const value = String(new FormData(e.currentTarget).get("search") ?? "").trim();
    nav({ search: value }); // مقدار خالی = برگشت به مسیر بدون search
  };

  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-4">
      <form onSubmit={onSubmit} role="search" className="flex flex-1 gap-2">
        <div className="relative flex-1">
          <label htmlFor="shop-search" className="sr-only">{t.search.label}</label>
          <Search aria-hidden="true" className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          {/* key باعث می‌شود با تغییر URL مقدار فیلد هم‌گام شود */}
          <Input key={state.search} id="shop-search" name="search" type="search" defaultValue={state.search}
            placeholder={t.search.placeholder} autoComplete="off" className="h-11 ps-10" />
        </div>
        {state.search && (
          <Button type="button" variant="ghost" size="icon" aria-label={t.search.clear}
            className="size-11" onClick={() => nav({ search: "" })}>
            <X className="size-4" />
          </Button>
        )}
        <Button type="submit" className="h-11 px-5">{t.search.submit}</Button>
      </form>

      {/* دسکتاپ: نوار فشرده */}
      <div className="hidden items-center gap-4 md:flex">
        <FilterControls state={state} idPrefix="d" />
      </div>

      {/* موبایل: پنل فیلتر */}
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" className="h-11 gap-2 md:hidden">
            <SlidersHorizontal className="size-4" />
            {t.filters.open}
          </Button>
        </SheetTrigger>
        <SheetContent side="right" className="w-[86%] max-w-sm">
          <SheetHeader><SheetTitle>{t.filters.title}</SheetTitle></SheetHeader>
          <div className="flex flex-col gap-5 px-4">
            <FilterControls state={state} idPrefix="m" />
          </div>
          <SheetFooter>
            <SheetClose asChild><Button className="h-11 w-full">{t.filters.apply}</Button></SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
}
