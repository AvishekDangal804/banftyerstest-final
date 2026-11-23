/**
 * Editable homepage content. Copy here sticks to what is confirmed about
 * BANFF (an own-brand tyre range, with BANFF Wheels to follow). Anything
 * needing verified business information is marked as pending.
 */

export type HeroSlide = {
  id: string;
  /** Each line renders on its own row, followed by an accent full stop. */
  titleLines: string[];
  description: string;
  image: { src: string; alt: string };
  /** CSS object-position, so the subject stays in frame. */
  position: string;
  /** Light studio photos are toned down so they sit on the navy panel. */
  tone?: "light" | "dark";
};

export const heroEyebrow = "BANFF Tyres & Wheels";

/** `{count}` is replaced with the live number of tyre models, spelled out. */
export const heroSlides: HeroSlide[] = [
  {
    id: "range",
    titleLines: ["One name", "{count} tyres"],
    description:
      "The BANFF range covers 4x4 & SUV, passenger and commercial tyres, each with its own intended application.",
    image: { src: "/images/hero/hero-ute.jpg", alt: "Dark grey dual-cab 4x4 ute on all-terrain tyres in a dark studio" },
    position: "50% 50%",
    tone: "dark",
  },
  {
    id: "4x4",
    titleLines: ["Highway to", "mud terrain"],
    description:
      "Trail-A/T, Road-H/T, Mud-MT and X-Terrain: four tread types in the BANFF 4x4 & SUV range.",
    image: { src: "/images/hero/hero-mud.jpg", alt: "Mud-terrain tyre with mud flying off the tread" },
    position: "50% 50%",
    tone: "dark",
  },
  {
    id: "commercial",
    titleLines: ["Touring to", "heavy duty"],
    description:
      "From the Touring L/S for passenger cars to the BANFF Van-Commercial and the heavy-duty Super-Single.",
    image: { src: "/images/hero/hero-lineup.jpg", alt: "Four tyres in a row, from a passenger touring tyre to a heavy-duty truck tyre" },
    position: "50% 50%",
    tone: "dark",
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
