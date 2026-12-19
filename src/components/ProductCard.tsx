import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { Product } from "@/data/products";
import { productHref } from "@/lib/products";
import TyrePlaceholder from "./TyrePlaceholder";
import { ArrowIcon } from "./Button";

/**
 * Card label: the tyre's own catalogue classification (the factory catalogue
 * codes spelled out), so cards in the same range don't all repeat the range name.
 */
const CLASSIFICATION: Record<string, string> = {
  AT: "All-terrain",
  HP: "High performance",
  UHP: "Ultra-high performance",
  LTR: "Light truck radial",
  ST: "Special trailer",
  SUV: "SUV",
  TAXI: "Taxi",
  WINTER: "Winter",
};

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
  const label = (product.category && CLASSIFICATION[product.category]) || rangeName;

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

      <div className="flex flex-1 flex-col gap-3 p-3.5 sm:p-[18px]">
        <div className="min-w-0">
          {label && (
            <span className="mb-1 block font-body text-[11px] font-medium uppercase leading-tight tracking-[0.14em] text-banff-red">
              {label}
            </span>
          )}
          <Heading className="font-display text-[17px] font-bold uppercase leading-tight tracking-[0.02em] text-ink sm:text-[22px]">
            <Link href={href} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
              {product.name}
            </Link>
          </Heading>
          <p className="mt-1.5 line-clamp-2 text-[13px] leading-snug text-stone-600 sm:text-sm">{product.summary}</p>
        </div>
        <div className="mt-auto flex items-center justify-between gap-2">
          {/* Sits above the card-wide link so it opens the enquiry form instead of the tyre page. */}
          <Link
            href={`/contact?product=${encodeURIComponent(product.slug)}`}
            className="relative z-[1] inline-flex h-10 items-center rounded-full border border-stone-300 px-3.5 font-body text-[13px] font-semibold uppercase tracking-[0.06em] text-ink transition-colors hover:border-banff-red hover:text-banff-red sm:px-4 sm:text-[14px]"
          >
            Enquire
          </Link>
          <span
            aria-hidden
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-banff-red text-white transition-colors duration-300 group-hover:bg-banff-red-dark"
          >
            <ArrowIcon />
          </span>
        </div>
      </div>
    </article>
  );
}
