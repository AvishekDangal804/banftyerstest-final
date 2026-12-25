import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";
import Button from "@/components/Button";
import { getProductsInRange, getRanges, getTyres, rangeHref } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Tyres",
  description: "Explore the BANFF tyre range by category and model, with intended applications and specifications.",
  path: "/tyres",
});

/**
 * Ranges that show only two rows of tyres here, with a "View all" link to
 * the range page for the rest.
 */
const PREVIEW_RANGES = new Set(["passenger-touring", "commercial"]);
/** 8 cards = two rows of 4 on desktop; from tablet down, 6 (two rows of 3, or three rows of 2 on phones). */
const PREVIEW_DESKTOP = 8;
const PREVIEW_SMALL = 6;

export default function TyresPage() {
  const ranges = getRanges("tyre");
  const tyres = getTyres();

  return (
    <>
      <PageHero
        eyebrow="BANFF Tyres"
        title="The BANFF tyre range."
        description="Browse BANFF tyres by range, then open any model for its overview, available sizes and technical specifications."
        image={{ src: "/images/showcase/hero-all-terrain.jpg", alt: "BANFF all-terrain tyre on a light studio backdrop", position: "50% 50%" }}
      >
        <nav aria-label="Tyre ranges" className="mt-2 flex flex-wrap gap-2">
          {ranges.map((range) => {
            const n = getProductsInRange(range.slug).length;
            return (
              <a
                key={range.slug}
                href={`#${range.slug}`}
                className="group inline-flex h-11 items-center gap-2.5 rounded-btn border border-stone-300 bg-white pl-2 pr-4 text-sm font-semibold text-ink transition-colors duration-300 hover:border-charcoal-900"
              >
                <span className="relative h-7 w-7 overflow-hidden rounded-[2px] bg-stone-200">
                  <Image src={range.image.src} alt="" fill sizes="28px" className="object-cover" />
                </span>
                {range.name}
                <span className="text-xs font-medium text-stone-600">{n}</span>
              </a>
            );
          })}
        </nav>
      </PageHero>

      {ranges.map((range, i) => {
        const models = getProductsInRange(range.slug);
        const preview = PREVIEW_RANGES.has(range.slug) && models.length > PREVIEW_DESKTOP;
        const shown = preview ? models.slice(0, PREVIEW_DESKTOP) : models;
        return (
          <Section
            key={range.slug}
            id={range.slug}
            tone={i % 2 === 0 ? "white" : "stone"}
            aria-labelledby={`${range.slug}-heading`}
          >
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <SectionHeading
                id={`${range.slug}-heading`}
                eyebrow={`${models.length} ${models.length === 1 ? "model" : "models"}`}
                heading={range.name}
                description={<span className={range.confirmed ? "" : "pending"}>{range.summary}</span>}
              />
              <Button href={rangeHref(range)} variant="link" className="shrink-0">
                Range overview
              </Button>
            </div>
            {models.length > 0 ? (
              <>
                <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
                  {shown.map((product, j) =>
                    preview && j >= PREVIEW_SMALL ? (
                      <div key={product.slug} className="hidden lg:contents">
                        <ProductCard index={j} product={product} />
                      </div>
                    ) : (
                      <ProductCard key={product.slug} index={j} product={product} />
                    ),
                  )}
                </div>
                {preview && (
                  <div className="mt-8 flex justify-center">
                    <Button href={rangeHref(range)} variant="secondary" arrow>
                      <span>
                        View all {models.length}
                        <span className="hidden sm:inline"> {range.name}</span> tyres
                      </span>
                    </Button>
                  </div>
                )}
              </>
            ) : (
              <p className="mt-10 text-stone-600">Models in this range will be published soon.</p>
            )}
          </Section>
        );
      })}

      {tyres.length === 0 && (
        <Section>
          <p className="text-stone-600">BANFF tyre models will be published here soon.</p>
        </Section>
      )}
    </>
  );
}
