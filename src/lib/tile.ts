import type { Product } from "@/data/products";
import { productHref } from "./products";

/** The part of a product that the catalogue tiles and search need. */
export type Tile = {
  slug: string;
  name: string;
  href: string;
  range: string;
  /** Catalogue classification in plain words, e.g. "All-terrain". */
  type: string;
  rims?: string;
  sizes: string[];
  image?: { src: string; alt: string };
};

/** The factory catalogue codes spelled out. */
const CLASSIFICATION: Record<string, string> = {
  AT: "All-terrain",
  HP: "High performance",
  UHP: "Ultra-high performance",
  LTR: "Light truck radial",
  ST: "Special trailer",
  SUV: "SUV",
  TAXI: "Taxi",
  WINTER: "Winter",
};

export function toTile(product: Product): Tile {
  const image = product.images.studio ?? product.images.main;
  return {
    slug: product.slug,
    name: product.name,
    href: productHref(product),
    range: product.range,
    type: (product.category && CLASSIFICATION[product.category]) || product.application,
    rims: product.specs.find((s) => s.label === "Rim diameters")?.value,
    sizes: product.sizes.map((s) => s.size),
    image: image ? { src: image.src, alt: image.alt } : undefined,
  };
}

/** "265/70R16 LT", "265 70 16" and "2657016" all become "2657016"; "10.50" and "10.5" match. */
const digits = (text: string) => text.replace(/(\.\d)0(?!\d)/g, "$1").replace(/\D/g, "");
const plain = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, "");

export type SearchResult = { tile: Tile; sizes: string[] };

/**
 * Finds tiles by model name, tyre type, range or tyre size. Sizes match from
 * the start ("265" finds every 265-wide tyre) or by rim ("R16").
 */
export function searchTiles(tiles: Tile[], query: string, rangeNames: Record<string, string>): SearchResult[] {
  const q = plain(query);
  if (!q) return tiles.map((tile) => ({ tile, sizes: [] }));

  const rim = /^\s*(?:rim\s*|r\s*)(\d{2})\s*$/i.exec(query)?.[1];
  // Only letters that belong to a size (265/70ZR16 LT/C, 31x10.50, 16in) may appear in a size search.
  const isSize = /^[\d\s./*x×rzfltcp"-]+$/i.test(query);
  const number = digits(query);

  return tiles.flatMap((tile) => {
    const sizes = [
      ...new Set(
        tile.sizes.filter((size) =>
          rim
            ? new RegExp(`(?:R|RF)${rim}(?!\\d)`).test(size)
            : isSize && number.length >= 3 && digits(size).startsWith(number),
        ),
      ),
    ];
    const byName =
      !rim &&
      (plain(tile.name).includes(q) || plain(tile.type).includes(q) || plain(rangeNames[tile.range] ?? "").includes(q));
    return sizes.length || byName ? [{ tile, sizes }] : [];
  });
}
