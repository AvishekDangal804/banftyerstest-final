import Link from "next/link";
import { ReactNode } from "react";

/** Labelled empty state used wherever verified data has not been supplied yet. */
export function PendingData({ children }: { children: ReactNode }) {
  return (
    <div className="border border-dashed border-stone-200 bg-stone-50 px-5 py-6 text-sm text-stone-600">
      <span className="pending">{children}</span>
    </div>
  );
}

export type Column<Row> = {
  key: keyof Row & string;
  label: string;
  numeric?: boolean;
};

/**
 * Structured table for sizes and specifications. Columns that are empty for
 * every row are dropped so partial data never shows a column of dashes.
 */
export default function SpecTable<Row extends Record<string, string | undefined>>({
  caption,
  columns,
  rows,
  firstCellHref,
}: {
  caption: string;
  columns: Column<Row>[];
  rows: Row[];
  /** Turns the first cell of each row into a link. */
  firstCellHref?: (row: Row) => string;
}) {
  const visible = columns.filter((col) => rows.some((row) => row[col.key]));
  // Wide tables (the full catalogue size list) use tighter cells so more columns fit.
  const dense = visible.length > 6;

  return (
    <div className="flex flex-col gap-2">
      {dense && (
        <p aria-hidden className="flex items-center gap-1.5 text-[13px] text-stone-600 lg:hidden">
          Swipe the table sideways to see every column <span className="text-banff-red">→</span>
        </p>
      )}
      <div
        role="region"
        aria-label={caption}
        tabIndex={0}
        className="overflow-x-auto border-b border-stone-300 bg-white"
      >
        <table className="w-full min-w-[340px] border-collapse text-left text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead className="bg-charcoal-900 text-white">
            <tr>
              {visible.map((col, c) => (
                <th
                  key={col.key}
                  scope="col"
                  className={`whitespace-nowrap font-body text-[13px] font-semibold ${
                    dense ? "px-2.5 py-3 sm:px-3 sm:py-3.5" : "px-2.5 py-3 sm:px-5 sm:py-4"
                  } ${col.numeric ? "text-right" : ""} ${c === 0 ? "sticky left-0 z-[1] bg-charcoal-900" : ""}`}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className="group/row border-t border-stone-200 transition-colors hover:bg-stone-50">
                {visible.map((col, c) => {
                  const Cell = c === 0 ? "th" : "td";
                  return (
                    <Cell
                      key={col.key}
                      scope={c === 0 ? "row" : undefined}
                      className={`whitespace-nowrap ${dense ? "px-2.5 py-2.5 sm:px-3 sm:py-3" : "px-2.5 py-3 sm:px-5 sm:py-3.5"} ${
                        c === 0
                          ? "sticky left-0 z-[1] bg-white font-semibold text-ink shadow-[1px_0_0_var(--color-stone-200)] group-hover/row:bg-stone-50"
                          : "text-stone-600"
                      } ${col.numeric ? "text-right tabular-nums" : ""}`}
                    >
                      {c === 0 && firstCellHref ? (
                        <Link
                          href={firstCellHref(row)}
                          className="-my-2.5 inline-flex min-h-11 items-center underline decoration-stone-400 underline-offset-4 transition-colors hover:text-banff-red hover:decoration-banff-red"
                        >
                          {row[col.key]}
                          <span className="sr-only">: enquire about this size</span>
                        </Link>
                      ) : (
                        (row[col.key] ?? "—")
                      )}
                    </Cell>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** Two-column label / value list for technical specifications. */
export function SpecList({ rows }: { rows: { label: string; value: string }[] }) {
  return (
    <dl className="divide-y divide-stone-200 border-y border-stone-200">
      {rows.map((row) => (
        <div key={row.label} className="grid grid-cols-2 gap-4 px-4 py-3.5 text-sm sm:px-6 sm:py-4 sm:text-[15px]">
          <dt className="text-stone-600">{row.label}</dt>
          <dd className="text-right text-ink">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
