import Link from "next/link";
import { productContent as t } from "@/content/product";
import { buttonVariants } from "@/components/ui/button";

export default function ProductNotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-24 text-center">
      <h1 className="text-2xl font-bold">{t.notFound.title}</h1>
      <p className="mt-3 leading-8 text-muted-foreground">{t.notFound.text}</p>
      <Link href="/shop" className={buttonVariants() + " mt-8 h-11 px-6"}>{t.notFound.cta}</Link>
    </div>
  );
}
