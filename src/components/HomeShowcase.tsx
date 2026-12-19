import type { CSSProperties } from "react";
import Image from "next/image";

type Item = { image: { src: string; alt: string } };

/**
 * The BANFF line-up: a grid of tyre photos (four per row on desktop) on the
 * stone studio backdrop. The photos are not links: the range cards above
 * already link each range once, and the section has its own "View all tyres".
 */
export default function HomeShowcase({ items }: { items: Pick<Item, "image">[] }) {
  return (
    <ul className="mt-8 grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4 lg:gap-5">
      {items.map((item, i) => (
        <li key={item.image.src} data-reveal style={{ "--reveal-delay": `${(i % 4) * 90}ms` } as CSSProperties}>
          {/* Gentle lift on hover. Kept on an inner element so it doesn't clash with the scroll reveal. */}
          <div className="relative aspect-[6/5] overflow-hidden rounded-[1.25rem] border border-stone-200 bg-stone-200 shadow-[var(--shadow-card)] transition-[translate,box-shadow] duration-500 ease-out-soft hover:-translate-y-1.5 hover:shadow-[var(--shadow-lift)]">
            <Image
              src={item.image.src}
              alt={item.image.alt}
              fill
              sizes="(min-width: 1320px) 310px, (min-width: 1024px) 24vw, 50vw"
              className="object-cover"
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
