/**
 * Site-wide configuration.
 *
 * Contact and social details are intentionally `null` until BANFF supplies
 * verified information. Components hide or flag anything that is `null`, so
 * filling a value in here is all that is needed to publish it everywhere.
 */

export type NavLink = { href: string; label: string };

export const site = {
  name: "BANFF Tyres",
  shortName: "BANFF",
  url: "https://banfftyres.com.au",
  /** Short, factual description used for default meta tags and the footer. */
  description:
    "BANFF is a tyre brand. Explore the BANFF tyre range, with models, intended applications and specifications. BANFF Wheels is coming soon.",
  footerBlurb:
    "BANFF is a tyre brand. This site showcases the BANFF tyre range, with BANFF Wheels to follow.",
  ogImage: {
    src: "/images/hero-fleet.jpg",
    width: 2000,
    height: 1116,
    alt: "Four 4x4 vehicles in BANFF livery fitted with BANFF tyres",
  },
  contact: {
    email: null as string | null,
    phone: null as string | null,
    address: null as string | null,
    hours: null as string | null,
  },
  social: [] as { label: string; href: string }[],
} as const;

export const mainNav: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About BANFF" },
  { href: "/tyres", label: "Tyres" },
  { href: "/contact", label: "Contact" },
];
