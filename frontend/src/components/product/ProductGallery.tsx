"use client";

import { useState } from "react";
import Image from "next/image";
import { Coffee } from "lucide-react";
import { productContent as t } from "@/content/product";
import { sortImages } from "@/lib/product";
import type { ProductImage } from "@/types";

export function ProductGallery({ images, name }: { images: ProductImage[]; name: string }) {
  const sorted = sortImages(images);
  const [activeId, setActiveId] = useState<number | null>(null);
  const active = sorted.find((i) => i.id === activeId) ?? sorted[0];

  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-xl bg-muted ring-1 ring-foreground/10">
        {active ? (
          <Image key={active.id} src={active.image} alt={active.alt_text || name} fill priority
            sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
        ) : (
          <div role="img" aria-label={t.gallery.fallback}
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-muted-foreground">
            <Coffee className="size-12" strokeWidth={1.3} />
            <span className="font-english text-sm tracking-[0.2em]">SPIRAL COFFEE</span>
          </div>
        )}
      </div>

      {sorted.length > 1 && (
        <ul aria-label={t.gallery.thumbnails} className="mt-3 flex gap-3 overflow-x-auto pb-1">
          {sorted.map((img) => {
            const isActive = img.id === active?.id;
            return (
              <li key={img.id} className="shrink-0">
                <button type="button" aria-pressed={isActive} aria-label={`${t.gallery.show}: ${img.alt_text || name}`}
                  onClick={() => setActiveId(img.id)}
                  className={`relative block size-16 overflow-hidden rounded-lg bg-muted sm:size-20 ${
                    isActive ? "ring-2 ring-primary ring-offset-2 ring-offset-background" : "opacity-70 ring-1 ring-border hover:opacity-100"
                  }`}>
                  <Image src={img.image} alt="" fill sizes="80px" className="object-cover" />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
