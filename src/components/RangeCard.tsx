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
  headingLevel: Heading = "h3",
  wide = false,
  index = 0,
  sizes,
}: {
  range: ProductRange;
  modelCount: number;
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
      style={{ "--reveal-delay": `${index * 110}ms` } as CSSProperties}
      className={`group relative isolate flex flex-col justify-end overflow-hidden rounded-[1.5rem] bg-charcoal-900 p-6 text-white md:p-8 ${
        wide ? "aspect-[4/5] sm:aspect-[4/3] lg:aspect-[16/10]" : "aspect-[4/5] sm:aspect-[4/3] md:aspect-[3/4] lg:aspect-[4/5]"
      }`}
    >
      <Image
        src={range.image.src}
        alt={range.image.alt}
        fill
        sizes={sizes ?? (wide ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 1320px) 420px, (min-width: 768px) 33vw, 100vw")}
        className="-z-10 object-cover transition-transform duration-[1200ms] ease-out-soft group-hover:scale-[1.06]"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal-950/90 via-charcoal-950/35 to-transparent" />

      <span className="absolute left-6 top-6 rounded-full bg-white/90 px-3 py-1 font-display text-[12px] font-semibold uppercase tracking-[0.16em] text-ink backdrop-blur md:left-8 md:top-8">
        {modelCount} {modelCount === 1 ? "model" : "models"}
      </span>

      <div className="flex flex-col gap-3">
        <Heading className="font-display text-[2rem] font-bold leading-[0.95] tracking-[-0.015em] md:text-[2.5rem]">
          {range.name}
        </Heading>
        <p className="max-w-sm text-[15px] leading-relaxed text-white/75">{range.summary}</p>
        <span className="mt-3 inline-flex w-fit items-center gap-2.5 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink transition-colors duration-300 group-hover:bg-banff-red group-hover:text-white">
          Explore range
          <ArrowIcon />
        </span>
      </div>
    </Link>
  );
}
