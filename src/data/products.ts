/**
 * Central product data.
 *
 * Every BANFF product (tyres now, wheels later) is one entry in `products`.
 * Adding a model = adding an object here; its card, detail page, range page
 * listing, sitemap entry and metadata are generated automatically.
 *
 * DO NOT publish invented data. Leave a field empty (`[]` / `undefined`) and
 * the page will show a clearly marked "pending" state instead.
 */

export type ProductKind = "tyre" | "wheel";

export type ProductImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ProductFeature = {
  title: string;
  description?: string;
};

/** One row of the sizes table. Columns with no data in any row are hidden. */
export type ProductSize = {
  size: string;
  loadIndex?: string;
  speedRating?: string;
  construction?: string;
  notes?: string;
};

export type SpecRow = { label: string; value: string };

export type Product = {
  slug: string;
  kind: ProductKind;
  /** Slug of the range in `ranges.ts`. */
  range: string;
  name: string;
  /** Short description for cards (one sentence). */
  summary: string;
  /** Overview paragraphs for the detail page. */
  overview: string[];
  /** Intended application, e.g. "Daily driving and light off-road use". */
  application: string;
  vehicleTypes: string[];
  features: ProductFeature[];
  sizes: ProductSize[];
  specs: SpecRow[];
  images: {
    main?: ProductImage;
    tread?: ProductImage;
    gallery?: ProductImage[];
  };
  featured?: boolean;
  /** True while the entry is layout placeholder content. */
  placeholder?: boolean;
};

// PLACEHOLDER DATA — for layout purposes only.
// Replace each entry with a real BANFF model and verified specifications before launch.
export const products: Product[] = [
  {
    slug: "placeholder-model-a",
    kind: "tyre",
    range: "4x4-all-terrain",
    name: "[Model Name A]",
    summary: "[One-sentence model summary pending verified product information]",
    overview: [
      "[Product overview pending. Describe what this model is designed for and who it suits, using verified BANFF product information only.]",
    ],
    application: "[Intended application pending]",
    vehicleTypes: ["4x4", "SUV"],
    features: [
      { title: "[Key feature 1]", description: "[Feature detail pending]" },
      { title: "[Key feature 2]", description: "[Feature detail pending]" },
      { title: "[Key feature 3]", description: "[Feature detail pending]" },
    ],
    sizes: [],
    specs: [],
    images: {},
    featured: true,
    placeholder: true,
  },
  {
    slug: "placeholder-model-b",
    kind: "tyre",
    range: "passenger-suv",
    name: "[Model Name B]",
    summary: "[One-sentence model summary pending verified product information]",
    overview: [
      "[Product overview pending. Describe what this model is designed for and who it suits, using verified BANFF product information only.]",
    ],
    application: "[Intended application pending]",
    vehicleTypes: ["SUV"],
    features: [
      { title: "[Key feature 1]", description: "[Feature detail pending]" },
      { title: "[Key feature 2]", description: "[Feature detail pending]" },
      { title: "[Key feature 3]", description: "[Feature detail pending]" },
    ],
    sizes: [],
    specs: [],
    images: {},
    featured: true,
    placeholder: true,
  },
  {
    slug: "placeholder-model-c",
    kind: "tyre",
    range: "light-commercial",
    name: "[Model Name C]",
    summary: "[One-sentence model summary pending verified product information]",
    overview: [
      "[Product overview pending. Describe what this model is designed for and who it suits, using verified BANFF product information only.]",
    ],
    application: "[Intended application pending]",
    vehicleTypes: ["Light commercial"],
    features: [
      { title: "[Key feature 1]", description: "[Feature detail pending]" },
      { title: "[Key feature 2]", description: "[Feature detail pending]" },
      { title: "[Key feature 3]", description: "[Feature detail pending]" },
    ],
    sizes: [],
    specs: [],
    images: {},
    featured: true,
    placeholder: true,
  },
];
