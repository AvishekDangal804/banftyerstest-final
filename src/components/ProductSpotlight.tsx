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
      className="relative isolate overflow-hidden bg-black py-10 text-white md:py-12 lg:py-14"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(120%_140%_at_25%_40%,#30333a_0%,#1d1f24_45%,#0e0f11_100%)]"
      />
      <Container>
        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-10 lg:grid-cols-12 lg:gap-12">
          <div data-reveal className="overflow-hidden rounded-[1.5rem] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] lg:col-span-7">
            {/* Every featured image stays mounted and cross-fades, so switching on hover is smooth with no reload flicker. */}
            <div className="relative aspect-[6/5]">
              {items.map((it, i) =>
                it.image ? (
                  <Image
                    key={it.slug}
                    src={it.image.src}
                    alt={i === active ? it.image.alt : ""}
                    aria-hidden={i !== active}
                    fill
                    sizes="(min-width: 1320px) 720px, (min-width: 1024px) 56vw, (min-width: 768px) 48vw, 100vw"
                    className={`object-cover transition-opacity duration-300 ${i === active ? "opacity-100" : "opacity-0"}`}
                  />
                ) : null,
              )}
            </div>
          </div>

          <div className="flex flex-col lg:col-span-5">
            <Eyebrow surface="dark">
              Featured model · {item.rangeName}
            </Eyebrow>
            <div key={item.slug} className="animate-fade-up [animation-duration:0.5s]">
              <h2
                id="spotlight-heading"
                className="mt-4 font-display font-extrabold uppercase leading-[0.9]"
              >
                <span className="block text-[1.75rem] tracking-[0.06em] text-banff-red sm:text-[2.25rem] lg:text-[2.5rem]">BANFF</span>
                <span
                  className={`block whitespace-nowrap ${
                    shortName(item.name).length > 10
                      ? "text-[2.25rem] sm:text-[2.75rem] md:text-[2.5rem] lg:text-[3rem]"
                      : "text-[2.75rem] sm:text-[3.25rem] lg:text-[3.5rem]"
                  }`}
                >
                  {shortName(item.name)}
                </span>
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-white/80 md:text-lg">{item.summary}</p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={item.href}
                className="group inline-flex h-[52px] items-center gap-2.5 rounded-full bg-white px-6 font-body text-[14px] font-semibold uppercase tracking-[0.06em] text-ink transition-colors duration-300 hover:bg-stone-100"
              >
                View details <ArrowIcon />
              </Link>
              <Link
                href={`/contact?product=${encodeURIComponent(item.slug)}`}
                className="inline-flex h-[52px] items-center rounded-full border-[1.5px] border-white/50 px-6 font-body text-[14px] font-semibold uppercase tracking-[0.06em] text-white transition-colors duration-300 hover:border-white hover:bg-white/10"
              >
                Product enquiry
              </Link>
            </div>
            <dl className="mt-7 grid grid-cols-2 border-y border-white/20 sm:grid-cols-3">
              <div className="py-4 pr-4">
                <dt className="font-body text-[12px] font-medium uppercase tracking-[0.14em] text-white/60">Application</dt>
                <dd className="mt-1 text-[15px] text-white">{item.application}</dd>
              </div>
              <div className="border-l border-white/20 py-4 pl-4 pr-2">
                <dt className="font-body text-[12px] font-medium uppercase tracking-[0.14em] text-white/60">Vehicles</dt>
                <dd className="mt-1 text-[15px] text-white">{item.vehicleTypes.join(", ")}</dd>
              </div>
              <div className="col-span-2 border-t border-white/20 py-4 sm:col-span-1 sm:border-l sm:border-t-0 sm:pl-4">
                <dt className="font-body text-[12px] font-medium uppercase tracking-[0.14em] text-white/60">Sizes listed</dt>
                <dd className="mt-1 text-[15px] text-white">{item.sizeCount}</dd>
              </div>
            </dl>

            {items.length > 1 && (
              <div className="mt-7 grid grid-cols-3 gap-2" role="group" aria-label="Featured models">
                {items.map((it, i) => (
                  <button
                    key={it.slug}
                    type="button"
                    aria-pressed={i === active}
                    onClick={() => setActive(i)}
                    onPointerEnter={(e) => {
                      // Mouse: switch on hover, no click needed. Touch still uses tap.
                      if (e.pointerType === "mouse") setActive(i);
                    }}
                    className={`flex flex-col items-start gap-2 rounded-xl border p-1.5 text-left transition-colors duration-300 lg:flex-row lg:items-center lg:gap-3 lg:p-2 ${
                      i === active ? "border-white/70 bg-black/30" : "border-transparent bg-black/15 hover:bg-black/25"
                    }`}
                  >
                    <span className="relative aspect-[6/5] w-full shrink-0 overflow-hidden rounded-lg lg:h-12 lg:w-14 lg:aspect-auto">
                      {it.image && <Image src={it.image.src} alt="" fill sizes="80px" className="object-cover" />}
                    </span>
                    <span className="min-w-0 px-1 pb-1 lg:p-0">
                      <span className="hidden font-display text-[11px] font-semibold tracking-[0.16em] text-white/60 lg:block">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="block font-display text-[14px] font-bold leading-tight sm:text-[15px]">{shortName(it.name)}</span>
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
