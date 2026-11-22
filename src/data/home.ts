/**
 * Editable homepage content. Copy here sticks to what is confirmed about
 * BANFF (an own-brand tyre range, with BANFF Wheels to follow). Anything
 * needing verified business information is marked as pending.
 */

export type HeroSlide = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  image: { src: string; alt: string };
  /** CSS object-position per breakpoint, so the vehicle stays in frame. */
  position: { mobile: string; desktop: string };
};

// Slides 2 and 3 are crops of the single supplied fleet photo. Replace them
// with dedicated, high-resolution photography when it is available.
export const heroSlides: HeroSlide[] = [
  {
    id: "fleet",
    eyebrow: "BANFF Tyres",
    title: "Tyres that carry the BANFF name.",
    description:
      "Explore the BANFF tyre range: every model, its intended application and its specifications in one place.",
    primaryCta: { label: "Explore tyres", href: "/tyres" },
    secondaryCta: { label: "About BANFF", href: "/about" },
    image: {
      src: "/images/hero-fleet.jpg",
      alt: "Four 4x4 vehicles in BANFF livery fitted with BANFF tyres",
    },
    position: { mobile: "62% 60%", desktop: "70% 55%" },
  },
  {
    id: "ranges",
    eyebrow: "Product ranges",
    title: "Find the right BANFF tyre for your vehicle.",
    description:
      "Browse BANFF tyres by range and compare the intended use, sizes and technical details of each model.",
    primaryCta: { label: "View tyre ranges", href: "/tyres#ranges" },
    secondaryCta: { label: "Product enquiry", href: "/contact" },
    image: {
      src: "/images/fleet-bronco.jpg",
      alt: "Orange 4x4 in BANFF livery fitted with BANFF tyres",
    },
    position: { mobile: "45% 60%", desktop: "60% 55%" },
  },
  {
    id: "wheels",
    eyebrow: "Coming soon",
    title: "BANFF Wheels is on the way.",
    description:
      "BANFF is developing its own wheel range. Details will be published here as soon as they are available.",
    primaryCta: { label: "About BANFF Wheels", href: "/wheels" },
    secondaryCta: { label: "Explore tyres", href: "/tyres" },
    image: {
      src: "/images/fleet-defender.jpg",
      alt: "Green 4x4 in BANFF livery fitted with BANFF tyres",
    },
    position: { mobile: "62% 30%", desktop: "65% 30%" },
  },
];

export const intro = {
  eyebrow: "About BANFF",
  heading: "A tyre brand of its own.",
  paragraphs: [
    "BANFF is a tyre brand. Every tyre presented on this site is a BANFF product, sold under the BANFF name.",
    "Use this site to explore the BANFF ranges, compare models and find the specifications you need. BANFF Wheels will join the line-up in the future.",
  ],
  pending:
    "[Additional brand introduction pending: company background, where BANFF tyres are designed and manufactured, and the markets BANFF serves.]",
};

export const whyBanff = {
  eyebrow: "Why BANFF",
  heading: "[Brand positioning headline pending]",
  description:
    "[Supporting statement pending verified BANFF information about design, testing and quality standards.]",
  points: [
    { title: "[Selling point 1]", description: "[Verified supporting detail pending]" },
    { title: "[Selling point 2]", description: "[Verified supporting detail pending]" },
    { title: "[Selling point 3]", description: "[Verified supporting detail pending]" },
    { title: "[Selling point 4]", description: "[Verified supporting detail pending]" },
  ],
};
