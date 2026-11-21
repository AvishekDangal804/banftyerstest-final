export type ProductCategory = "tyre" | "wheel";

export type Product = {
  slug: string;
  category: ProductCategory;
  name: string;
  tagline: string;
  application: string;
  description: string;
  features: string[];
  sizes: string[];
  specs: {
    sectionWidth: string;
    aspectRatio: string;
    rimDiameter: string;
    loadIndex: string;
    speedIndex: string;
  };
  image?: string;
};

// PLACEHOLDER DATA — for layout/template purposes only.
// Replace every entry with real BANFF tyre models and verified specs before launch.
export const products: Product[] = [
  {
    slug: "placeholder-model-a",
    category: "tyre",
    name: "[Model Name Pending]",
    tagline: "[Category — e.g. All-Terrain SUV Tyre]",
    application: "[Intended vehicle/application pending]",
    description: "[Model description pending real product information]",
    features: [
      "[Feature 1 — benefit pending]",
      "[Feature 2 — benefit pending]",
      "[Feature 3 — benefit pending]",
    ],
    sizes: ["— / — R—", "— / — R—"],
    specs: {
      sectionWidth: "—",
      aspectRatio: "—",
      rimDiameter: "—",
      loadIndex: "—",
      speedIndex: "—",
    },
  },
  {
    slug: "placeholder-model-b",
    category: "tyre",
    name: "[Model Name Pending]",
    tagline: "[Category — e.g. Passenger Touring Tyre]",
    application: "[Intended vehicle/application pending]",
    description: "[Model description pending real product information]",
    features: [
      "[Feature 1 — benefit pending]",
      "[Feature 2 — benefit pending]",
      "[Feature 3 — benefit pending]",
    ],
    sizes: ["— / — R—", "— / — R—"],
    specs: {
      sectionWidth: "—",
      aspectRatio: "—",
      rimDiameter: "—",
      loadIndex: "—",
      speedIndex: "—",
    },
  },
];
