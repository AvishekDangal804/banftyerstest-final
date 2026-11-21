import Link from "next/link";
import { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  surface?: "light" | "dark";
  className?: string;
};

export default function Button({
  href,
  children,
  variant = "primary",
  surface = "light",
  className = "",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 text-sm font-semibold tracking-wide transition-colors duration-200";

  const styles = {
    primary: "bg-accent-blue text-white hover:bg-[#1A7CBD]",
    secondary:
      surface === "dark"
        ? "border border-white/40 text-white hover:border-white hover:bg-white/10"
        : "border border-ink/30 text-ink hover:border-ink hover:bg-ink/5",
  };

  return (
    <Link href={href} className={`${base} ${styles[variant]} ${className}`}>
      {children}
    </Link>
  );
}
