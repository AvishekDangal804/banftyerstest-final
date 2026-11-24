/**
 * Central product data.
 *
 * Every BANFF product (tyres now, wheels later) is one entry in `products`.
 * Adding a model = adding an object here; its card, detail page, range page
 * listing, sitemap entry and metadata are generated automatically.
 *
 * SAMPLE CONTENT: model names and photos are real. Overviews, features,
 * sizes and specifications are realistic SAMPLE data, to be replaced with
 * verified BANFF product data before launch (see docs/CONTENT-REQUIRED.md).
 * Leave a field empty (`[]`) and the page simply hides that block.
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

type ImageInput = { file: string; alt: string; width: number; height: number };

type ModelInput = Omit<Product, "kind" | "images"> & {
  /** File name in /images/tyres, or an absolute path such as /images/products/x.jpg. */
  image: ImageInput;
  /** Optional tread close-up; the detail page shows a tread block when present. */
  tread?: ImageInput;
};

const toImage = ({ file, ...rest }: ImageInput): ProductImage => ({
  src: file.startsWith("/") ? file : `/images/tyres/${file}`,
  ...rest,
});

function model({ image, tread, ...rest }: ModelInput): Product {
  return {
    ...rest,
    kind: "tyre",
    images: {
      main: toImage(image),
      ...(tread ? { tread: toImage(tread) } : {}),
    },
  };
}

const ALL_SEASON = { label: "Season", value: "All season" };

export const products: Product[] = [
  model({
    slug: "trail-at",
    range: "4x4-suv",
    name: "BANFF Trail-A/T",
    summary: "All-terrain tyre for 4x4s and SUVs that move between sealed roads and the tracks beyond them.",
    overview: [
      "The BANFF Trail-A/T is built for drivers who need one tyre for the commute, the weekend and the dirt road in between. It delivers quiet, stable manners on the highway without giving up traction when the bitumen ends.",
      "An interlocking tread block design with stone ejectors and full-depth sipes balances on-road comfort with confident grip on gravel, dirt and light mud.",
    ],
    application: "All terrain: 60% on-road, 40% off-road",
    vehicleTypes: ["4x4", "SUV", "Dual-cab ute"],
    features: [
      { title: "Interlocking tread blocks", description: "Blocks brace against each other under load for stable handling and even wear." },
      { title: "Stone ejectors", description: "Raised ridges in the grooves push out stones before they can drill into the casing." },
      { title: "Full-depth sipes", description: "Sipes run to the wear bar, so wet-road grip stays consistent for the life of the tyre." },
      { title: "Reinforced sidewall", description: "A tougher sidewall compound resists cuts and abrasions from rocks and sharp gravel." },
    ],
    sizes: [
      { size: "245/70R16", loadIndex: "111", speedRating: "T", construction: "XL" },
      { size: "265/70R16", loadIndex: "112", speedRating: "T", construction: "SL" },
      { size: "265/65R17", loadIndex: "112", speedRating: "T", construction: "SL" },
      { size: "265/60R18", loadIndex: "110", speedRating: "T", construction: "SL" },
      { size: "LT265/75R16", loadIndex: "123/120", speedRating: "S", construction: "LT, load range E" },
      { size: "LT285/70R17", loadIndex: "121/118", speedRating: "S", construction: "LT, load range E" },
    ],
    specs: [
      { label: "Tyre type", value: "All-terrain" },
      { label: "Construction", value: "Steel-belted radial" },
      { label: "Tread depth (new)", value: "12.5 mm" },
      { label: "Sidewall", value: "Reinforced, raised white lettering" },
      { label: "Rim diameters", value: "16–18 in" },
      ALL_SEASON,
    ],
    image: {
      file: "/images/products/trail-at-banff.jpg",
      alt: "BANFF Trail-A/T all-terrain tyre with BANFF sidewall lettering on a black multi-spoke alloy wheel",
      width: 1448,
      height: 1086,
    },
    featured: true,
  }),
  model({
    slug: "road-ht",
    range: "4x4-suv",
    name: "BANFF Road-H/T",
    summary: "Highway-terrain tyre for 4x4s and SUVs that spend most of their time on sealed roads.",
    overview: [
      "The BANFF Road-H/T is tuned for long highway kilometres. Its rib-based tread keeps road noise low and steering precise, making it a comfortable choice for family SUVs and touring 4x4s.",
      "A silica-enhanced compound and four wide circumferential grooves clear water quickly for dependable braking in the wet.",
    ],
    application: "Highway terrain: 90% on-road, 10% light gravel",
    vehicleTypes: ["SUV", "4x4", "Dual-cab ute"],
    features: [
      { title: "Continuous centre rib", description: "Keeps the tyre settled at highway speed for precise, predictable steering." },
      { title: "Four wide grooves", description: "Channel water away from the contact patch to resist aquaplaning." },
      { title: "Low-noise pitch sequence", description: "Varied tread block sizes break up road noise for a quieter cabin." },
      { title: "Silica-enhanced compound", description: "Improves wet grip while helping to reduce rolling resistance." },
    ],
    sizes: [
      { size: "235/65R17", loadIndex: "108", speedRating: "H", construction: "XL" },
      { size: "245/65R17", loadIndex: "111", speedRating: "H", construction: "XL" },
      { size: "265/65R17", loadIndex: "112", speedRating: "H", construction: "SL" },
      { size: "265/60R18", loadIndex: "110", speedRating: "H", construction: "SL" },
      { size: "285/60R18", loadIndex: "116", speedRating: "H", construction: "SL" },
      { size: "265/50R20", loadIndex: "111", speedRating: "V", construction: "XL" },
    ],
    specs: [
      { label: "Tyre type", value: "Highway terrain" },
      { label: "Construction", value: "Steel-belted radial" },
      { label: "Tread depth (new)", value: "10.5 mm" },
      { label: "Tread pattern", value: "Symmetric rib" },
      { label: "Rim diameters", value: "17–20 in" },
      ALL_SEASON,
    ],
    image: {
      file: "/images/products/road-ht.jpg",
      alt: "BANFF Road-H/T highway-terrain tyre on a grey alloy wheel",
      width: 1200,
      height: 896,
    },
    featured: true,
  }),
  model({
    slug: "mud-mt",
    range: "4x4-suv",
    name: "BANFF Mud-MT",
    summary: "Mud-terrain tyre for serious off-road driving in mud, ruts and loose ground.",
    overview: [
      "The BANFF Mud-MT is made for tracks that turn other tyres into slicks. Large staggered lugs bite into soft ground while wide voids clear mud with every rotation.",
      "A tough three-ply sidewall with protective sidewall lugs adds traction when aired down and resists damage on rocky, rutted trails.",
    ],
    application: "Mud terrain: 30% on-road, 70% off-road",
    vehicleTypes: ["4x4", "Dual-cab ute"],
    features: [
      { title: "Large staggered lugs", description: "Aggressive lugs dig into mud, sand and loose dirt for forward traction." },
      { title: "Self-cleaning voids", description: "Wide open spaces between lugs flick out mud to keep the tread biting." },
      { title: "Sidewall lugs", description: "Extra grip in deep ruts and when running lower pressures off-road." },
      { title: "Three-ply sidewall", description: "A stronger casing resists punctures and cuts from rocks and roots." },
    ],
    sizes: [
      { size: "LT235/85R16", loadIndex: "120/116", speedRating: "Q", construction: "LT, load range E" },
      { size: "LT265/75R16", loadIndex: "123/120", speedRating: "Q", construction: "LT, load range E" },
      { size: "LT285/75R16", loadIndex: "126/123", speedRating: "Q", construction: "LT, load range E" },
      { size: "LT285/70R17", loadIndex: "121/118", speedRating: "Q", construction: "LT, load range E" },
      { size: "33x12.50R15LT", loadIndex: "108", speedRating: "Q", construction: "LT, load range C" },
      { size: "35x12.50R17LT", loadIndex: "121", speedRating: "Q", construction: "LT, load range E" },
    ],
    specs: [
      { label: "Tyre type", value: "Mud terrain" },
      { label: "Construction", value: "Steel-belted radial, 3-ply sidewall" },
      { label: "Tread depth (new)", value: "18 mm" },
      { label: "Sidewall", value: "Protective sidewall lugs" },
      { label: "Rim diameters", value: "15–17 in" },
      ALL_SEASON,
    ],
    image: {
      file: "/images/products/mud-mt.jpg",
      alt: "BANFF Mud-MT mud-terrain tyre on a black beadlock-style wheel",
      width: 1200,
      height: 896,
    },
  }),
  model({
    slug: "x-terrain",
    range: "4x4-suv",
    name: "BANFF X-Terrain",
    summary: "Hybrid off-road tyre that sits between all-terrain and mud-terrain for tougher tracks.",
    overview: [
      "The BANFF X-Terrain is for drivers who regularly head off-road but still cover real distance on the highway. Its hybrid tread is more aggressive than an all-terrain without the noise and wear of a full mud tyre.",
      "Deep shoulder scallops and an armoured sidewall give extra grip and protection on rock, shale and corrugated outback roads.",
    ],
    application: "Off-road: 40% on-road, 60% off-road",
    vehicleTypes: ["4x4", "Dual-cab ute"],
    features: [
      { title: "Hybrid tread design", description: "Combines all-terrain manners on the road with mud-terrain bite off it." },
      { title: "Shoulder scallops", description: "Stepped shoulder blocks add grip in ruts and when climbing rocky ledges." },
      { title: "Armoured sidewall", description: "Thick sidewall protectors shield against cuts and impact damage." },
      { title: "Deep groove geometry", description: "Extra tread depth extends usable life on abrasive gravel roads." },
    ],
    sizes: [
      { size: "LT265/75R16", loadIndex: "123/120", speedRating: "Q", construction: "LT, load range E" },
      { size: "LT265/70R17", loadIndex: "121/118", speedRating: "Q", construction: "LT, load range E" },
      { size: "LT285/70R17", loadIndex: "121/118", speedRating: "Q", construction: "LT, load range E" },
      { size: "LT275/65R18", loadIndex: "123/120", speedRating: "Q", construction: "LT, load range E" },
      { size: "35x12.50R20LT", loadIndex: "121", speedRating: "Q", construction: "LT, load range E" },
    ],
    specs: [
      { label: "Tyre type", value: "Hybrid off-road" },
      { label: "Construction", value: "Steel-belted radial, 3-ply sidewall" },
      { label: "Tread depth (new)", value: "15 mm" },
      { label: "Sidewall", value: "Armoured sidewall protectors" },
      { label: "Rim diameters", value: "16–20 in" },
      ALL_SEASON,
    ],
    image: {
      file: "/images/products/x-terrain.jpg",
      alt: "BANFF X-Terrain off-road tyre on a bronze alloy wheel",
      width: 1200,
      height: 896,
    },
    tread: {
      file: "/images/products/x-terrain-tread.jpg",
      alt: "Close-up of the BANFF X-Terrain hybrid off-road tread pattern",
      width: 1200,
      height: 896,
    },
    featured: true,
  }),
  model({
    slug: "touring-ls",
    range: "passenger-touring",
    name: "BANFF Touring L/S",
    summary: "Luxury sport touring tyre for sedans, hatches and performance passenger cars.",
    overview: [
      "The BANFF Touring L/S brings together refined comfort and sporty response. It is designed for drivers who want a quiet, smooth ride on the daily commute and sharp, confident handling on a winding road.",
      "An asymmetric tread with a solid centre rib delivers precise steering, while a silica compound maintains grip in wet conditions.",
    ],
    application: "Luxury sport touring",
    vehicleTypes: ["Sedans", "Hatchbacks", "Performance cars"],
    features: [
      { title: "Asymmetric tread", description: "A stiff outer shoulder for cornering grip, with an inner zone tuned for wet performance." },
      { title: "Solid centre rib", description: "Gives immediate steering response and stability at speed." },
      { title: "Silica compound", description: "Maintains flexibility and grip across a wide temperature range." },
      { title: "Noise-reducing pitch", description: "Optimised block spacing keeps the cabin quiet on coarse-chip roads." },
    ],
    sizes: [
      { size: "205/55R16", loadIndex: "91", speedRating: "V", construction: "SL" },
      { size: "215/55R17", loadIndex: "94", speedRating: "W", construction: "SL" },
      { size: "225/45R17", loadIndex: "94", speedRating: "W", construction: "XL" },
      { size: "225/45R18", loadIndex: "95", speedRating: "W", construction: "XL" },
      { size: "235/40R18", loadIndex: "95", speedRating: "Y", construction: "XL" },
      { size: "245/40R19", loadIndex: "98", speedRating: "Y", construction: "XL" },
    ],
    specs: [
      { label: "Tyre type", value: "Luxury sport touring" },
      { label: "Construction", value: "Steel-belted radial" },
      { label: "Tread depth (new)", value: "8 mm" },
      { label: "Tread pattern", value: "Asymmetric" },
      { label: "Rim diameters", value: "16–19 in" },
      ALL_SEASON,
    ],
    image: {
      file: "/images/products/touring-ls.jpg",
      alt: "BANFF Touring L/S luxury sport tyre with BANFF sidewall lettering on a silver multi-spoke alloy wheel",
      width: 1200,
      height: 896,
    },
  }),
  model({
    slug: "van-commercial",
    range: "commercial",
    name: "BANFF Van-Commercial",
    summary: "Hard-wearing tyre for vans and light commercial vehicles carrying heavy daily loads.",
    overview: [
      "The BANFF Van-Commercial is built for vehicles that work all day. A reinforced casing supports heavy payloads, and a rib pattern designed for even wear keeps running costs down across high-kilometre fleets.",
      "Wide circumferential grooves and a high-load construction give dependable braking and stability whether the van is empty or fully loaded.",
    ],
    application: "Van and light commercial use",
    vehicleTypes: ["Vans", "Light commercial vehicles"],
    features: [
      { title: "Reinforced casing", description: "Commercial-grade construction carries heavy loads without excessive flex." },
      { title: "Even-wear rib pattern", description: "Designed to wear evenly for longer service life on high-kilometre fleets." },
      { title: "Wide circumferential grooves", description: "Evacuate water quickly for consistent wet braking." },
      { title: "Scuff-resistant sidewall", description: "Extra protection against kerb contact in urban delivery work." },
    ],
    sizes: [
      { size: "195R14C", loadIndex: "106/104", speedRating: "R", construction: "Commercial (C)" },
      { size: "215/70R15C", loadIndex: "109/107", speedRating: "S", construction: "Commercial (C)" },
      { size: "205/65R16C", loadIndex: "107/105", speedRating: "T", construction: "Commercial (C)" },
      { size: "215/65R16C", loadIndex: "109/107", speedRating: "T", construction: "Commercial (C)" },
      { size: "225/65R16C", loadIndex: "112/110", speedRating: "R", construction: "Commercial (C)" },
      { size: "235/65R16C", loadIndex: "115/113", speedRating: "R", construction: "Commercial (C)" },
    ],
    specs: [
      { label: "Tyre type", value: "Van / light commercial" },
      { label: "Construction", value: "Reinforced steel-belted radial" },
      { label: "Tread depth (new)", value: "10 mm" },
      { label: "Tread pattern", value: "Rib" },
      { label: "Rim diameters", value: "14–16 in" },
      ALL_SEASON,
    ],
    image: {
      file: "van-commercial.jpg",
      alt: "BANFF Van-Commercial tyre on a steel wheel",
      width: 676,
      height: 444,
    },
  }),
  model({
    slug: "super-single",
    range: "commercial",
    name: "BANFF Super-Single",
    summary: "Wide-base heavy-duty tyre for trailers and heavy vehicles, replacing dual tyre setups.",
    overview: [
      "The BANFF Super-Single replaces a pair of dual tyres with one wide-base tyre, reducing weight and the number of tyres to maintain on heavy trailers and trucks.",
      "An all-steel casing designed to be retreaded, a wide flat footprint and a straight-rib tread give long, even wear on line-haul and regional work.",
    ],
    application: "Heavy duty: trailer and line-haul",
    vehicleTypes: ["Trailers", "Heavy trucks"],
    features: [
      { title: "Wide-base design", description: "One tyre in place of two duals, saving weight and maintenance." },
      { title: "All-steel casing", description: "A robust casing built to carry heavy axle loads over long distances." },
      { title: "Retreadable", description: "The casing is designed to be retreaded, extending total tyre life." },
      { title: "Straight-rib tread", description: "Promotes even wear and stable tracking on highway runs." },
    ],
    sizes: [
      { size: "385/65R22.5", loadIndex: "160", speedRating: "K", construction: "All-steel radial" },
      { size: "425/65R22.5", loadIndex: "165", speedRating: "K", construction: "All-steel radial" },
      { size: "445/65R22.5", loadIndex: "169", speedRating: "K", construction: "All-steel radial" },
    ],
    specs: [
      { label: "Tyre type", value: "Wide-base super-single" },
      { label: "Construction", value: "All-steel radial" },
      { label: "Tread depth (new)", value: "16 mm" },
      { label: "Wheel position", value: "Trailer / free-rolling" },
      { label: "Rim diameter", value: "22.5 in" },
      { label: "Retreadable", value: "Yes" },
    ],
    image: {
      file: "/images/products/super-single.jpg",
      alt: "BANFF Super-Single wide-base truck tyre with BANFF sidewall lettering on a polished aluminium wheel",
      width: 1200,
      height: 896,
    },
  }),
];
