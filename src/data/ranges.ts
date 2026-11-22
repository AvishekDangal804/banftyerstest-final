import type { ProductImage, ProductKind } from "./products";

/**
 * Product ranges (categories). Every product belongs to exactly one range.
 *
 * Ranges below group the BANFF models named in the supplied product imagery.
 * The grouping itself is an editorial choice — rename or regroup freely.
 * `confirmed: false` marks copy that still needs verification. Wheel ranges
 * can be added later with `kind: "wheel"` — no page changes are required.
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
    slug: "4x4-suv",
    kind: "tyre",
    name: "4x4 & SUV",
    summary: "All-terrain, highway-terrain, mud-terrain and off-road tyres for 4x4 and SUV vehicles.",
    intro:
      "The BANFF 4x4 & SUV range covers four tread types: Trail-A/T (all terrain), Road-H/T (highway terrain), Mud-MT (mud terrain) and X-Terrain (off-road).",
    vehicleTypes: ["4x4", "SUV"],
    image: {
      src: "/images/tyres/range-4x4-suv.jpg",
      alt: "Two stacked BANFF 4x4 and SUV tyres",
      width: 690,
      height: 494,
    },
    confirmed: true,
  },
  {
    slug: "passenger-touring",
    kind: "tyre",
    name: "Passenger & Touring",
    summary: "Touring tyres for passenger cars, led by the BANFF Touring L/S (Luxury Sport).",
    intro: "The BANFF Passenger & Touring range includes the BANFF Touring L/S (Luxury Sport).",
    vehicleTypes: ["Passenger cars"],
    image: {
      src: "/images/tyres/range-passenger.jpg",
      alt: "Three BANFF passenger tyres on alloy wheels",
      width: 906,
      height: 488,
    },
    confirmed: true,
  },
  {
    slug: "commercial",
    kind: "tyre",
    name: "Commercial & Heavy Duty",
    summary: "Tyres for vans and heavy-duty applications: Van-Commercial and Super-Single.",
    intro:
      "The BANFF Commercial & Heavy Duty range includes the BANFF Van-Commercial tyre and the heavy-duty BANFF Super-Single.",
    vehicleTypes: ["Vans", "Commercial", "Heavy duty"],
    image: {
      src: "/images/tyres/van-commercial.jpg",
      alt: "BANFF Van-Commercial tyre on a steel wheel",
      width: 676,
      height: 444,
    },
    confirmed: true,
  },
];
