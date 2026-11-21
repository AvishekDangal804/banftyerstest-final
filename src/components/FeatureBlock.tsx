type FeatureBlockProps = {
  title: string;
  description: string;
  surface?: "light" | "dark";
};

export default function FeatureBlock({
  title,
  description,
  surface = "light",
}: FeatureBlockProps) {
  const isDark = surface === "dark";

  return (
    <div className="flex flex-col gap-3">
      <span className="h-1 w-10 rounded-full bg-brand-swoosh" aria-hidden />
      <h3
        className={`font-heading text-lg font-bold ${isDark ? "text-white" : "text-ink"}`}
      >
        {title}
      </h3>
      <p className={`text-sm ${isDark ? "text-white/70" : "text-grey-600"}`}>
        {description}
      </p>
    </div>
  );
}
