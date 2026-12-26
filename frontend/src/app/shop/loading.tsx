import { Container } from "@/components/shared/Container";
import { shopContent as t } from "@/content/shop";

export default function ShopLoading() {
  return (
    <Container
      role="status"
      aria-label={t.loading}
      className="px-5 pb-20 pt-8 md:px-8 md:pt-12"
    >
      <div className="h-9 w-64 animate-pulse rounded-md bg-muted" />
      <div className="mt-6 h-11 w-full animate-pulse rounded-md bg-muted" />
      <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
        {Array.from({ length: 8 }, (_, i) => (
          <li
            key={i}
            className="aspect-[3/4] animate-pulse rounded-xl bg-muted"
          />
        ))}
      </ul>
    </Container>
  );
}
