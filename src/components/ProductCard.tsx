import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { Product } from "@/data/products";
import { productHref } from "@/lib/products";
import TyrePlaceholder from "./TyrePlaceholder";

type ProductCardProps = {
  product: Product;
  rangeName?: string;
  headingLevel?: "h2" | "h3";
  /** Position in a grid, used to stagger the scroll reveal. */
  index?: number;
};

/**
 * Compact product card on BANFF's red studio photography. The whole card
 * opens the model; the round envelope button opens a product enquiry with the
 * model preselected.
 */
export default function ProductCard({ product, rangeName, headingLevel: Heading = "h3", index = 0 }: ProductCardProps) {
  const image = product.images.studio ?? product.images.main;
  const href = productHref(product);

  return (
    <article
      data-reveal
      style={{ "--reveal-delay": `${(index % 4) * 70}ms` } as CSSProperties}
      className="group relative flex h-full flex-col overflow-hidden rounded-[1.15rem] border border-stone-200 bg-white transition-[box-shadow,transform,border-color] duration-500 ease-out-soft hover:-translate-y-1 hover:border-stone-300 hover:shadow-[var(--shadow-lift)]"
    >
      <div className="relative aspect-[6/5] overflow-hidden bg-banff-red-800">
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

      <div className="flex flex-1 flex-col p-3.5 sm:p-[18px]">
        {rangeName && (
          <span className="font-display text-[10.5px] font-bold uppercase leading-tight tracking-[0.14em] text-banff-red sm:text-[12px] sm:tracking-[0.16em]">
            {rangeName}
          </span>
        )}
        <Heading className="mt-1 font-display text-[1.15rem] font-bold leading-[1.05] text-ink sm:text-[1.55rem]">
          <Link href={href} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            {product.name}
          </Link>
        </Heading>
        <p className="mt-1.5 hidden text-[14px] leading-relaxed text-stone-600 sm:line-clamp-2">
          {product.summary}
        </p>
        <div className="mt-auto">
        <dl className="hidden border-t border-stone-200 pt-2.5 text-[13.5px] sm:mt-3 sm:block">
          <dt className="font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-500">Application</dt>
          <dd className="mt-0.5 text-ink">{product.application}</dd>
        </dl>
        <div className="flex items-center justify-between pt-3 sm:mt-3 sm:pt-0">
          <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink sm:text-[14.5px]">
            View details
            <span aria-hidden className="text-banff-red transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </span>
          <Link
            href={`/contact?product=${encodeURIComponent(product.slug)}`}
            aria-label={`Product enquiry: ${product.name}`}
            className="relative z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-300 text-ink transition-colors duration-300 hover:border-banff-red hover:bg-banff-red hover:text-white group-hover:border-banff-red sm:h-10 sm:w-10"
          >
            <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
              <path d="M4 6h16v12H4z" />
              <path d="m4 7 8 6 8-6" />
            </svg>
          </Link>
        </div>
        </div>
      </div>
    </article>
  );
}
