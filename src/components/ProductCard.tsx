import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { Product } from "@/data/products";
import { productHref } from "@/lib/products";
import { ArrowIcon } from "./Button";
import TyrePlaceholder from "./TyrePlaceholder";

type ProductCardProps = {
  product: Product;
  rangeName?: string;
  headingLevel?: "h2" | "h3";
  /** Position in a grid, used to stagger the scroll reveal. */
  index?: number;
};

export default function ProductCard({ product, rangeName, headingLevel: Heading = "h3", index = 0 }: ProductCardProps) {
  const image = product.images.main;

  return (
    <Link
      href={productHref(product)}
      data-reveal
      style={{ "--reveal-delay": `${(index % 3) * 90}ms` } as CSSProperties}
      className="group flex h-full flex-row overflow-hidden rounded-[1.25rem] border border-stone-200 bg-white transition-[box-shadow,border-color] duration-500 ease-out-soft hover:border-stone-300 hover:shadow-[var(--shadow-lift)] sm:flex-col"
    >
      <div className="relative min-h-40 w-[38%] shrink-0 overflow-hidden bg-stone-100 sm:aspect-[4/3] sm:min-h-0 sm:w-auto">
        {image ? (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1320px) 420px, (min-width: 1024px) 31vw, (min-width: 640px) 48vw, 40vw"
            className={`transition-transform duration-[900ms] ease-out-soft group-hover:scale-[1.045] ${
              image.fit === "contain" ? "object-contain p-8" : "object-cover"
            }`}
          />
        ) : (
          <TyrePlaceholder />
        )}
        {rangeName && (
          <span className="absolute left-4 top-4 hidden rounded-full bg-white/95 px-3 py-1 font-display text-[12px] font-semibold uppercase tracking-[0.14em] text-ink shadow-sm sm:block">
            {rangeName}
          </span>
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-3 p-4 sm:gap-4 sm:p-6 lg:p-7">
        <div className="flex flex-col gap-1.5 sm:gap-2">
          <Heading className="font-display text-xl font-bold leading-tight tracking-[-0.01em] text-ink sm:text-[1.65rem]">
            {product.name}
          </Heading>
          <p className="line-clamp-2 text-sm leading-relaxed text-stone-600 sm:line-clamp-none sm:text-[15px]">
            {product.summary}
          </p>
        </div>
        <dl className="mt-auto border-t border-stone-200 pt-3 text-sm sm:pt-4">
          <dt className="font-display text-[12px] font-semibold uppercase tracking-[0.16em] text-stone-500">Application</dt>
          <dd className="mt-1 text-ink">{product.application}</dd>
        </dl>
        <span className="flex items-center justify-between text-sm font-semibold text-ink sm:text-[15px]">
          <span className="transition-colors duration-300 group-hover:text-banff-red">View details</span>
          <span
            aria-hidden
            className="hidden h-10 w-10 items-center justify-center rounded-full border border-stone-300 transition-[background-color,border-color,color] duration-300 group-hover:border-banff-red group-hover:bg-banff-red group-hover:text-white sm:inline-flex"
          >
            <ArrowIcon className="group-hover:translate-x-0" />
          </span>
        </span>
      </div>
    </Link>
  );
}
