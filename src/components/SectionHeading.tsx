import { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  heading: ReactNode;
  description?: ReactNode;
  surface?: "light" | "dark";
  align?: "left" | "center";
  as?: "h1" | "h2";
  size?: "md" | "lg";
  id?: string;
  className?: string;
};

/** Small uppercase label with a red tick, used above headings. */
export function Eyebrow({
  children,
  surface = "light",
  className = "",
}: {
  children: ReactNode;
  surface?: "light" | "dark";
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-3 font-body text-[12px] font-medium uppercase tracking-[0.14em] ${
        surface === "dark" ? "text-white/70" : "text-stone-600"
      } ${className}`}
    >
      <span aria-hidden className="h-[3px] w-5 bg-banff-red" />
      {children}
    </span>
  );
}

/** Adds BANFF's red full stop to a heading that ends with one. */
export function RedStop({ children }: { children: string }) {
  if (!children.endsWith(".")) return <>{children}</>;
  return (
    <>
      {children.slice(0, -1)}
      <span className="text-banff-red">.</span>
    </>
  );
}

export default function SectionHeading({
  eyebrow,
  heading,
  description,
  surface = "light",
  align = "left",
  as: Tag = "h2",
  size = "md",
  id,
  className = "",
}: SectionHeadingProps) {
  const isDark = surface === "dark";
  const alignClass = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <div data-reveal className={`flex max-w-3xl flex-col gap-4 ${alignClass} ${className}`}>
      {eyebrow && <Eyebrow surface={surface}>{eyebrow}</Eyebrow>}
      <Tag
        id={id}
        className={`font-display font-extrabold uppercase leading-[0.98] tracking-[-0.005em] text-balance ${
          size === "lg"
            ? "text-[2.125rem] sm:text-[2.625rem] lg:text-[2.875rem]"
            : "text-[2rem] sm:text-[2.5rem] lg:text-[2.75rem]"
        } ${isDark ? "text-white" : "text-ink"}`}
      >
        {typeof heading === "string" ? <RedStop>{heading}</RedStop> : heading}
      </Tag>
      {description && (
        <p
          className={`max-w-2xl text-base leading-relaxed text-pretty md:text-lg ${
            isDark ? "text-white/70" : "text-stone-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
