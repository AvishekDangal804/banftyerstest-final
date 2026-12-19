"use client";

import { useState } from "react";
import type { Product } from "@/data/products";
import ProductCard from "./ProductCard";

type Filter = { slug: string; name: string };

/**
 * Every tyre model in a compact grid, with range filters. Four per row on
 * desktop, three on tablet, two on phones.
 */
export default function ProductGrid({
  products,
  ranges,
  rangeNames,
}: {
  products: Product[];
  ranges: Filter[];
  rangeNames: Record<string, string>;
}) {
  const [filter, setFilter] = useState("all");
  const shown = filter === "all" ? products : products.filter((p) => p.range === filter);
  const tabs = [{ slug: "all", name: "All" }, ...ranges];

  return (
    <div>
      <div className="-mx-5 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0" role="group" aria-label="Filter tyres by range">
        <div className="flex w-max gap-2">
          {tabs.map((t) => {
            const count = t.slug === "all" ? products.length : products.filter((p) => p.range === t.slug).length;
            const on = filter === t.slug;
            return (
              <button
                key={t.slug}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(t.slug)}
                className={`inline-flex h-11 items-center gap-2 rounded-full border px-5 text-sm font-semibold transition-colors duration-300 ${
                  on
                    ? "border-charcoal-900 bg-charcoal-900 text-white"
                    : "border-stone-300 bg-white text-ink hover:border-charcoal-900"
                }`}
              >
                {t.name}
                <span className={`text-xs font-medium ${on ? "text-white/60" : "text-stone-600"}`}>{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {shown.length} {shown.length === 1 ? "model" : "models"}
      </p>

      <div key={filter} className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {shown.map((p, i) => (
          <ProductCard key={p.slug} index={i} product={p} rangeName={rangeNames[p.range]} />
        ))}
      </div>
    </div>
  );
}
