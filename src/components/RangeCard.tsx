import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { ProductRange } from "@/data/ranges";
import { rangeHref } from "@/lib/products";
import { ArrowIcon } from "./Button";

/** Large photographic category card linking to a tyre range. */
export default function RangeCard({
  range,
  modelCount,
  models = [],
  headingLevel: Heading = "h3",
  wide = false,
  index = 0,
  sizes,
}: {
  range: ProductRange;
  modelCount: number;
  /** Model names to list along the bottom of the card. */
  models?: string[];
  headingLevel?: "h2" | "h3";
  /** Landscape shape for two-up rows, so the cards don't grow very tall. */
  wide?: boolean;
  /** Position in a grid, used to stagger the scroll reveal. */
  index?: number;
  sizes?: string;
}) {
  return (
    <Link
      href={rangeHref(range)}
      data-reveal
      style={{ "--reveal-delay": `${index * 100}ms` } as CSSProperties}
      className={`group relative isolate flex flex-col justify-end overflow-hidden rounded-[1.25rem] bg-charcoal-900 text-white ${
        wide ? "aspect-[16/11] lg:aspect-[16/10]" : "aspect-[16/11] sm:aspect-[3/4]"
      }`}
    >
      <Image
        src={range.image.src}
        alt={range.image.alt}
        fill
        sizes={sizes ?? (wide ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 1320px) 310px, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw")}
        className="-z-10 object-cover transition-transform duration-[1200ms] ease-out-soft group-hover:scale-[1.06]"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(14,15,17,0.95)_0%,rgba(14,15,17,0.55)_42%,transparent_72%),linear-gradient(180deg,rgba(14,15,17,0.55)_0%,transparent_28%)]" />

      <span className="absolute left-5 top-5 z-[1] flex items-baseline gap-2 font-display md:left-6 md:top-6">
        <span className="text-[2rem] font-extrabold leading-none md:text-[2.25rem]">{String(modelCount).padStart(2, "0")}</span>
        <span className="font-body text-[12px] font-medium uppercase tracking-[0.14em] text-white/75">
          {modelCount === 1 ? "model" : "models"}
        </span>
      </span>

      <div className="flex flex-col p-5 md:p-6">
        <Heading className="font-display text-[1.625rem] font-extrabold uppercase leading-[0.95] md:text-[1.75rem]">
          {range.name}
        </Heading>
        <p className="mt-2.5 hidden text-[15px] leading-relaxed text-white/75 lg:block">{range.summary}</p>
        {models.length > 0 && (
          <p className="mt-3 hidden border-t border-white/15 pt-3 font-body text-[12px] font-medium uppercase tracking-[0.08em] text-white/60 md:block">
            {models.length > 7 ? `${models.slice(0, 6).join(" · ")} + ${models.length - 6} more` : models.join(" · ")}
          </p>
        )}
        <span className="mt-4 inline-flex w-fit items-center gap-2.5 rounded-full bg-banff-red px-5 py-2.5 font-body text-[14px] font-semibold uppercase tracking-[0.06em] transition-colors duration-300 group-hover:bg-banff-red-dark">
          Explore range
          <ArrowIcon />
        </span>
      </div>
    </Link>
  );
}
