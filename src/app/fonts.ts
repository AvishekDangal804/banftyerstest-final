import { Barlow_Semi_Condensed, Inter } from "next/font/google";

/**
 * Site typefaces.
 * - Display: Barlow Semi Condensed — confident, automotive headline face.
 * - Body: Inter — highly legible text face for copy, tables and forms.
 */
export const display = Barlow_Semi_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display-src",
  display: "swap",
});

export const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body-src",
  display: "swap",
});
