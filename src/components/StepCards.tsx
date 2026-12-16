import type { CSSProperties, ReactNode } from "react";

type Step = { title: string; description: string };

/** Line icons for the four "Why BANFF" points, in order. */
const ICONS: ReactNode[] = [
  // Road
  <path key="road" d="M8 3 4 21M16 3l4 18M12 4v2.5M12 10.5v3M12 17.5V20" />,
  // Tested: gauge
  <g key="gauge">
    <path d="M4.5 17a8.5 8.5 0 1 1 15 0" />
    <path d="M12 13.5 15.5 9" />
    <circle cx="12" cy="13.5" r="1.4" />
  </g>,
  // One brand, every vehicle: stacked layers
  <g key="layers">
    <path d="m12 3.5 8.5 4.5L12 12.5 3.5 8 12 3.5Z" />
    <path d="m3.5 12 8.5 4.5 8.5-4.5" />
    <path d="m3.5 16 8.5 4.5 8.5-4.5" />
  </g>,
  // Support nationwide: map pin
  <g key="pin">
    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
    <circle cx="12" cy="10" r="2.3" />
  </g>,
];

/**
 * "Why BANFF" benefit blocks: four cards that rise into view one after
 * another, each with a line icon and a red rule that draws in on reveal.
 */
export default function StepCards({ steps }: { steps: Step[] }) {
  return (
    <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-5">
      {steps.map((step, i) => (
        <li
          key={step.title}
          data-reveal
          style={{ "--reveal-delay": `${i * 110}ms` } as CSSProperties}
          className="group/benefit relative flex flex-col overflow-hidden rounded-[1.5rem] border border-stone-200 bg-white p-7 transition-[box-shadow,transform] duration-500 ease-out-soft hover:-translate-y-1 hover:shadow-[var(--shadow-lift)] lg:p-8"
        >
          <span
            aria-hidden
            className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-banff-red transition-transform delay-500 duration-1000 ease-out-soft group-[.is-revealed]/benefit:scale-x-100"
          />
          <div className="flex items-start justify-between">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-stone-100 text-ink transition-colors duration-500 group-hover/benefit:bg-banff-red group-hover/benefit:text-white">
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-7 w-7"
              >
                {ICONS[i % ICONS.length]}
              </svg>
            </span>
            <span className="font-display text-sm font-semibold tabular-nums text-stone-400">
              {String(i + 1).padStart(2, "0")}
            </span>
          </div>
          <h3 className="mt-10 font-display text-[1.65rem] font-bold leading-[1.02] tracking-[-0.01em] text-ink">
            {step.title}
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed text-stone-600">{step.description}</p>
        </li>
      ))}
    </ol>
  );
}
