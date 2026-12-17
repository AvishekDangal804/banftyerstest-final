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

export default function TyresPage() {
  const ranges = getRanges("tyre");
  const tyres = getTyres();

  return (
    <>
      <PageHero
        eyebrow="BANFF Tyres"
        title="The BANFF tyre range."
        description="Browse BANFF tyres by range, then open any model for its overview, available sizes and technical specifications."
        image={{ src: "/images/catalogue/gripper-at-a33.jpg", alt: "BANFF Gripper A/T A33 all-terrain tyre on a light studio backdrop", position: "50% 40%" }}
      >
        <nav aria-label="Tyre ranges" className="mt-2 flex flex-wrap gap-2">
          {ranges.map((range) => {
            const n = getProductsInRange(range.slug).length;
            return (
              <a
                key={range.slug}
                href={`#${range.slug}`}
                className="group inline-flex h-11 items-center gap-2.5 rounded-full border border-stone-300 bg-white pl-2 pr-4 text-sm font-semibold text-ink transition-colors duration-300 hover:border-charcoal-900"
              >
                <span className="relative h-7 w-7 overflow-hidden rounded-full bg-stone-200">
                  <Image src={range.image.src} alt="" fill sizes="28px" className="object-cover" />
                </span>
                {range.name}
                <span className="text-xs font-medium text-stone-500">{n}</span>
              </a>
            );
          })}
        </nav>
      </PageHero>

      {ranges.map((range, i) => {
        const models = getProductsInRange(range.slug);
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
              <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
                {models.map((product, j) => (
                  <ProductCard key={product.slug} index={j} product={product} />
                ))}
              </div>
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
