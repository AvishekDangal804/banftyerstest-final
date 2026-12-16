import type { CSSProperties } from "react";

type FeatureBlockProps = {
  title: string;
  description?: string;
  index?: number;
  surface?: "light" | "dark";
  headingLevel?: "h3" | "h4";
};

/** Numbered feature with a hairline rule that draws in red as it reveals. */
export default function FeatureBlock({
  title,
  description,
  index,
  surface = "light",
  headingLevel: Heading = "h3",
}: FeatureBlockProps) {
  const isDark = surface === "dark";

  return (
    <div
      data-reveal
      style={{ "--reveal-delay": `${(index ?? 0) * 90}ms` } as CSSProperties}
      className={`group/feature relative flex flex-col gap-3 border-t pt-7 ${isDark ? "border-white/15" : "border-stone-300"}`}
    >
      <span
        aria-hidden
        className="absolute -top-px left-0 h-[2px] w-12 origin-left scale-x-0 bg-banff-red transition-transform delay-300 duration-700 ease-out-soft group-[.is-revealed]/feature:scale-x-100"
      />
      {typeof index === "number" && (
        <span className="font-display text-sm font-semibold tabular-nums text-banff-red">
          {String(index + 1).padStart(2, "0")}
        </span>
      )}
      <Heading
        className={`font-display text-2xl font-bold leading-tight tracking-[-0.01em] ${isDark ? "text-white" : "text-ink"}`}
      >
        {title}
      </Heading>
      {description && (
        <p className={`text-[15px] leading-relaxed ${isDark ? "text-white/65" : "text-stone-600"}`}>{description}</p>
      )}
    </div>
  );
}
