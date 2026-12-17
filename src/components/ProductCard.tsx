import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { Product } from "@/data/products";
import { productHref } from "@/lib/products";
import TyrePlaceholder from "./TyrePlaceholder";
import { ArrowIcon } from "./Button";

type ProductCardProps = {
  product: Product;
  rangeName?: string;
  headingLevel?: "h2" | "h3";
  /** Position in a grid, used to stagger the scroll reveal. */
  index?: number;
};

/**
 * Compact product card, matching the homepage tyre cards: photo on the stone
 * studio backdrop, then the model name and a red arrow. The whole card opens
 * the model; enquiries start from the product page.
 */
export default function ProductCard({ product, rangeName, headingLevel: Heading = "h3", index = 0 }: ProductCardProps) {
  const image = product.images.studio ?? product.images.main;
  const href = productHref(product);

  return (
    <article
      data-reveal
      style={{ "--reveal-delay": `${(index % 4) * 70}ms` } as CSSProperties}
      className="group relative flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-stone-200 bg-white shadow-[var(--shadow-card)] transition-[box-shadow,transform] duration-500 ease-out-soft hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
    >
      <div className="relative aspect-[6/5] overflow-hidden bg-stone-200">
        {image ? (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1320px) 310px, (min-width: 1024px) 24vw, (min-width: 640px) 32vw, 50vw"
            className="object-cover transition-transform duration-[900ms] ease-out-soft group-hover:scale-[1.05]"
          />
        ) : (
          <TyrePlaceholder surface="studio" />
        )}
      </div>

      <div className="flex flex-1 items-center justify-between gap-3 p-3.5 sm:p-[18px]">
        <div className="min-w-0">
          {rangeName && (
            <span className="block font-display text-[10.5px] font-bold uppercase leading-tight tracking-[0.14em] text-banff-red sm:text-[11px]">
              {rangeName}
            </span>
          )}
          <Heading className="font-display text-[15px] font-bold uppercase leading-tight tracking-[0.04em] text-ink sm:text-lg">
            <Link href={href} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
              {product.name}
            </Link>
          </Heading>
        </div>
        <span
          aria-hidden
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-banff-red text-white transition-colors duration-300 group-hover:bg-banff-red-dark sm:h-10 sm:w-10"
        >
          <ArrowIcon />
        </span>
      </div>
    </article>
  );
}
