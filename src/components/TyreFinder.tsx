"use client";

import Image from "next/image";
import TyrePlaceholder from "./TyrePlaceholder";
import { useRouter } from "next/navigation";
import { ReactNode, useEffect, useId, useMemo, useRef, useState } from "react";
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
 * With a mouse, pointing at a range or model selects it (no click needed);
 * touch and keyboard still select by tap / arrow keys.
 */
export default function TyreFinder({ ranges }: { ranges: FinderRange[] }) {
  const router = useRouter();
  const id = useId();

  // Open on a range/model that has a real photo, so the preview never starts
  // on the "Photo soon" placeholder while most models still lack photography.
  const initialRange = ranges.find((r) => r.models.some((m) => m.image)) ?? ranges[0];
  const [rangeSlug, setRangeSlug] = useState(initialRange?.slug ?? "");
  const models = useMemo(() => ranges.find((r) => r.slug === rangeSlug)?.models ?? [], [ranges, rangeSlug]);
  const [modelSlug, setModelSlug] = useState((models.find((m) => m.image) ?? models[0])?.slug ?? "");
  const selected = models.find((m) => m.slug === modelSlug) ?? models[0];

  // Hover-to-select. Ranges wait briefly so sweeping the mouse across the
  // list on the way to the models doesn't switch ranges by accident.
  const rangeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancelRangeHover = () => {
    if (rangeTimer.current) clearTimeout(rangeTimer.current);
    rangeTimer.current = null;
  };
  useEffect(() => cancelRangeHover, []);
  const selectRange = (r: FinderRange) => {
    setRangeSlug(r.slug);
    setModelSlug(r.models[0]?.slug ?? "");
  };
  const hoverRange = (e: React.PointerEvent, r: FinderRange) => {
    if (e.pointerType !== "mouse" || r.slug === rangeSlug) return;
    cancelRangeHover();
    rangeTimer.current = setTimeout(() => selectRange(r), 140);
  };
  const hoverModel = (e: React.PointerEvent, slug: string) => {
    if (e.pointerType === "mouse") setModelSlug(slug);
  };

  if (ranges.length === 0) return null;

  return (
    <form
      aria-labelledby={`${id}-title`}
      className="rounded-[1.5rem] border border-white/10 bg-charcoal-900 p-5 text-white shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)] sm:p-7"
      onSubmit={(e) => {
        e.preventDefault();
        if (selected) router.push(selected.href);
      }}
    >
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <h2 id={`${id}-title`} className="font-display text-2xl font-extrabold uppercase leading-none tracking-[0.01em] sm:text-[1.75rem]">
          Find your BANFF tyre<span className="text-banff-red">.</span>
        </h2>
        <p className="text-sm text-white/60">Two steps: pick a range, then a model.</p>
      </div>

      <div className="mt-5 grid gap-5 lg:mt-6 lg:grid-cols-12 lg:gap-6">
        {/* Step 1: range */}
        <fieldset className="lg:col-span-4">
          <legend className="mb-3 flex items-center gap-2.5 text-[15px] font-semibold text-white">
            <span aria-hidden className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-banff-red text-[13px] font-semibold">
              1
            </span>
            <span>
              <span className="sr-only">Step 1: </span>
              Choose a range
            </span>
          </legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-1">
            {ranges.map((r) => (
              <label
                key={r.slug}
                onPointerEnter={(e) => hoverRange(e, r)}
                onPointerLeave={cancelRangeHover}
                className="group relative flex cursor-pointer flex-col items-start gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-3 transition-[background-color,border-color] duration-300 hover:border-white/25 has-[:checked]:border-banff-red has-[:checked]:bg-banff-red/12 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-white has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-charcoal-900 lg:flex-row lg:items-center lg:gap-3.5"
              >
                <input
                  type="radio"
                  name="range"
                  value={r.slug}
                  checked={rangeSlug === r.slug}
                  onChange={() => selectRange(r)}
                  className="sr-only"
                />
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-white/80 transition-colors group-has-[:checked]:bg-banff-red group-has-[:checked]:text-white">
                  <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                    {RANGE_ICONS[r.slug] ?? <circle cx="12" cy="12" r="8" />}
                  </svg>
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="font-display text-[15px] font-bold leading-tight sm:text-[17px]">{r.name}</span>
                  <span className="text-xs text-white/50">
                    {r.models.length} {r.models.length === 1 ? "model" : "models"}
                  </span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* Step 2: model */}
        <fieldset className="lg:col-span-5">
          <legend className="mb-3 flex items-center gap-2.5 text-[15px] font-semibold text-white">
            <span aria-hidden className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-banff-red text-[13px] font-semibold">
              2
            </span>
            <span>
              <span className="sr-only">Step 2: </span>
              Choose a model
            </span>
          </legend>
          <div key={rangeSlug} className="grid animate-fade-up grid-cols-2 gap-2 [animation-duration:0.3s]">
            {models.map((m) => (
              <label
                key={m.slug}
                onPointerEnter={(e) => hoverModel(e, m.slug)}
                className="flex h-12 cursor-pointer items-center rounded-xl border border-white/12 px-4 text-[15px] font-semibold text-white/80 transition-[background-color,border-color,color] duration-200 hover:border-white/30 hover:text-white has-[:checked]:border-white has-[:checked]:bg-white has-[:checked]:text-ink has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-banff-red has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-charcoal-900"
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
        <div className="flex overflow-hidden rounded-2xl bg-black lg:col-span-3 lg:flex-col">
          {/* Every photo in the current range stays mounted and cross-fades, so
              hovering from model to model is smooth with no reload flicker. */}
          <div className="relative aspect-square w-28 shrink-0 bg-stone-200 sm:w-36 lg:aspect-[6/5] lg:w-full">
            {models.map((m) =>
              m.image ? (
                <Image
                  key={m.slug}
                  src={m.image.src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 300px, 144px"
                  className={`object-cover transition-opacity duration-300 ease-out ${
                    selected?.slug === m.slug ? "opacity-100" : "opacity-0"
                  }`}
                />
              ) : null,
            )}
            {selected && !selected.image && <TyrePlaceholder surface="studio" label="Photo soon" />}
          </div>
          <div className="flex min-w-0 flex-1 flex-col justify-center gap-3 p-4">
            {selected && (
              <div key={selected.slug} className="animate-[fade-in_0.25s_ease-out_both]">
                <p className="font-display text-xl font-bold leading-tight">{selected.name}</p>
                <p className="mt-0.5 text-[13px] leading-snug text-white/60">{selected.application}</p>
              </div>
            )}
            <button
              type="submit"
              className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-banff-red px-5 font-body text-[14px] font-semibold uppercase tracking-[0.06em] text-white transition-colors duration-300 hover:bg-banff-red-dark"
            >
              View tyre
              <ArrowIcon />
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
