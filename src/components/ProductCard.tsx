import type { Product } from "@/data/products";
import { toTile } from "@/lib/tile";
import ProductTile from "./ProductTile";

/** A product in the shared catalogue tile, for pages that hold full product data. */
export default function ProductCard({
  product,
  headingLevel,
}: {
  product: Product;
  rangeName?: string;
  headingLevel?: "h2" | "h3";
  index?: number;
}) {
  return <ProductTile tile={toTile(product)} headingLevel={headingLevel} />;
}
