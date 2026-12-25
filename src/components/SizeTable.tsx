"use client";

import { useState } from "react";
import type { ProductSize } from "@/data/products";
import SpecTable, { type Column } from "./SpecTable";

const columns: Column<ProductSize>[] = [
  { key: "size", label: "Size" },
  { key: "loadIndex", label: "Load index", numeric: true },
  { key: "speedRating", label: "Speed", numeric: true },
  { key: "plyRating", label: "PR / Load" },
  { key: "rim", label: "Std rim", numeric: true },
  { key: "sectionWidth", label: "Width mm", numeric: true },
  { key: "outerDiameter", label: "OD mm", numeric: true },
  { key: "maxLoadKg", label: "Max load kg", numeric: true },
  { key: "maxLoadLbs", label: "Max load lbs", numeric: true },
  { key: "maxPressureKpa", label: "Max kPa", numeric: true },
  { key: "maxPressurePsi", label: "Max psi", numeric: true },
  { key: "notes", label: "Notes" },
];

/** Rim diameter from a size code: "265/70R16LT" and "255/45RF18" give "16" and "18". */
const rimOf = (size: string) => /RF?(\d{2})/.exec(size)?.[1] ?? "";

/** A model's size list with a rim-diameter filter. Each size opens the enquiry form with that size filled in. */
export default function SizeTable({ name, slug, sizes }: { name: string; slug: string; sizes: ProductSize[] }) {
  const [rim, setRim] = useState("");
  const rims = [...new Set(sizes.map((s) => rimOf(s.size)))].filter(Boolean).sort();
  const rows = rim ? sizes.filter((s) => rimOf(s.size) === rim) : sizes;

  return (
    <div className="flex min-w-0 flex-col gap-4">
      {rims.length > 1 && (
        <div role="group" aria-label="Filter by rim diameter" className="flex flex-wrap gap-2">
          {["", ...rims].map((r) => (
            <button
              key={r}
              type="button"
              aria-pressed={rim === r}
              onClick={() => setRim(r)}
              className={`h-11 min-w-14 rounded-btn border px-3.5 text-[15px] font-semibold transition-colors duration-200 ${
                rim === r
                  ? "border-charcoal-900 bg-charcoal-900 text-white"
                  : "border-stone-300 bg-white text-ink hover:border-charcoal-900"
              }`}
            >
              {r ? `${r} in` : `All ${sizes.length}`}
            </button>
          ))}
        </div>
      )}
      <p role="status" className="sr-only">
        {rows.length} {rows.length === 1 ? "size" : "sizes"} shown
      </p>
      <SpecTable
        caption={`${name} available sizes`}
        columns={columns}
        rows={rows}
        firstCellHref={(row) =>
          `/contact?product=${encodeURIComponent(slug)}&size=${encodeURIComponent(row.size)}#enquiry`
        }
      />
    </div>
  );
}
