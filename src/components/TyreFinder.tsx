"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { ReactNode, useId, useMemo, useState } from "react";
import { ArrowIcon } from "./Button";

export type FinderModel = {
  slug: string;
  name: string;
  href: string;
  application: string;
  image?: { src: string; alt: string };
};

export type FinderRange = {
  slug: string;
  name: string;
  models: FinderModel[];
};

const RANGE_ICONS: Record<string, ReactNode> = {
  "4x4-suv": <path d="M3 18l5-7 3.5 4.5L14 12l7 6H3z" />,
  "passenger-touring": (
    <>
      <path d="M4 15.5V12l2-4.5h12l2 4.5v3.5H4z" />
      <circle cx="7.5" cy="16.5" r="1.8" />
      <circle cx="16.5" cy="16.5" r="1.8" />
    </>
  ),
  commercial: (
    <>
      <path d="M3 6.5h11v9H3zM14 10h4l3 3v2.5h-7" />
      <circle cx="7" cy="17" r="1.8" />
      <circle cx="17" cy="17" r="1.8" />
    </>
  ),
};

const shortName = (name: string) => name.replace(/^BANFF\s+/, "");

/**
 * Two-step tyre finder: choose a range, then a model, then open its page.
 * Built on native radio inputs so it works with keyboard and screen readers.
 */
export default function TyreFinder({ ranges }: { ranges: FinderRange[] }) {
  const router = useRouter();
  const id = useId();
  const [rangeSlug, setRangeSlug] = useState(ranges[0]?.slug ?? "");
  const models = useMemo(() => ranges.find((r) => r.slug === rangeSlug)?.models ?? [], [ranges, rangeSlug]);
  const [modelSlug, setModelSlug] = useState(models[0]?.slug ?? "");
  const selected = models.find((m) => m.slug === modelSlug) ?? models[0];

  if (ranges.length === 0) return null;

  return (
    <form
      aria-labelledby={`${id}-title`}
      className="rounded-[1.75rem] border border-stone-200 bg-white p-5 shadow-[var(--shadow-float)] sm:p-7 lg:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        if (selected) router.push(selected.href);
      }}
    >
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <h2 id={`${id}-title`} className="font-display text-[1.75rem] font-bold leading-none tracking-[-0.01em] text-ink sm:text-[2rem]">
          Find your BANFF tyre<span className="text-banff-red">.</span>
        </h2>
        <p className="text-sm text-stone-500">Choose a range, then a model.</p>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Step 1: range */}
        <fieldset className="lg:col-span-4">
          <legend className="mb-3 font-display text-[13px] font-semibold uppercase tracking-[0.18em] text-stone-500">
            <span className="text-banff-red">01</span> · Range
          </legend>
          <div className="grid grid-cols-3 gap-2 lg:grid-cols-1">
            {ranges.map((r) => (
              <label
                key={r.slug}
                className="group relative flex cursor-pointer flex-col items-start gap-2 rounded-2xl border border-stone-200 bg-stone-50 p-3 transition-[background-color,border-color,box-shadow] duration-300 hover:border-stone-300 has-[:checked]:border-charcoal-900 has-[:checked]:bg-white has-[:checked]:shadow-[var(--shadow-card)] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-banff-red has-[:focus-visible]:ring-offset-2 sm:p-4 lg:flex-row lg:items-center lg:gap-4"
              >
                <input
                  type="radio"
                  name="range"
                  value={r.slug}
                  checked={rangeSlug === r.slug}
                  onChange={() => {
                    setRangeSlug(r.slug);
                    setModelSlug(r.models[0]?.slug ?? "");
                  }}
                  className="sr-only"
                />
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-stone-200/70 text-stone-600 transition-colors group-has-[:checked]:bg-banff-red group-has-[:checked]:text-white lg:h-10 lg:w-10">
                  <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                    {RANGE_ICONS[r.slug] ?? <circle cx="12" cy="12" r="8" />}
                  </svg>
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="font-display text-[15px] font-bold leading-tight text-ink sm:text-lg">{r.name}</span>
                  <span className="text-xs text-stone-500">
                    {r.models.length} {r.models.length === 1 ? "model" : "models"}
                  </span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* Step 2: model */}
        <fieldset className="lg:col-span-5">
          <legend className="mb-3 font-display text-[13px] font-semibold uppercase tracking-[0.18em] text-stone-500">
            <span className="text-banff-red">02</span> · Model
          </legend>
          <div key={rangeSlug} className="grid animate-fade-up grid-cols-2 gap-2 [animation-duration:0.45s]">
            {models.map((m) => (
              <label
                key={m.slug}
                className="flex h-12 cursor-pointer items-center justify-between gap-2 rounded-xl border border-stone-200 px-4 text-[15px] font-semibold text-stone-600 transition-[background-color,border-color,color] duration-200 hover:border-stone-300 hover:text-ink has-[:checked]:border-charcoal-900 has-[:checked]:bg-charcoal-900 has-[:checked]:text-white has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-banff-red has-[:focus-visible]:ring-offset-2"
              >
                <input
                  type="radio"
                  name="model"
                  value={m.slug}
                  checked={selected?.slug === m.slug}
                  onChange={() => setModelSlug(m.slug)}
                  className="sr-only"
                />
                <span className="truncate">{shortName(m.name)}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* Preview + action */}
        <div className="flex flex-col gap-4 rounded-2xl bg-stone-100 p-4 sm:flex-row sm:items-center lg:col-span-3 lg:flex-col lg:items-stretch lg:p-5">
          {selected && (
            <div key={selected.slug} className="flex animate-fade-up items-center gap-4 [animation-duration:0.45s] lg:flex-col lg:items-start">
              <div className="relative aspect-square w-20 shrink-0 overflow-hidden rounded-xl bg-white sm:w-24 lg:aspect-[4/3] lg:w-full">
                {selected.image && (
                  <Image src={selected.image.src} alt="" fill sizes="(min-width: 1024px) 260px, 96px" className="object-cover" />
                )}
              </div>
              <div className="min-w-0">
                <p className="font-display text-xl font-bold leading-tight text-ink">{selected.name}</p>
                <p className="mt-1 text-sm leading-snug text-stone-600">{selected.application}</p>
              </div>
            </div>
          )}
          <button
            type="submit"
            className="group inline-flex h-12 w-full shrink-0 items-center justify-center gap-2.5 rounded-full bg-charcoal-900 px-6 text-[15px] font-semibold text-white transition-colors duration-300 hover:bg-charcoal-700 sm:ml-auto sm:w-auto lg:ml-0 lg:mt-auto lg:w-full"
          >
            View tyre
            <ArrowIcon />
          </button>
        </div>
      </div>
    </form>
  );
}
