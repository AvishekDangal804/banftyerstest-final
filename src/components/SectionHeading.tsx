type SectionHeadingProps = {
  eyebrow: string;
  heading: string;
  description?: string;
  surface?: "light" | "dark";
  align?: "left" | "center";
};

export default function SectionHeading({
  eyebrow,
  heading,
  description,
  surface = "light",
  align = "left",
}: SectionHeadingProps) {
  const isDark = surface === "dark";
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col gap-4 ${alignClass}`}>
      <span
        className={`text-xs font-semibold uppercase tracking-[0.2em] ${
          isDark ? "text-accent-green" : "text-accent-blue"
        }`}
      >
        {eyebrow}
      </span>
      <h2
        className={`font-heading text-3xl font-bold md:text-4xl lg:text-5xl ${
          isDark ? "text-white" : "text-ink"
        }`}
      >
        {heading}
      </h2>
      {description && (
        <p
          className={`max-w-2xl text-base md:text-lg ${
            isDark ? "text-white/70" : "text-grey-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
