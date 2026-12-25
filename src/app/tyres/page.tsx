import type { Metadata } from "next";
import { Suspense } from "react";
import Catalogue, { CatalogueFromUrl } from "@/components/Catalogue";
import PageHero from "@/components/PageHero";
import { getProductsInRange, getRanges } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";
import { toTile } from "@/lib/tile";

export const metadata: Metadata = pageMetadata({
  title: "Tyres",
  description: "Explore the BANFF tyre range by category and model, with intended applications and specifications.",
  path: "/tyres",
});

export default function TyresPage() {
  const ranges = getRanges("tyre").map((r) => ({ slug: r.slug, name: r.name, summary: r.summary }));
  const tiles = ranges.flatMap((r) => getProductsInRange(r.slug).map(toTile));
  const sizeCount = tiles.reduce((total, t) => total + t.sizes.length, 0);

  return (
    <>
      <PageHero
        title="The BANFF tyre range."
        description={`${tiles.length} models in ${sizeCount} sizes. Search by model or by the size on your tyre, then open any tyre for its full specifications.`}
        image={{
          src: "/images/showcase/hero-all-terrain.jpg",
          alt: "BANFF all-terrain tyre on a light studio backdrop",
          position: "50% 50%",
        }}
      />
      {/* The plain catalogue is in the page's HTML; the version that reads ?q= takes over in the browser. */}
      <Suspense fallback={<Catalogue tiles={tiles} ranges={ranges} />}>
        <CatalogueFromUrl tiles={tiles} ranges={ranges} />
      </Suspense>
    </>
  );
}
