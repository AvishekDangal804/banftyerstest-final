"use client";

import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { searchTiles, type Tile } from "@/lib/tile";
import { ArrowIcon, buttonClasses } from "./Button";
import Container from "./Container";
import ProductTile from "./ProductTile";

type Range = { slug: string; name: string; summary: string };
type Props = { tiles: Tile[]; ranges: Range[] };

/** Ranges longer than two desktop rows show two rows until opened. */
const PREVIEW_DESKTOP = 8;
/** From tablet down: two rows of 3, or three rows of 2 on phones. */
const PREVIEW_SMALL = 6;

const GRID = "grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-3 sm:gap-x-4 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-9";

/** Reads `?q=` so a search can be linked to, e.g. /tyres?q=265/70R16. */
export function CatalogueFromUrl(props: Props) {
  const q = useSearchParams().get("q") ?? "";
  return <Catalogue key={q} {...props} initialQuery={q} />;
}

/** The full tyre catalogue: range tabs and search over one set of tiles. */
export default function Catalogue({ tiles, ranges, initialQuery = "" }: Props & { initialQuery?: string }) {
  const [range, setRange] = useState("all");
  const [query, setQuery] = useState(initialQuery);
  const top = useRef<HTMLDivElement>(null);

  const rangeNames = Object.fromEntries(ranges.map((r) => [r.slug, r.name]));
  const searching = query.trim() !== "";
  const found = searchTiles(tiles, query, rangeNames);
  const countIn = (slug: string) => (slug === "all" ? found : found.filter((f) => f.tile.range === slug)).length;
  const shown = range === "all" ? found : found.filter((f) => f.tile.range === range);

  const choose = (slug: string) => {
    setRange(slug);
    // Bring the start of the results back into view if the visitor had scrolled past it.
    if (top.current && top.current.getBoundingClientRect().top < 0) top.current.scrollIntoView();
  };

  const count = `${shown.length} ${shown.length === 1 ? "model" : "models"}`;

  return (
    <div ref={top} className="scroll-mt-header bg-white">
      <div className="z-30 border-b border-stone-300 bg-white md:sticky md:top-header">
        <Container className="flex flex-col gap-x-8 md:flex-row-reverse md:items-stretch md:justify-between">
          <div className="relative flex items-center border-b border-stone-300 md:w-64 md:border-b-0 lg:w-80">
            <svg
              aria-hidden
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              className="pointer-events-none absolute left-0 h-5 w-5 text-ink"
            >
              <circle cx="8.5" cy="8.5" r="5.5" />
              <path d="m13 13 4.5 4.5" />
            </svg>
            <label htmlFor="tyre-search" className="sr-only">
              Search by model or tyre size
            </label>
            <input
              id="tyre-search"
              type="search"
              autoComplete="off"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Model or size, e.g. 265/70R16"
              className="h-14 w-full bg-transparent pl-8 pr-12 text-base text-ink placeholder:text-stone-600 focus:shadow-[inset_0_-2px_0_var(--color-banff-red)] focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden"
            />
            {searching && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setQuery("");
                  document.getElementById("tyre-search")?.focus();
                }}
                className="absolute right-0 grid h-11 w-11 place-items-center text-ink hover:text-banff-red"
              >
                <svg
                  aria-hidden
                  viewBox="0 0 16 16"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  className="h-4 w-4"
                >
                  <path d="m3 3 10 10M13 3 3 13" />
                </svg>
              </button>
            )}
          </div>
          <div
            role="group"
            aria-label="Filter by range"
            className="-mx-5 flex overflow-x-auto px-5 [scrollbar-width:none] sm:-mx-8 sm:px-8 md:mx-0 md:px-0"
          >
            {[{ slug: "all", name: "All" }, ...ranges].map((r) => {
              const on = range === r.slug;
              return (
                <button
                  key={r.slug}
                  type="button"
                  aria-pressed={on}
                  onClick={() => choose(r.slug)}
                  className={`flex h-14 shrink-0 items-center gap-1.5 whitespace-nowrap px-3.5 text-[15px] font-semibold transition-colors duration-200 focus-visible:-outline-offset-4 lg:px-4 ${
                    on ? "bg-charcoal-900 text-white" : "text-ink hover:bg-stone-100"
                  }`}
                >
                  <span className="md:max-lg:hidden">{r.name}</span>
                  <span aria-hidden className="hidden md:max-lg:inline">
                    {r.name.split(" & ")[0]}
                  </span>
                  <span className={`text-[13px] font-medium ${on ? "text-white/75" : "text-stone-600"}`}>
                    {countIn(r.slug)}
                  </span>
                </button>
              );
            })}
          </div>
        </Container>
      </div>

      <Container className="pb-section-mobile pt-6 md:pb-section-tablet lg:pb-section lg:pt-8">
        <p aria-live="polite" className={searching ? "text-base text-ink" : "sr-only"}>
          {searching ? `${count} for “${query.trim()}”${range === "all" ? "" : ` in ${rangeNames[range]}`}` : count}
        </p>

        {shown.length === 0 ? (
          <div className="max-w-xl py-10">
            <h2 className="font-display text-[1.75rem] font-bold leading-tight text-ink">
              No BANFF tyre matches that search
            </h2>
            <p className="mt-2 text-base leading-relaxed text-stone-600">
              Check the size on your tyre&apos;s sidewall, or type only the first numbers, such as 265/70. You can also
              ask the BANFF team.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setRange("all");
                }}
                className={buttonClasses("primary")}
              >
                Show all {tiles.length} models
              </button>
              <a href="/contact?type=product#enquiry" className={buttonClasses("secondary")}>
                Product enquiry
              </a>
            </div>
          </div>
        ) : searching || range !== "all" ? (
          <div className={searching ? "mt-5" : ""}>
            {!searching && (
              <>
                <h2 className="font-display text-[2rem] font-extrabold uppercase leading-none text-ink lg:text-[2.5rem]">
                  {rangeNames[range]}
                </h2>
                <p className="mb-6 mt-2 text-base text-stone-600">{ranges.find((r) => r.slug === range)?.summary}</p>
              </>
            )}
            <div className={GRID}>
              {shown.map((f) => (
                <ProductTile key={f.tile.slug} tile={f.tile} matches={f.sizes} headingLevel={searching ? "h2" : "h3"} />
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-12 lg:gap-16">
            {ranges.map((r) => {
              const models = tiles.filter((t) => t.range === r.slug);
              const cut = models.length > PREVIEW_DESKTOP;
              return (
                <section key={r.slug} id={r.slug} aria-labelledby={`${r.slug}-heading`} className="scroll-mt-36">
                  <div className="mb-5 flex flex-wrap items-end justify-between gap-x-8 gap-y-1">
                    <div>
                      <h2
                        id={`${r.slug}-heading`}
                        className="font-display text-[2rem] font-extrabold uppercase leading-none text-ink lg:text-[2.5rem]"
                      >
                        {r.name}
                      </h2>
                      <p className="mt-2 text-base text-stone-600">{r.summary}</p>
                    </div>
                    <a href={`/tyres/range/${r.slug}`} className={buttonClasses("link")}>
                      Range overview <ArrowIcon />
                    </a>
                  </div>
                  <div className={GRID}>
                    {(cut ? models.slice(0, PREVIEW_DESKTOP) : models).map((t, i) => (
                      <div key={t.slug} className={cut && i >= PREVIEW_SMALL ? "hidden lg:block" : ""}>
                        <ProductTile tile={t} />
                      </div>
                    ))}
                    {/* Fills the gap when a short range leaves cells empty in its last desktop row. */}
                    {!cut && models.length % 4 !== 0 && (
                      <a
                        href="/contact?type=product#enquiry"
                        className="group flex flex-col justify-between gap-6 bg-charcoal-900 p-4 text-white transition-colors duration-200 hover:bg-banff-red sm:max-lg:col-span-2 sm:p-6"
                      >
                        <span className="font-display text-xl font-bold leading-tight sm:text-[1.75rem] sm:leading-[1.1]">
                          Not sure which tyre fits?
                        </span>
                        <span>
                          <span className="block text-sm leading-relaxed text-white/85 sm:text-[15px]">
                            Send your vehicle and tyre size to the BANFF team.
                          </span>
                          <span className="mt-3 flex items-center gap-2 text-[15px] font-semibold">
                            Product enquiry <ArrowIcon />
                          </span>
                        </span>
                      </a>
                    )}
                  </div>
                  {cut && (
                    <button type="button" onClick={() => choose(r.slug)} className={`${buttonClasses("primary")} mt-7`}>
                      View all {models.length} {r.name} tyres
                    </button>
                  )}
                </section>
              );
            })}
          </div>
        )}
      </Container>
    </div>
  );
}
