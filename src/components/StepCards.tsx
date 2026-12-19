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
 * "Why BANFF" benefit blocks for the charcoal band: four cards that rise into
 * view one after another, each with a red line icon and a red rule that
 * draws in on reveal.
 */
export default function StepCards({ steps }: { steps: Step[] }) {
  return (
    <ol className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:mt-12 lg:grid-cols-4">
      {steps.map((step, i) => (
        <li
          key={step.title}
          data-reveal
          style={{ "--reveal-delay": `${i * 110}ms` } as CSSProperties}
          className="group/benefit relative flex flex-col overflow-hidden rounded-[1.25rem] border border-white/10 bg-white/[0.04] p-6 transition-[background-color,transform,border-color] duration-500 ease-out-soft hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.07] max-sm:p-5 lg:p-7"
        >
          <span
            aria-hidden
            className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-banff-red transition-transform delay-500 duration-1000 ease-out-soft group-[.is-revealed]/benefit:scale-x-100"
          />
          <div className="flex items-start justify-between">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl sm:h-14 sm:w-14 bg-banff-red/15 text-banff-red transition-colors duration-500 group-hover/benefit:bg-banff-red group-hover/benefit:text-white">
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
            <span className="font-display text-sm font-semibold tabular-nums text-white/55">
              {String(i + 1).padStart(2, "0")}
            </span>
          </div>
          <h3 className="mt-5 font-display text-[1.45rem] font-bold uppercase leading-[1] text-white sm:mt-8 sm:text-[1.6rem]">
            {step.title}
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed text-white/65">{step.description}</p>
        </li>
      ))}
    </ol>
  );
}
