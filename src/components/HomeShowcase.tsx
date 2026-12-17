import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "./Button";

type Item = { label: string; href: string; image: { src: string; alt: string } };

/** Grid of tyre photos (four per row on desktop) on the stone studio backdrop, each linking to a range. */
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
            </div>
            <div className="flex flex-1 items-center justify-between gap-3 p-3.5 sm:p-[18px]">
              <span className="font-display text-[15px] font-bold uppercase leading-tight tracking-[0.04em] text-ink sm:text-lg">
                {item.label}
              </span>
              <span
                aria-hidden
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-banff-red text-white transition-colors duration-300 group-hover:bg-banff-red-dark sm:h-10 sm:w-10"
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
