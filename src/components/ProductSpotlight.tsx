"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowIcon } from "./Button";

export type SpotlightItem = {
  slug: string;
  name: string;
  href: string;
  rangeName: string;
  summary: string;
  application: string;
  rims?: string;
  sizeCount: number;
  image?: { src: string; alt: string };
};

const shortName = (name: string) => name.replace(/^BANFF\s+/, "");

/**
 * Featured models: the photo runs to the edge of the screen and the model
 * names are the controls. Pointing at a name switches the photo and details
 * (no click needed); touch and keyboard select by tap / Enter.
 */
export default function ProductSpotlight({ items }: { items: SpotlightItem[] }) {
  const [active, setActive] = useState(0);
  const item = items[active];
  if (!item) return null;

  const facts = [
    { label: "Range", value: item.rangeName },
    { label: "Type", value: item.application },
    { label: "Rim diameters", value: item.rims },
    { label: "Sizes listed", value: String(item.sizeCount) },
  ].filter((f) => f.value);

  return (
    <section aria-labelledby="spotlight-heading" className="bg-charcoal-900 text-white">
      <div className="mx-auto grid max-w-[1920px] lg:grid-cols-2">
        {/* Never shorter than the photos' own 6:5 shape, so no tyre is cropped top or bottom. */}
        <div className="relative overflow-hidden bg-stone-200">
          <div aria-hidden className="aspect-[6/5]" />
          {items.map((it, i) =>
            it.image ? (
              <Image
                key={it.slug}
                src={it.image.src}
                alt={i === active ? it.image.alt : ""}
                aria-hidden={i !== active}
                fill
                sizes="(min-width: 1920px) 960px, (min-width: 1024px) 50vw, 100vw"
                className={`object-cover transition-opacity duration-300 ${i === active ? "opacity-100" : "opacity-0"}`}
              />
            ) : null,
          )}
        </div>

        <div className="flex flex-col justify-center px-5 py-8 sm:px-8 lg:py-10 lg:pl-14 lg:pr-[max(3rem,calc((min(100vw,1920px)-1320px)/2+3rem))]">
          <h2 id="spotlight-heading" className="text-lg font-semibold text-white/80">
            Featured models
          </h2>
          <div role="group" aria-label="Featured models" className="mt-3 border-t border-white/20">
            {items.map((it, i) => (
              <button
                key={it.slug}
                type="button"
                aria-pressed={i === active}
                onClick={() => setActive(i)}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setActive(i);
                }}
                className={`flex w-full items-center justify-between gap-4 border-b border-white/20 py-3 text-left font-display text-[2rem] font-extrabold uppercase leading-none transition-colors duration-200 lg:text-[2.5rem] xl:text-[3rem] ${
                  i === active ? "text-white" : "text-white/50 hover:text-white"
                }`}
              >
                {shortName(it.name)}
                <span
                  aria-hidden
                  className={`h-3 w-3 shrink-0 bg-banff-red transition-opacity duration-200 ${i === active ? "opacity-100" : "opacity-0"}`}
                />
              </button>
            ))}
          </div>

          <div aria-live="polite">
            <div key={item.slug} className="animate-[fade-in_0.3s_ease-out_both]">
              <p className="mt-5 max-w-lg text-base leading-relaxed text-white/85 md:min-h-[4.9em] lg:text-lg lg:leading-relaxed">
                {item.summary}
              </p>
              <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3">
                {facts.map((f) => (
                  <div key={f.label}>
                    <dt className="text-[13px] text-white/65">{f.label}</dt>
                    <dd className="text-[15px] font-semibold leading-snug">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={item.href}
              className="group inline-flex h-[52px] items-center gap-2.5 rounded-btn bg-white px-5 text-[15px] font-semibold text-ink transition-colors duration-200 hover:bg-stone-200"
            >
              View {shortName(item.name)} <ArrowIcon />
            </Link>
            <Link
              href={`/contact?product=${encodeURIComponent(item.slug)}`}
              className="inline-flex h-[52px] items-center rounded-btn border-[1.5px] border-white/60 px-5 text-[15px] font-semibold transition-colors duration-200 hover:border-white hover:bg-white hover:text-ink"
            >
              Product enquiry
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
