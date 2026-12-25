import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "./Button";

export type MosaicRange = {
  slug: string;
  name: string;
  href: string;
  summary: string;
  count: number;
  image: { src: string; alt: string };
};

/** Crops that keep each vehicle and tyre whole in its panel. */
const POSITION: Record<string, string> = {
  "4x4-suv": "50% 40%",
  "passenger-touring": "50% 36%",
  commercial: "50% 36%",
  winter: "50% 36%",
};

/**
 * Tyre ranges as one block of photographs. Four make two uneven rows (wide,
 * narrow / narrow, wide); three sit side by side.
 */
export default function RangeMosaic({ ranges }: { ranges: MosaicRange[] }) {
  const three = ranges.length === 3;

  return (
    <ul className="grid gap-1 md:grid-cols-12">
      {ranges.map((range, i) => {
        const wide = i === 0 || i === 3;
        return (
          <li key={range.slug} className={three ? "md:col-span-4" : wide ? "md:col-span-7" : "md:col-span-5"}>
            <Link href={range.href} className="group flex h-full flex-col bg-charcoal-900 text-white">
              {/* Captions sit under the photos, so no tyre or vehicle is covered. */}
              <span
                className={`relative block overflow-hidden ${three ? "md:h-[min(25vw,335px)]" : "md:h-[min(33vw,425px)]"} ${range.slug === "winter" ? "aspect-[6/5]" : "aspect-[3/2]"} md:aspect-auto`}
              >
                <Image
                  src={range.image.src}
                  alt={range.image.alt}
                  fill
                  sizes={
                    wide
                      ? "(min-width: 1320px) 715px, (min-width: 768px) 58vw, 100vw"
                      : "(min-width: 1320px) 510px, (min-width: 768px) 42vw, 100vw"
                  }
                  style={{ objectPosition: POSITION[range.slug] ?? "50% 50%" }}
                  className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.03]"
                />
              </span>
              <div
                className={`flex flex-1 items-start justify-between gap-4 md:flex-col md:gap-2 ${three ? "" : "lg:flex-row lg:gap-4"} px-5 py-4 transition-colors duration-200 group-hover:bg-banff-red`}
              >
                <div>
                  <h3 className="font-display text-2xl font-extrabold uppercase leading-none lg:text-[1.75rem]">
                    {range.name}
                  </h3>
                  <span className="mt-1.5 block text-[15px] leading-snug text-white/85">{range.summary}</span>
                </div>
                <span className="flex shrink-0 items-center gap-2 pt-1 text-[15px] font-semibold">
                  {range.count} models <ArrowIcon />
                </span>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
