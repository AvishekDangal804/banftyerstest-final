"use client";

import Link from "next/link";
import { useState } from "react";
import { australiaStates, australiaViewBox } from "@/data/australia";

const enquiryHref = (code: string) => `/contact?state=${code}#enquiry`;

/**
 * Map of Australia with no location pins: BANFF's address is not confirmed
 * and no stockists are implied. Each state opens the enquiry form with that
 * state filled in. The list carries the same links for keyboard, touch and
 * screen readers.
 */
export default function AustraliaMap({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-5">
        {children}
        <ul className="mt-6 grid grid-cols-2 border-t border-stone-300 sm:gap-x-6">
          {australiaStates.map((s) => (
            <li key={s.code} className="border-b border-stone-300">
              <Link
                href={enquiryHref(s.code)}
                onPointerEnter={() => setActive(s.code)}
                onPointerLeave={() => setActive(null)}
                onFocus={() => setActive(s.code)}
                onBlur={() => setActive(null)}
                className={`flex min-h-12 items-center py-1.5 pr-2 text-[15px] font-semibold leading-tight transition-colors duration-200 ${
                  active === s.code ? "text-banff-red" : "text-ink"
                }`}
              >
                {s.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <svg aria-hidden viewBox={australiaViewBox} className="h-auto w-full lg:col-span-7">
        {australiaStates.map((s) => (
          <a
            key={s.code}
            href={enquiryHref(s.code)}
            tabIndex={-1}
            onPointerEnter={() => setActive(s.code)}
            onPointerLeave={() => setActive(null)}
          >
            <path
              d={s.path}
              strokeWidth={3}
              strokeLinejoin="round"
              className={`stroke-stone-100 transition-[fill] duration-200 ${active === s.code ? "fill-banff-red" : "fill-charcoal-900"}`}
            />
            {s.code !== "ACT" && (
              <text
                x={s.label[0]}
                y={s.label[1]}
                textAnchor="middle"
                dominantBaseline="middle"
                className={`pointer-events-none fill-white font-display font-bold ${
                  s.code === "TAS" || s.code === "VIC" ? "text-[30px] sm:text-[24px]" : "text-[42px] sm:text-[32px]"
                }`}
              >
                {s.code}
              </text>
            )}
          </a>
        ))}
      </svg>
    </div>
  );
}
