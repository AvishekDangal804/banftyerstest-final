type FeatureBlockProps = {
  title: string;
  description?: string;
  index?: number;
  surface?: "light" | "dark";
  /** "line" = minimal top-rule style; "card" = raised card with hover effects. */
  variant?: "line" | "card";
  headingLevel?: "h3" | "h4";
};

export default function FeatureBlock({
  title,
  description,
  index,
  surface = "light",
  variant = "line",
  headingLevel: Heading = "h3",
}: FeatureBlockProps) {
  const isDark = surface === "dark";

  if (variant === "card") {
    const number = typeof index === "number" ? String(index + 1).padStart(2, "0") : null;
    return (
      <div
        className="group reveal-on-scroll relative flex h-full flex-col gap-3 overflow-hidden rounded-2xl border border-cream-200 bg-cream-50/90 p-6 shadow-[0_1px_0_rgba(255,255,255,0.8)_inset,0_10px_30px_-18px_rgba(60,45,20,0.25)] backdrop-blur-[2px] transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1.5 hover:border-accent-green/30 hover:shadow-[0_1px_0_rgba(255,255,255,0.8)_inset,0_24px_50px_-22px_rgba(14,34,56,0.35)] md:p-7"
      >
        {/* Brand bar sweeps in on hover */}
        <span
          aria-hidden
          className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-brand-swoosh transition-transform duration-500 ease-out group-hover:scale-x-100"
        />
        {number && (
          <span
            aria-hidden
            className="pointer-events-none absolute -right-1 -top-3 font-display text-7xl font-extrabold leading-none text-transparent opacity-60 transition-opacity duration-300 [-webkit-text-stroke:1.5px_var(--color-cream-200)] group-hover:opacity-100 group-hover:[-webkit-text-stroke:1.5px_rgb(43_174_77/0.35)]"
          >
            {number}
          </span>
        )}
        {number && (
          <span className="font-display text-sm font-bold tabular-nums text-accent-green">{number}</span>
        )}
        <Heading className="relative font-heading text-lg font-bold tracking-tight text-ink">{title}</Heading>
        {description && <p className="relative text-sm leading-relaxed text-grey-600">{description}</p>}
      </div>
    );
  }

  return (
    <div className={`flex flex-col gap-3 border-t pt-6 ${isDark ? "border-white/15" : "border-grey-200"}`}>
      {typeof index === "number" ? (
        <span className="font-heading text-sm font-semibold tabular-nums text-accent-green">
          {String(index + 1).padStart(2, "0")}
        </span>
      ) : (
        <span className="h-1 w-10 rounded-full bg-brand-swoosh" aria-hidden />
      )}
      <Heading className={`font-heading text-lg font-bold tracking-tight ${isDark ? "text-white" : "text-ink"}`}>
        {title}
      </Heading>
      {description && (
        <p className={`text-sm leading-relaxed ${isDark ? "text-white/65" : "text-grey-600"}`}>{description}</p>
      )}
    </div>
  );
}
