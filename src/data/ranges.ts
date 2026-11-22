import type { ProductImage, ProductKind } from "./products";

/**
 * Product ranges (categories). Every product belongs to exactly one range.
 *
 * `confirmed: false` marks ranges that are layout placeholders and still
 * need to be confirmed against the real BANFF line-up. Wheel ranges can be
 * added here later with `kind: "wheel"` — no page changes are required.
 */
export type ProductRange = {
  slug: string;
  kind: ProductKind;
  name: string;
  /** One-line summary used on cards. */
  summary: string;
  /** Longer intro used on the range page. */
  intro: string;
  /** Vehicle types this range is intended for. */
  vehicleTypes: string[];
  image: ProductImage;
  confirmed: boolean;
};

export const ranges: ProductRange[] = [
  {
    slug: "4x4-all-terrain",
    kind: "tyre",
    name: "4x4 & All-Terrain",
    summary: "[Range summary pending — confirm range and intended use]",
    intro:
      "[Range introduction pending verified BANFF product information. Describe the intended vehicles and driving conditions for this range.]",
    vehicleTypes: ["4x4", "SUV"],
    image: {
      src: "/images/fleet-bronco.jpg",
      alt: "Orange 4x4 in BANFF livery fitted with BANFF tyres",
      width: 1080,
      height: 610,
    },
    confirmed: false,
  },
  {
    slug: "passenger-suv",
    kind: "tyre",
    name: "Passenger & SUV",
    summary: "[Range summary pending — confirm range and intended use]",
    intro:
      "[Range introduction pending verified BANFF product information. Describe the intended vehicles and driving conditions for this range.]",
    vehicleTypes: ["Passenger", "SUV"],
    image: {
      src: "/images/fleet-landcruiser.jpg",
      alt: "White SUV in BANFF livery fitted with BANFF tyres",
      width: 1020,
      height: 575,
    },
    confirmed: false,
  },
  {
    slug: "light-commercial",
    kind: "tyre",
    name: "Light Commercial",
    summary: "[Range summary pending — confirm range and intended use]",
    intro:
      "[Range introduction pending verified BANFF product information. Describe the intended vehicles and driving conditions for this range.]",
    vehicleTypes: ["Light commercial"],
    image: {
      src: "/images/fleet-defender.jpg",
      alt: "Green 4x4 in BANFF livery fitted with BANFF tyres",
      width: 960,
      height: 540,
    },
    confirmed: false,
  },
];
