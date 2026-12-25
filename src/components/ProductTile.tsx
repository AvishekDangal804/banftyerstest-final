import Image from "next/image";
import Link from "next/link";
import type { Tile } from "@/lib/tile";
import TyrePlaceholder from "./TyrePlaceholder";

/**
 * One tyre in the catalogue: a large uncropped photo with the name and facts
 * underneath. The whole tile opens the model; Enquire opens the form.
 */
export default function ProductTile({
  tile,
  headingLevel: Heading = "h3",
  matches = [],
}: {
  tile: Tile;
  headingLevel?: "h2" | "h3";
  /** Sizes that match the current search. */
  matches?: string[];
}) {
  const facts = [
    tile.rims,
    tile.sizes.length ? `${tile.sizes.length} ${tile.sizes.length === 1 ? "size" : "sizes"}` : null,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-[6/5] overflow-hidden bg-stone-200 has-[+div_h2_a:focus-visible]:outline-2 has-[+div_h3_a:focus-visible]:outline-2 has-[+div_h2_a:focus-visible]:outline-banff-red has-[+div_h3_a:focus-visible]:outline-banff-red">
        {tile.image ? (
          <Image
            src={tile.image.src}
            alt={tile.image.alt}
            fill
            sizes="(min-width: 1320px) 296px, (min-width: 1024px) 24vw, (min-width: 640px) 32vw, 50vw"
            className="object-cover transition-transform duration-500 ease-out-soft group-hover:scale-[1.05]"
          />
        ) : (
          <TyrePlaceholder surface="studio" />
        )}
      </div>
      <div className="flex flex-1 flex-col border-b border-stone-300 pb-3 pt-3 transition-colors duration-200 group-hover:border-banff-red">
        <Heading className="font-display text-xl font-bold leading-tight text-ink sm:text-2xl sm:leading-tight">
          <Link
            href={tile.href}
            className="transition-colors duration-200 after:absolute after:inset-0 after:content-[''] focus-visible:outline-none group-hover:text-banff-red"
          >
            {tile.name.replace(/^BANFF\s+/, "")}
            <span className="sr-only"> by BANFF</span>
          </Link>
        </Heading>
        <p className="mt-0.5 text-sm leading-snug text-ink sm:text-[15px]">{tile.type}</p>
        {matches.length > 0 && (
          <p className="mt-1.5 text-sm font-semibold leading-snug text-ink">
            {matches.slice(0, 3).join(", ")}
            {matches.length > 3 && ` and ${matches.length - 3} more`}
          </p>
        )}
        <div className="mt-auto flex flex-col items-start pt-1 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
          <span className="text-sm text-stone-600">{facts}</span>
          {/* Sits above the tile-wide link so it opens the enquiry form instead of the tyre page. */}
          <Link
            href={`/contact?product=${encodeURIComponent(tile.slug)}`}
            className="relative z-[1] inline-flex sm:-my-1 min-h-11 items-center text-sm font-semibold text-ink underline decoration-stone-400 underline-offset-4 transition-colors hover:text-banff-red hover:decoration-banff-red"
          >
            Enquire<span className="sr-only"> about {tile.name}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
