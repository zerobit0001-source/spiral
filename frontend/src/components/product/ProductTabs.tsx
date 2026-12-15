import { productContent as t } from "@/content/product";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { ProductDetail } from "@/types";

function Paragraphs({ text }: { text: string }) {
  return (
    <div className="max-w-2xl space-y-4 leading-8 text-muted-foreground">
      {text.split(/\n{2,}/).map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}

export function ProductTabs({ product }: { product: ProductDetail }) {
  // متن‌ها plain text هستند؛ هیچ HTML‌ای رندر نمی‌شود
  const tabs = [
    product.description.trim() && {
      value: "description",
      label: t.tabs.description,
      body: <Paragraphs text={product.description} />,
    },
    product.story.trim() && {
      value: "story",
      label: t.tabs.story,
      body: <Paragraphs text={product.story} />,
    },
    product.attributes.length > 0 && {
      value: "attributes",
      label: t.tabs.attributes,
      body: (
        <dl className="grid gap-px overflow-hidden rounded-xl bg-border sm:grid-cols-2">
          {product.attributes.map((a) => (
            <div key={a.slug} className="bg-card p-4">
              <dt className="text-sm text-muted-foreground">{a.name}</dt>
              <dd className="mt-1 font-medium">{a.value}</dd>
            </div>
          ))}
        </dl>
      ),
    },
  ].filter((x): x is { value: string; label: string; body: React.ReactNode } =>
    Boolean(x),
  );

  if (tabs.length === 0) return null;
  return (
    <section aria-label={t.tabs.label} className="mt-14 md:mt-20">
      {/* ریشه ستونی: لیست تب‌ها بالا، محتوا زیر آن */}
      <Tabs
        dir="rtl"
        orientation="horizontal"
        defaultValue={tabs[0].value}
        className="flex w-full flex-col items-stretch gap-6"
      >
        <TabsList className="h-auto w-full justify-start sm:w-fit">
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="flex-1 whitespace-normal px-3 py-2 text-xs sm:flex-none sm:px-5 sm:text-sm"
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {tabs.map((tab) => (
          <TabsContent
            key={tab.value}
            value={tab.value}
            className="w-full flex-none"
          >
            {tab.body}
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}
