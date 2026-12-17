import { Check } from "lucide-react";

/** کارت انتخاب به‌شکل radio واقعی؛ انتخاب با آیکون و متن هم نشان داده می‌شود، نه فقط رنگ. */
export function OptionCard({
  name, id, title, description, badge, checked, selectedLabel, onSelect,
}: {
  name: string; id: string; title: string; description: string; badge?: string;
  checked: boolean; selectedLabel: string; onSelect: () => void;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-border bg-card p-4 transition-colors has-[:checked]:border-primary has-[:checked]:ring-1 has-[:checked]:ring-primary has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring">
      <input type="radio" name={name} value={id} checked={checked} onChange={onSelect} className="sr-only" />
      <span aria-hidden="true"
        className={`mt-1 flex size-5 shrink-0 items-center justify-center rounded-full border ${checked ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>
        {checked && <Check className="size-3" />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-2">
          <span className="font-medium">{title}</span>
          {badge && <span className="rounded-full bg-secondary px-2 py-0.5 text-xs text-secondary-foreground">{badge}</span>}
          {checked && <span className="text-xs text-muted-foreground">{selectedLabel}</span>}
        </span>
        <span className="mt-1 block text-sm leading-6 text-muted-foreground">{description}</span>
      </span>
    </label>
  );
}
