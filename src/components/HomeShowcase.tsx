import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "./Button";

type Item = { label: string; href: string; image: { src: string; alt: string } };

/**
 * The BANFF line-up: eight tyre photos set edge to edge as one wall (four per
 * row on desktop). Each photo opens its range.
 */
export default function HomeShowcase({ items }: { items: Item[] }) {
  return (
    <ul className="grid grid-cols-2 gap-px bg-stone-300 lg:grid-cols-4">
      {items.map((item) => (
        <li key={item.image.src} className="bg-white">
          <Link href={item.href} className="group flex h-full flex-col focus-visible:-outline-offset-4">
            <span className="relative block aspect-[6/5] overflow-hidden bg-stone-200">
              <Image
                src={item.image.src}
                alt={item.image.alt}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover transition-transform duration-500 ease-out-soft group-hover:scale-[1.05]"
              />
            </span>
            <span className="flex flex-1 items-center justify-between gap-2 px-4 py-3 text-sm font-semibold leading-tight text-ink transition-colors duration-200 group-hover:bg-banff-red group-hover:text-white sm:text-[15px] lg:px-5">
              {item.label} <ArrowIcon />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
