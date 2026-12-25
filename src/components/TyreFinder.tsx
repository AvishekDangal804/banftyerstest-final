"use client";

import Image from "next/image";
import Link from "next/link";
import TyrePlaceholder from "./TyrePlaceholder";
import { useRouter } from "next/navigation";
import { ReactNode, useEffect, useId, useMemo, useRef, useState } from "react";
import { ArrowIcon } from "./Button";

export type FinderModel = {
  slug: string;
  name: string;
  href: string;
  application: string;
  /** Rim diameters from the model's specifications, e.g. "15–17 in". */
  rims?: string;
  image?: { src: string; alt: string };
};

export type FinderRange = {
  slug: string;
  name: string;
  href: string;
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
  winter: <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5" />,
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

  const range = ranges.find((r) => r.slug === rangeSlug);
  // Fewer models get fewer, wider columns, so the grid always fills its space.
  const count = models.length;
  const columns = count <= 4 ? "lg:grid-cols-1" : count <= 8 ? "lg:grid-cols-2" : "lg:grid-cols-2 xl:grid-cols-3";
  // The last model stretches across any cells left over in its row.
  const lastSpan = [
    count % 2 ? "col-span-2" : "",
    ["min-[480px]:col-span-1", "min-[480px]:col-span-3", "min-[480px]:col-span-2"][count % 3],
    count > 4 && count % 2 ? "lg:col-span-2" : "lg:col-span-1",
    count > 8 ? ["xl:col-span-1", "xl:col-span-3", "xl:col-span-2"][count % 3] : "",
  ].join(" ");

  return (
    <form
      aria-labelledby={`${id}-title`}
      onSubmit={(e) => {
        e.preventDefault();
        if (selected) router.push(selected.href);
      }}
    >
      <div className="flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
        <h2
          id={`${id}-title`}
          className="font-display text-[1.875rem] font-extrabold uppercase leading-none text-ink sm:text-[2.125rem] lg:text-[2.5rem]"
        >
          Find your BANFF tyre<span className="text-banff-red">.</span>
        </h2>
        <p className="text-base text-stone-600">Two steps: pick a range, then a model.</p>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Step 1: range */}
        <fieldset className="min-w-0 lg:col-span-3 lg:flex lg:flex-col">
          <legend className="mb-3 text-[15px] font-semibold text-ink">
            <span className="text-banff-red">1.</span> Choose a range
          </legend>
          <div className="grid grid-cols-2 border-l border-t border-stone-300 sm:grid-cols-4 lg:flex-1 lg:grid-cols-1 lg:border-l-0">
            {ranges.map((r) => (
              <label
                key={r.slug}
                onPointerEnter={(e) => hoverRange(e, r)}
                onPointerLeave={cancelRangeHover}
                className="flex cursor-pointer items-center gap-3 border-b border-r border-stone-300 px-3 py-3 text-ink transition-colors duration-200 hover:bg-white has-[:checked]:bg-charcoal-900 has-[:checked]:text-white has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:-outline-offset-4 has-[:focus-visible]:outline-banff-red lg:border-r-0 lg:px-4"
              >
                <input
                  type="radio"
                  name="range"
                  value={r.slug}
                  checked={rangeSlug === r.slug}
                  onChange={() => selectRange(r)}
                  className="sr-only"
                />
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="hidden h-7 w-7 shrink-0 min-[400px]:block"
                >
                  {RANGE_ICONS[r.slug] ?? <circle cx="12" cy="12" r="8" />}
                </svg>
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="font-display text-[17px] font-bold leading-[1.15] lg:text-lg lg:leading-[1.15]">
                    {r.name}
                  </span>
                  <span className="text-[13px] opacity-75">
                    {r.models.length} {r.models.length === 1 ? "model" : "models"}
                  </span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* Step 2: model */}
        <div className="relative min-w-0 lg:col-span-5 lg:flex lg:flex-col">
          <fieldset className="min-w-0 lg:flex lg:flex-1 lg:flex-col">
            <legend className="mb-3 text-[15px] font-semibold text-ink">
              <span className="text-banff-red">2.</span> Choose a model
            </legend>
            <div
              key={rangeSlug}
              className={`grid animate-[fade-in_0.25s_ease-out_both] grid-cols-2 gap-2 min-[480px]:grid-cols-3 lg:flex-1 lg:auto-rows-fr ${columns}`}
            >
              {models.map((m, i) => (
                <label
                  key={m.slug}
                  onPointerEnter={(e) => hoverModel(e, m.slug)}
                  className={`flex min-h-14 cursor-pointer flex-col justify-center gap-0.5 rounded-btn border border-stone-300 bg-white px-3.5 py-2 text-ink transition-colors duration-200 hover:border-charcoal-900 has-[:checked]:border-charcoal-900 has-[:checked]:bg-charcoal-900 has-[:checked]:text-white has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-banff-red ${
                    count <= 4 ? "lg:flex-row lg:items-center lg:justify-between lg:px-5" : ""
                  } ${i === count - 1 ? lastSpan : ""}`}
                >
                  <input
                    type="radio"
                    name="model"
                    value={m.slug}
                    checked={selected?.slug === m.slug}
                    onChange={() => setModelSlug(m.slug)}
                    className="sr-only"
                  />
                  <span className="text-[15px] font-semibold leading-tight">{shortName(m.name)}</span>
                  {m.rims && <span className="text-[13px] leading-tight opacity-75">{m.rims}</span>}
                </label>
              ))}
            </div>
          </fieldset>
          {range && (
            <Link
              href={range.href}
              className="absolute -top-2.5 right-0 inline-flex min-h-11 items-center text-[15px] font-semibold text-ink underline decoration-stone-400 underline-offset-4 transition-colors hover:text-banff-red hover:decoration-banff-red"
            >
              See all {count}
              <span className="sr-only"> {range.name} tyres</span>
            </Link>
          )}
        </div>

        {/* Preview + action */}
        <div className="flex gap-4 lg:col-span-4 lg:flex-col lg:gap-0">
          {/* Every photo in the current range stays mounted and cross-fades, so
              hovering from model to model is smooth with no reload flicker.
              The box has the photos' own 6:5 shape, so no tyre is ever cropped. */}
          <div className="relative aspect-[6/5] w-40 shrink-0 overflow-hidden rounded-btn bg-stone-200 sm:w-64 lg:w-full">
            {models.map((m) =>
              m.image ? (
                <Image
                  key={m.slug}
                  src={m.image.src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 390px, (min-width: 640px) 256px, 160px"
                  className={`object-cover transition-opacity duration-300 ease-out ${
                    selected?.slug === m.slug ? "opacity-100" : "opacity-0"
                  }`}
                />
              ) : null,
            )}
            {selected && !selected.image && <TyrePlaceholder surface="studio" label="Photo soon" />}
          </div>
          <div className="flex min-w-0 flex-1 flex-col justify-center gap-3 lg:mt-4 lg:flex-row lg:items-center lg:justify-between">
            {selected && (
              <div key={selected.slug} className="min-w-0 animate-[fade-in_0.25s_ease-out_both]">
                <p className="font-display text-[22px] font-bold leading-tight text-ink">{selected.name}</p>
                <p className="mt-0.5 text-sm leading-snug text-stone-600">{selected.application}</p>
              </div>
            )}
            <button
              type="submit"
              className="group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-btn bg-banff-red px-5 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-banff-red-dark sm:w-fit"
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
