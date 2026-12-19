import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "./Button";

type Item = { label: string; href: string; image: { src: string; alt: string } };

/** Grid of tyre photos (four per row on desktop) on the stone studio backdrop, each linking to its range. */
export default function HomeShowcase({ items }: { items: Item[] }) {
  return (
    <ul className="mt-8 grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4 lg:gap-5">
      {items.map((item, i) => (
        <li key={item.image.src}>
          <Link
            href={item.href}
            data-reveal
            style={{ "--reveal-delay": `${(i % 4) * 90}ms` } as CSSProperties}
            className="group flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-stone-200 bg-white shadow-[var(--shadow-card)] transition-[box-shadow,transform] duration-500 ease-out-soft hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
          >
            <div className="relative aspect-[6/5] overflow-hidden bg-stone-200">
              <Image
                src={item.image.src}
                alt={item.image.alt}
                fill
                sizes="(min-width: 1320px) 310px, (min-width: 1024px) 24vw, 50vw"
                className="object-cover transition-transform duration-[900ms] ease-out-soft group-hover:scale-[1.05]"
              />
              {/* No repeated range names under the photos: the link is named for screen readers only. */}
              <span className="sr-only">View {item.label} tyres</span>
              <span
                aria-hidden
                className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-banff-red text-white shadow-[0_8px_18px_-8px_rgba(215,25,32,0.8)] transition-colors duration-300 group-hover:bg-banff-red-dark sm:bottom-4 sm:right-4 sm:h-10 sm:w-10"
              >
                <ArrowIcon />
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
