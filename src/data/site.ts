/**
 * Site-wide configuration.
 *
 * SAMPLE CONTENT: the contact details below are placeholders so the layout
 * is complete. The phone number uses an ACMA range reserved for fictional
 * use, so it can never reach a real person. Replace with BANFF's real details
 * before launch. Setting a value to `null` hides it everywhere.
 */

export type NavLink = { href: string; label: string; /** Small tag shown after the label. */ note?: string };

/**
 * BANFF Tyres logo. `onDark` is the supplied artwork (white wordmark, red
 * swoosh and speed lines); `onLight` is the same artwork with the white
 * lettering set in charcoal for white backgrounds. Red parts are unchanged.
 */
export const logo = {
  onDark: "/brand/banff-tyres-logo-white.png",
  onLight: "/brand/banff-tyres-logo-dark.png",
  width: 1640,
  height: 459,
  alt: "BANFF Tyres",
} as const;

export const site = {
  name: "BANFF Tyres",
  shortName: "BANFF",
  url: "https://banfftyres.com.au",
  /** Short, factual description used for default meta tags and the footer. */
  description:
    "BANFF Tyres: passenger, 4x4 & SUV, light truck & commercial and winter tyres developed for Australian roads. Explore every model, its sizes and specifications.",
  footerBlurb:
    "BANFF Tyres develops passenger, 4x4 & SUV, light truck & commercial and winter tyres for Australian roads, with BANFF Wheels coming soon.",
  ogImage: {
    src: "/images/social/og-banff-tyres.jpg",
    width: 1200,
    height: 630,
    alt: "BANFF Tyres logo beside three BANFF 4x4 tyres on a red studio backdrop",
  },
  contact: {
    email: "sales@banfftyres.com.au" as string | null,
    phone: "(03) 5550 4120" as string | null,
    address: "Melbourne, Victoria\nAustralia" as string | null,
    hours: "Monday – Friday, 8:00am – 5:00pm AEST" as string | null,
    /**
     * What the homepage map shows. BANFF's location is not confirmed yet, so
     * the map shows Australia as a whole. Once the street address is
     * confirmed, put it here and set mapZoom to about 15 to pin it. Set to
     * null to hide the map.
     */
    mapQuery: "Australia" as string | null,
    mapZoom: 4,
  },
  social: [] as { label: string; href: string }[],
} as const;

/** Header menu, on desktop and in the mobile menu. */
export const headerNav: NavLink[] = [
  { href: "/tyres", label: "Tyres" },
  { href: "/wheels", label: "BANFF Wheels", note: "Coming soon" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

/** Footer "Explore" list. */
export const mainNav: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About BANFF" },
  { href: "/tyres", label: "Tyres" },
  { href: "/contact", label: "Contact" },
];
