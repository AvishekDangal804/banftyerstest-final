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
  /** "cover" for photos with their own background (default), "contain" for cut-outs. */
  fit?: "cover" | "contain";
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

type ModelInput = {
  slug: string;
  range: string;
  name: string;
  /** Tyre type exactly as named in the supplied product imagery. */
  type: string;
  summary: string;
  application: string;
  vehicleTypes: string[];
  /** File name in /images/tyres, or an absolute path such as /images/products/x.jpg. */
  image: { file: string; alt: string; width: number; height: number };
  featured?: boolean;
};

/**
 * Builds a model with only the facts confirmed so far (name, type, range,
 * photo). Features, sizes and specs stay empty until verified data arrives,
 * so detail pages show clearly marked "pending" states for them.
 */
function model(input: ModelInput): Product {
  return {
    slug: input.slug,
    kind: "tyre",
    range: input.range,
    name: input.name,
    summary: input.summary,
    overview: [`The ${input.name} is a BANFF ${input.type} tyre.`],
    application: input.application,
    vehicleTypes: input.vehicleTypes,
    features: [],
    sizes: [],
    specs: [],
    images: {
      main: {
        src: input.image.file.startsWith("/") ? input.image.file : `/images/tyres/${input.image.file}`,
        alt: input.image.alt,
        width: input.image.width,
        height: input.image.height,
      },
    },
    featured: input.featured,
  };
}

// Model names and tyre types come from the supplied BANFF product imagery.
// Product photos are cropped from the same sheet (src: public/images/tyres).
export const products: Product[] = [
  model({
    slug: "trail-at",
    range: "4x4-suv",
    name: "BANFF Trail-A/T",
    type: "all-terrain",
    summary: "All-terrain tyre for 4x4 and SUV vehicles.",
    application: "All terrain",
    vehicleTypes: ["4x4", "SUV"],
    image: { file: "/images/products/trail-at-banff.jpg", alt: "BANFF Trail-A/T all-terrain tyre with BANFF sidewall lettering on a black multi-spoke alloy wheel", width: 1448, height: 1086 },
    featured: true,
  }),
  model({
    slug: "road-ht",
    range: "4x4-suv",
    name: "BANFF Road-H/T",
    type: "highway-terrain",
    summary: "Highway-terrain tyre for 4x4 and SUV vehicles.",
    application: "Highway terrain",
    vehicleTypes: ["4x4", "SUV"],
    image: { file: "/images/products/road-ht.jpg", alt: "BANFF Road-H/T highway-terrain tyre on a grey alloy wheel", width: 1200, height: 896 },
    featured: true,
  }),
  model({
    slug: "mud-mt",
    range: "4x4-suv",
    name: "BANFF Mud-MT",
    type: "mud-terrain",
    summary: "Mud-terrain tyre for 4x4 and SUV vehicles.",
    application: "Mud terrain",
    vehicleTypes: ["4x4", "SUV"],
    image: { file: "/images/products/mud-mt.jpg", alt: "BANFF Mud-MT mud-terrain tyre on a black beadlock-style wheel", width: 1200, height: 896 },
  }),
  model({
    slug: "x-terrain",
    range: "4x4-suv",
    name: "BANFF X-Terrain",
    type: "off-road",
    summary: "Off-road tyre for 4x4 and SUV vehicles.",
    application: "Off-road",
    vehicleTypes: ["4x4", "SUV"],
    image: { file: "/images/products/x-terrain.jpg", alt: "BANFF X-Terrain off-road tyre on a bronze alloy wheel", width: 1200, height: 896 },
    featured: true,
  }),
  model({
    slug: "touring-ls",
    range: "passenger-touring",
    name: "BANFF Touring L/S",
    type: "luxury sport touring",
    summary: "Luxury sport touring tyre for passenger cars.",
    application: "Luxury sport touring",
    vehicleTypes: ["Passenger cars"],
    image: { file: "touring-ls.jpg", alt: "BANFF Touring L/S luxury sport tyre on an alloy wheel", width: 672, height: 444 },
  }),
  model({
    slug: "van-commercial",
    range: "commercial",
    name: "BANFF Van-Commercial",
    type: "van and commercial",
    summary: "Tyre for vans and commercial vehicles.",
    application: "Van and commercial use",
    vehicleTypes: ["Vans", "Commercial vehicles"],
    image: { file: "van-commercial.jpg", alt: "BANFF Van-Commercial tyre on a steel wheel", width: 676, height: 444 },
  }),
  model({
    slug: "super-single",
    range: "commercial",
    name: "BANFF Super-Single",
    type: "heavy-duty super-single",
    summary: "Heavy-duty super-single tyre.",
    application: "Heavy duty",
    vehicleTypes: ["Heavy duty"],
    image: { file: "super-single.jpg", alt: "Heavy-duty BANFF Super-Single tyre", width: 676, height: 444 },
  }),
];
