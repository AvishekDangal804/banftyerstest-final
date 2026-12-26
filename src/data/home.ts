/**
 * Editable homepage content. Copy here sticks to what is confirmed about
 * BANFF (an own-brand tyre range, with BANFF Wheels to follow). Anything
 * marked SAMPLE CONTENT is placeholder copy to replace before launch.
 */

export type HeroSlide = {
  id: string;
  /** Two short lines. The last one ends with a red full stop. */
  headline: string[];
  lead: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  image: { src: string; alt: string; width: number; height: number };
  /**
   * Optional silent video that plays over the photo. Its first frame must match
   * `image`, which shows first and stays if the video cannot play.
   */
  video?: { desktop: string; mobile: string; seconds: number };
  /** "full" fills the hero on desktop; "right" sits in the right 70% on the background colour. */
  layout: "full" | "right";
  /** Light photos carry a dark headline, dark photos a white one (desktop). */
  tone: "light" | "dark";
  background: string;
  /** "contain" shows the whole photo on phones and tablets instead of filling the box. */
  fit?: "contain";
  /** CSS object-position on tablets and desktop. */
  position: string;
  /** CSS object-position on phones, where the photo is cropped to 4:3. */
  phonePosition: string;
};

/**
 * Homepage hero slides, in order. `{models}` and `{sizes}` are replaced with
 * the live totals. All four photos are AI-generated scenes without badges or
 * lettering. To swap one, save the new photo under a new name and update `image`.
 */
export const heroSlides: HeroSlide[] = [
  {
    id: "road",
    headline: ["Built for the", "road ahead"],
    lead: "4x4 & SUV, passenger, light truck and winter tyres for Australian roads.",
    primaryCta: { label: "Find your tyre", href: "#finder" },
    secondaryCta: { label: "View all {models} models", href: "/tyres" },
    image: {
      src: "/images/hero/hero-outback.jpg",
      alt: "Dark grey dual-cab 4x4 tray ute driving away on a red dirt road in outback Australia, dust rising behind its tyres",
      width: 1920,
      height: 1080,
    },
    video: { desktop: "/videos/hero-outback-1080.mp4", mobile: "/videos/hero-outback-720.mp4", seconds: 8 },
    layout: "full",
    tone: "light",
    background: "#8a4a2c",
    position: "50% 60%",
    phonePosition: "98% 50%",
  },
  {
    id: "range",
    headline: ["One name", "{models} tyres"],
    lead: "The BANFF range covers 4x4 & SUV, passenger, light truck and winter tyres.",
    primaryCta: { label: "View all tyres", href: "/tyres" },
    secondaryCta: { label: "Find your tyre", href: "#finder" },
    image: {
      src: "/images/hero/hero-ute-hd.jpg",
      alt: "Dark grey dual-cab 4x4 ute on all-terrain tyres in a dark studio",
      width: 2816,
      height: 1536,
    },
    layout: "full",
    tone: "dark",
    background: "#070b10",
    position: "50% 50%",
    phonePosition: "62% 50%",
  },
  {
    id: "4x4",
    headline: ["Made to go", "off the road"],
    lead: "All-terrain, rugged-terrain and SUV tyres for 4x4s, SUVs and pickups.",
    primaryCta: { label: "4x4 & SUV range", href: "/tyres/range/4x4-suv" },
    secondaryCta: { label: "Find your tyre", href: "#finder" },
    image: {
      src: "/images/hero/hero-mud.jpg",
      alt: "Off-road tyre with mud flying off the tread",
      width: 1408,
      height: 768,
    },
    layout: "right",
    tone: "dark",
    background: "#05090e",
    position: "50% 100%",
    phonePosition: "60% 100%",
  },
  {
    id: "touring",
    headline: ["Touring to", "light truck"],
    lead: "Passenger, SUV, light truck and trailer tyres, listed in {sizes} sizes.",
    primaryCta: { label: "Search by size", href: "/tyres" },
    secondaryCta: { label: "Find your tyre", href: "#finder" },
    image: {
      src: "/images/hero/hero-tyres.jpg",
      alt: "Four tyres in a row, from a passenger touring tyre to a deep-tread truck tyre",
      width: 1536,
      height: 1024,
    },
    layout: "right",
    tone: "dark",
    background: "#030817",
    fit: "contain",
    position: "50% 100%",
    phonePosition: "50% 100%",
  },
];

export type HeroMedia = {
  /** Always required: shown on its own, and used as the video's poster and fallback. */
  image: { src: string; alt: string; /** CSS object-position so the vehicle stays in frame. */ position: string };
  /**
   * Optional background video. To switch the hero to video, add the files to
   * /public/videos and fill this in; nothing else needs to change. The video
   * only plays on larger screens with motion allowed and no data saver; everyone
   * else sees `image`.
   */
  video?: { mp4: string; webm?: string };
};

/**
 * Previous homepage hero (background video). Not shown in the redesign, which
 * uses `heroSlides` above; kept until the redesign is approved.
 *
 * Current video: AI-generated placeholder (Dreamina), still carrying the
 * "Dreamina AI" watermark. Replace it before launch:
 *   1. Export the final watermark-free clip (no audio, 8–15 s).
 *   2. Encode it (commands in docs/HERO-VIDEO.md) and save the three files
 *      under NEW names, e.g. banff-hero-v2.mp4 / .webm / -poster.jpg, so
 *      browsers never show a cached old copy.
 *   3. Update the three paths below. Nothing else needs to change.
 */
export const heroMedia: HeroMedia = {
  image: {
    // First frame of the video: the poster while it loads, and the still
    // shown on phones, slow connections and with reduced motion.
    src: "/images/hero/banff-hero-poster.jpg",
    alt: "Dark dual-cab 4x4 ute kicking up red dust on an outback track at sunset",
    position: "62% 50%",
  },
  video: { mp4: "/videos/banff-hero.mp4", webm: "/videos/banff-hero.webm" },
};

/**
 * The previous three-slide hero carousel. Not shown while the hero uses a single
 * background image or video; kept so the slides can be restored if needed.
 */

export const intro = {
  eyebrow: "About BANFF",
  heading: "A tyre brand of its own.",
  // AI-generated illustration. Replace with a real photo of BANFF's premises
  // when available — save it under a new file name and update `src`, so
  // cached copies of this image are never served.
  image: {
    src: "/images/about/workshop.jpg",
    alt: "Stack of four BANFF tyres in a clean workshop",
    /** Crop for the wide banner: centres on the tyre stack. */
    position: "50% 62%",
  },
  // SAMPLE CONTENT: replace with BANFF's verified brand story before launch.
  paragraphs: [
    "BANFF Tyres develops passenger, 4x4 & SUV and commercial tyres for the roads, loads and climate Australian drivers deal with every day.",
    "From the daily commute to remote outback tracks and light-truck work, every BANFF tyre is designed around one idea: dependable performance you never have to think about. BANFF Wheels will join the line-up soon.",
  ],
};

// SAMPLE CONTENT: replace with verified selling points before launch.
export const whyBanff = {
  eyebrow: "Why BANFF",
  heading: "Built for Australian conditions.",
  description:
    "Heat, corrugations, long highway runs and wet coastal roads: every BANFF tyre is developed and tested with these conditions in mind.",
  points: [
    {
      title: "Engineered for local roads",
      description: "Tread compounds and patterns chosen for Australian heat, coarse-chip bitumen and unsealed tracks.",
    },
    {
      title: "Tested before release",
      description: "Every model goes through load, high-speed and wear testing before it reaches the market.",
    },
    {
      title: "One brand, every vehicle",
      description: "Passenger, 4x4 & SUV, light truck, trailer and winter tyres, so a whole fleet can run on BANFF.",
    },
    {
      title: "Support nationwide",
      description: "Stock, fitment advice and technical support for workshops, fleets and retailers across Australia.",
    },
  ],
};

/**
 * Homepage photo grid: eight BANFF-branded tyre photos (from the original
 * product imagery), shown as a visual introduction to the ranges.
 *
 * DEMO IMAGERY: these photos are not of the catalogue models, so they are
 * deliberately not labelled with model names. Replace them with photos of
 * real catalogue tyres when the factory supplies clean images.
 */
export const showcase = [
  {
    label: "4x4 & SUV",
    href: "/tyres/range/4x4-suv",
    image: { src: "/images/showcase/all-terrain.jpg", alt: "All-terrain tyre with BANFF sidewall lettering on a black alloy wheel" },
  },
  {
    label: "Passenger & Touring",
    href: "/tyres/range/passenger-touring",
    image: { src: "/images/showcase/touring.jpg", alt: "Passenger tyre with BANFF sidewall lettering on a silver multi-spoke alloy wheel" },
  },
  {
    label: "4x4 & SUV",
    href: "/tyres/range/4x4-suv",
    image: { src: "/images/showcase/off-road.jpg", alt: "Off-road tyre with BANFF sidewall lettering on a bronze alloy wheel" },
  },
  {
    label: "Light Truck & Commercial",
    href: "/tyres/range/commercial",
    image: { src: "/images/showcase/light-truck.jpg", alt: "Light truck tyre with BANFF sidewall lettering on a silver steel wheel" },
  },
  {
    label: "4x4 & SUV",
    href: "/tyres/range/4x4-suv",
    image: { src: "/images/showcase/mud.jpg", alt: "Off-road tyre with chunky tread and BANFF sidewall lettering on a black beadlock-style wheel" },
  },
  {
    label: "Passenger & Touring",
    href: "/tyres/range/passenger-touring",
    image: { src: "/images/showcase/performance.jpg", alt: "Low-profile tyre with BANFF sidewall lettering on a gloss black alloy wheel" },
  },
  {
    label: "4x4 & SUV",
    href: "/tyres/range/4x4-suv",
    image: { src: "/images/showcase/highway.jpg", alt: "Highway tyre with BANFF sidewall lettering on a graphite five-spoke alloy wheel" },
  },
  {
    label: "Passenger & Touring",
    href: "/tyres/range/passenger-touring",
    image: { src: "/images/showcase/economy.jpg", alt: "Passenger tyre with BANFF sidewall lettering on a silver ten-spoke alloy wheel" },
  },
];
