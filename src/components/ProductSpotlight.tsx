"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowIcon } from "./Button";
import Container from "./Container";
import { Eyebrow } from "./SectionHeading";

export type SpotlightItem = {
  slug: string;
  name: string;
  href: string;
  rangeName: string;
  summary: string;
  application: string;
  vehicleTypes: string[];
  sizeCount: number;
  image?: { src: string; alt: string };
};

const shortName = (name: string) => name.replace(/^BANFF\s+/, "");

/**
 * Deep-red feature band for the models marked `featured` in the product data.
 * It sits above the complete grid and repeats nothing the grid hides: every
 * model is still listed below.
 */
export default function ProductSpotlight({ items }: { items: SpotlightItem[] }) {
  const [active, setActive] = useState(0);
  const item = items[active];
  if (!item) return null;

  return (
    <section
      aria-labelledby="spotlight-heading"
      className="relative isolate overflow-hidden bg-banff-red-900 py-14 text-white md:py-16 lg:py-20"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(120%_140%_at_25%_40%,#b3141b_0%,#8e0f14_35%,#5c080c_75%,#2e0407_100%)]"
      />
      <Container>
        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-10 lg:gap-14">
          <div data-reveal className="overflow-hidden rounded-[1.5rem] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)]">
            <div key={item.slug} className="relative aspect-[6/5] animate-[fade-in_0.5s_ease-out_both]">
              {item.image && (
                <Image src={item.image.src} alt={item.image.alt} fill sizes="(min-width: 1320px) 620px, (min-width: 768px) 48vw, 100vw" className="object-cover" />
              )}
            </div>
          </div>

          <div className="flex flex-col">
            <Eyebrow surface="dark" className="[&>span:first-child]:bg-white">
              Featured model · {item.rangeName}
            </Eyebrow>
            <div key={item.slug} className="animate-fade-up [animation-duration:0.5s]">
              <h2
                id="spotlight-heading"
                className="mt-4 font-display font-extrabold uppercase leading-[0.86]"
              >
                <span className="block text-[1.75rem] tracking-[0.06em] text-white/75 sm:text-[2.25rem] lg:text-[2.5rem]">BANFF</span>
                <span
                  className={`block whitespace-nowrap ${
                    shortName(item.name).length > 10
                      ? "text-[2.4rem] sm:text-[3rem] md:text-[2.6rem] lg:text-[clamp(3rem,4.6vw,4.4rem)]"
                      : "text-[3.25rem] sm:text-[4rem] lg:text-[5.5rem]"
                  }`}
                >
                  {shortName(item.name)}
                </span>
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-white/80 md:text-lg">{item.summary}</p>

              <dl className="mt-6 grid grid-cols-2 border-y border-white/20 sm:grid-cols-3">
                <div className="py-4 pr-4">
                  <dt className="font-display text-[12px] font-semibold uppercase tracking-[0.16em] text-white/60">Application</dt>
                  <dd className="mt-1 text-[15px] font-semibold">{item.application}</dd>
                </div>
                <div className="border-l border-white/20 py-4 pl-4 pr-2">
                  <dt className="font-display text-[12px] font-semibold uppercase tracking-[0.16em] text-white/60">Vehicles</dt>
                  <dd className="mt-1 text-[15px] font-semibold">{item.vehicleTypes.join(", ")}</dd>
                </div>
                <div className="col-span-2 border-t border-white/20 py-4 sm:col-span-1 sm:border-l sm:border-t-0 sm:pl-4">
                  <dt className="font-display text-[12px] font-semibold uppercase tracking-[0.16em] text-white/60">Sizes listed</dt>
                  <dd className="mt-1 text-[15px] font-semibold">{item.sizeCount}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={item.href}
                className="group inline-flex h-[52px] items-center gap-2.5 rounded-full bg-white px-6 font-display text-[15px] font-bold uppercase tracking-[0.08em] text-ink transition-colors duration-300 hover:bg-stone-100"
              >
                View details <ArrowIcon />
              </Link>
              <Link
                href={`/contact?product=${encodeURIComponent(item.slug)}`}
                className="inline-flex h-[52px] items-center rounded-full border-[1.5px] border-white/50 px-6 font-display text-[15px] font-bold uppercase tracking-[0.08em] text-white transition-colors duration-300 hover:border-white hover:bg-white/10"
              >
                Product enquiry
              </Link>
            </div>

            {items.length > 1 && (
              <div className="mt-7 grid grid-cols-3 gap-2" role="group" aria-label="Featured models">
                {items.map((it, i) => (
                  <button
                    key={it.slug}
                    type="button"
                    aria-pressed={i === active}
                    onClick={() => setActive(i)}
                    className={`flex flex-col items-start gap-2 rounded-xl border p-1.5 text-left transition-colors duration-300 sm:flex-row sm:items-center sm:gap-3 sm:p-2 ${
                      i === active ? "border-white/70 bg-black/30" : "border-transparent bg-black/15 hover:bg-black/25"
                    }`}
                  >
                    <span className="relative aspect-[6/5] w-full shrink-0 overflow-hidden rounded-lg sm:h-12 sm:w-14 sm:aspect-auto">
                      {it.image && <Image src={it.image.src} alt="" fill sizes="80px" className="object-cover" />}
                    </span>
                    <span className="min-w-0 px-1 pb-1 sm:p-0">
                      <span className="hidden font-display text-[11px] font-semibold tracking-[0.16em] text-white/60 sm:block">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="block truncate font-display text-[14px] font-bold sm:text-[15px]">{shortName(it.name)}</span>
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
