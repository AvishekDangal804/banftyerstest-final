"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProductImage } from "@/data/products";
import TyrePlaceholder from "./TyrePlaceholder";

export default function ProductGallery({ images }: { images: ProductImage[] }) {
  const [active, setActive] = useState(0);
  const current = images[active];

  return (
    <div className="flex flex-col">
      {/* Never shorter than the photos' 6:5 shape, so no tyre is cropped top or bottom. */}
      <div className="relative flex-1 overflow-hidden bg-stone-200">
        <div aria-hidden className="aspect-[6/5]" />
        {current ? (
          <Image
            src={current.src}
            alt={current.alt}
            fill
            preload
            sizes="(min-width: 1920px) 960px, (min-width: 1024px) 50vw, 100vw"
            key={current.src}
            className={`animate-[page-in_0.5s_ease-out_both] ${current.fit === "contain" ? "object-contain p-8 md:p-12" : "object-cover"}`}
          />
        ) : (
          <TyrePlaceholder label="Photo coming soon" surface="studio" />
        )}
      </div>
      {images.length > 1 && (
        <ul className="grid grid-cols-4 gap-1 pt-1" aria-label="Product images">
          {images.map((img, i) => (
            <li key={img.src}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show image ${i + 1}: ${img.alt}`}
                aria-pressed={i === active}
                className={`relative block aspect-square w-full overflow-hidden border-2 bg-stone-100 transition-colors ${
                  i === active ? "border-charcoal-900" : "border-transparent hover:border-stone-300"
                }`}
              >
                <Image
                  src={img.src}
                  alt=""
                  fill
                  sizes="120px"
                  className={img.fit === "contain" ? "object-contain p-2" : "object-cover"}
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
