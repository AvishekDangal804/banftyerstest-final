import { ReactNode } from "react";
import Container from "./Container";

export type Tone = "white" | "stone" | "warm" | "charcoal";

const toneClasses: Record<Tone, string> = {
  white: "bg-white text-ink",
  stone: "bg-stone-50 text-ink",
  warm: "bg-stone-100 text-ink",
  charcoal: "bg-charcoal-900 text-white",
};

export function isDarkTone(tone: Tone) {
  return tone === "charcoal";
}

type SectionProps = {
  children: ReactNode;
  tone?: Tone;
  id?: string;
  className?: string;
  /** Skip the inner Container for full-bleed layouts. */
  bleed?: boolean;
  /** Tighter vertical padding for compact sections. */
  compact?: boolean;
  "aria-labelledby"?: string;
};

/** Consistent vertical rhythm + background for every page section. */
export default function Section({
  children,
  tone = "white",
  id,
  className = "",
  bleed = false,
  compact = false,
  ...rest
}: SectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-header ${
        compact ? "py-12 md:py-16" : "py-section-mobile md:py-section-tablet lg:py-section"
      } ${toneClasses[tone]} ${className}`}
      {...rest}
    >
      {bleed ? children : <Container>{children}</Container>}
    </section>
  );
}
