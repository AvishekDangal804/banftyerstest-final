import Link from "next/link";
import { ReactNode } from "react";

/**
 * - primary: charcoal, the default action
 * - accent: BANFF red, kept for enquiry actions so red stays meaningful
 * - secondary: outlined
 * - link: text link with arrow
 */
export type ButtonVariant = "primary" | "accent" | "secondary" | "link";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  surface?: "light" | "dark";
  size?: "md" | "lg";
  className?: string;
  arrow?: boolean;
};

export function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      fill="none"
      className={`h-4 w-4 shrink-0 transition-transform duration-300 ease-out-soft group-hover:translate-x-1 ${className}`}
    >
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function buttonClasses(
  variant: ButtonVariant = "primary",
  surface: "light" | "dark" = "light",
  size: "md" | "lg" = "md",
) {
  if (variant === "link") {
    return `group inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold transition-colors duration-200 ${
      surface === "dark" ? "text-white hover:text-white/75" : "text-ink hover:text-banff-red"
    }`;
  }
  const base = `group inline-flex items-center justify-center gap-2.5 rounded-full font-body font-semibold uppercase tracking-[0.06em] transition-[background-color,border-color,color,box-shadow,transform] duration-300 ease-out-soft active:scale-[0.98] ${
    size === "lg" ? "h-14 px-8 text-[15px]" : "h-12 px-6 text-[14px]"
  }`;
  if (variant === "accent") {
    return `${base} bg-banff-red text-white shadow-[0_10px_24px_-12px_rgba(215,25,32,0.7)] hover:bg-banff-red-dark`;
  }
  if (variant === "primary") {
    return surface === "dark"
      ? `${base} bg-white text-ink hover:bg-stone-100`
      : `${base} bg-charcoal-900 text-white hover:bg-charcoal-700`;
  }
  return `${base} border ${
    surface === "dark"
      ? "border-white/30 text-white hover:border-white hover:bg-white/10"
      : "border-stone-300 bg-white/60 text-ink hover:border-charcoal-900 hover:bg-white"
  }`;
}

export default function Button({
  href,
  children,
  variant = "primary",
  surface = "light",
  size = "md",
  className = "",
  arrow = variant === "link",
}: ButtonProps) {
  return (
    <Link href={href} className={`${buttonClasses(variant, surface, size)} ${className}`}>
      {children}
      {arrow && <ArrowIcon />}
    </Link>
  );
}
