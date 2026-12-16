/**
 * Neutral stand-in shown wherever a BANFF product photo has not been supplied.
 * It is deliberately abstract so it is never mistaken for a real product image.
 */
export default function TyrePlaceholder({
  label = "Photo coming soon",
  surface = "light",
  className = "",
}: {
  label?: string;
  /** "studio" matches the red studio backdrop used for product photos. */
  surface?: "light" | "dark" | "studio";
  className?: string;
}) {
  const studio = surface === "studio";
  const dark = surface === "dark" || studio;
  const stroke = studio ? "rgba(255,255,255,0.2)" : dark ? "rgba(255,255,255,0.18)" : "rgba(14,34,56,0.14)";
  const gap = studio ? "rgba(92,8,12,0.9)" : dark ? "#16191e" : "#eef1f4";
  const treads = Array.from({ length: 36 }, (_, i) => i * 10);

  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center gap-4 ${
        studio
          ? "bg-[radial-gradient(75%_85%_at_50%_36%,#c81a20_0%,#840d13_55%,#2e0407_100%)]"
          : dark
            ? "bg-charcoal-800"
            : "bg-gradient-to-br from-stone-100 to-stone-200/70"
      } ${className}`}
    >
      <svg viewBox="0 0 200 200" aria-hidden className="w-2/5 max-w-[180px]">
        <circle cx="100" cy="100" r="92" fill="none" stroke={stroke} strokeWidth="14" />
        <circle cx="100" cy="100" r="62" fill="none" stroke={stroke} strokeWidth="2" />
        <circle cx="100" cy="100" r="40" fill="none" stroke={stroke} strokeWidth="2" />
        <circle cx="100" cy="100" r="10" fill={stroke} />
        {treads.map((deg) => (
          <line
            key={deg}
            x1="100"
            y1="4"
            x2="100"
            y2="20"
            stroke={gap}
            strokeWidth="3"
            transform={`rotate(${deg} 100 100)`}
          />
        ))}
        {[0, 72, 144, 216, 288].map((deg) => (
          <line
            key={deg}
            x1="100"
            y1="48"
            x2="100"
            y2="88"
            stroke={stroke}
            strokeWidth="6"
            strokeLinecap="round"
            transform={`rotate(${deg} 100 100)`}
          />
        ))}
      </svg>
      <span
        className={`text-center text-[10px] font-semibold uppercase tracking-[0.2em] sm:text-[11px] ${
          studio ? "text-white/60" : dark ? "text-white/45" : "text-stone-500"
        }`}
      >
        {label}
      </span>
    </div>
  );
}
