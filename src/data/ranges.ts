import type { ProductImage, ProductKind } from "./products";

/**
 * Product ranges (categories). Every product belongs to exactly one range.
 *
 * Ranges group the factory catalogue categories: SUV + AT → 4x4 & SUV;
 * HP + UHP + Taxi → Passenger & Touring; LTR + ST → Light Truck & Commercial;
 * Winter → Winter.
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
    summary: "All-terrain, rugged-terrain and SUV tyres for 4x4s, SUVs and pickups.",
    intro:
      "The BANFF 4x4 & SUV range covers the Gripper A/T A33 and Gripper R/T A11, the DK301, DK306, DK309 and DK788 all-terrain patterns, and the DK365 SUV tyre.",
    vehicleTypes: ["4x4", "SUV", "Pickup"],
    image: {
      src: "/images/ranges/4x4-outback.jpg",
      alt: "Dark grey dual-cab 4x4 ute driving on a red dirt outback track at sunset",
      width: 928,
      height: 1152,
    },
    confirmed: true,
  },
  {
    slug: "passenger-touring",
    kind: "tyre",
    name: "Passenger & Touring",
    summary: "HP, UHP and taxi tyres for passenger cars, from 12 to 21 inches.",
    intro:
      "The BANFF Passenger & Touring range includes nine HP (high performance) patterns, five UHP (ultra-high performance) patterns and the DK778 taxi tyre.",
    vehicleTypes: ["Passenger cars"],
    image: {
      src: "/images/ranges/passenger-coastal.jpg",
      alt: "Front wheel of a dark blue passenger car driving on a coastal highway at dusk",
      width: 928,
      height: 1152,
    },
    confirmed: true,
  },
  {
    slug: "commercial",
    kind: "tyre",
    name: "Light Truck & Commercial",
    summary: "LTR light truck tyres and the DK688 ST trailer tyre.",
    intro:
      "The BANFF Light Truck & Commercial range includes eleven LTR (light truck radial) patterns for light-duty trucks and the DK688 ST (special trailer) tyre.",
    vehicleTypes: ["Light trucks", "Trailers"],
    image: {
      src: "/images/ranges/commercial-depot.jpg",
      alt: "White van and heavy truck parked at a logistics depot at dusk",
      width: 928,
      height: 1152,
    },
    confirmed: true,
  },
  {
    slug: "winter",
    kind: "tyre",
    name: "Winter",
    summary: "Winter tyres for ice and snow: DK606, DK609, DK669 and DK679.",
    intro:
      "The BANFF Winter range includes four patterns designed for grip and braking on ice and snow: DK606 and DK609 for passenger cars, DK679 for SUVs and DK669 for light trucks.",
    vehicleTypes: ["Passenger cars", "SUV", "Light trucks"],
    image: {
      src: "/images/ranges/winter-road.jpg",
      alt: "Car tyre driving through fresh snow on an icy road at dusk",
      width: 864,
      height: 1152,
    },
    confirmed: true,
  },
];
