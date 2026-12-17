import Image from "next/image";
import Link from "next/link";
import HomeHero from "@/components/HomeHero";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import RangeCard from "@/components/RangeCard";
import ProductSpotlight from "@/components/ProductSpotlight";
import StepCards from "@/components/StepCards";
import Button, { ArrowIcon } from "@/components/Button";
import { hero, heroEyebrow, heroMedia, showcase, whyBanff } from "@/data/home";
import HomeShowcase from "@/components/HomeShowcase";
import {
  getProductsInRange,
  getRanges,
  getTyres,
  productHref,
} from "@/lib/products";

const shortName = (name: string) => name.replace(/^BANFF\s+/, "");

export default function Home() {
  const ranges = getRanges("tyre");
  const tyres = getTyres();
  const rangeNames = Object.fromEntries(ranges.map((r) => [r.slug, r.name]));

  const finder = ranges.map((range) => ({
    slug: range.slug,
    name: range.name,
    models: getProductsInRange(range.slug).map((p) => {
      const img = p.images.studio ?? p.images.main;
      return {
        slug: p.slug,
        name: p.name,
        href: productHref(p),
        application: p.application,
        image: img ? { src: img.src, alt: img.alt } : undefined,
      };
    }),
  }));

  // Spotlight every photographed model (featured ones first), not just a fixed
  // "featured" trio — so a newly-photographed model appears here automatically.
  // The full grid below still lists every model, photographed or not.
  const photographed = tyres
    .filter((p) => p.images.studio ?? p.images.main)
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  const spotlight = photographed.slice(0, 3).map((p) => {
    const img = p.images.studio ?? p.images.main;
    return {
      slug: p.slug,
      name: p.name,
      href: productHref(p),
      rangeName: rangeNames[p.range] ?? "",
      summary: p.summary,
      application: p.application,
      vehicleTypes: p.vehicleTypes,
      sizeCount: p.sizes.length,
      image: img ? { src: img.src, alt: img.alt } : undefined,
    };
  });

  return (
    <>
      <HomeHero
        eyebrow={heroEyebrow}
        headline={hero.headline}
        subheadline={hero.subheadline}
        lead={hero.lead.replace("{count}", String(tyres.length))}
        media={heroMedia}
        primaryCta={{ label: "Explore tyres", href: "/tyres" }}
        secondaryCta={{ label: "Product enquiry", href: "/contact" }}
        finder={finder}
      />

      {/* Product categories */}
      <Section tone="white" id="ranges" aria-labelledby="ranges-heading">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="ranges-heading"
            eyebrow="Explore by category"
            heading="Choose your range."
            description="Browse the BANFF line-up by range to find models suited to your vehicle."
          />
          <Button href="/tyres" variant="link" className="shrink-0">
            View all tyres
          </Button>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {ranges.map((range, i) => {
            const models = getProductsInRange(range.slug);
            return (
              <RangeCard
                key={range.slug}
                range={range}
                index={i}
                modelCount={models.length}
                models={models.map((p) => shortName(p.name))}
              />
            );
          })}
        </div>

        {/* BANFF Wheels: coming soon teaser */}
        <Link
          href="/wheels"
          data-reveal
          className="group mt-3 flex overflow-hidden rounded-[1.25rem] bg-black text-white sm:mt-4"
        >
          <div className="relative w-28 shrink-0 overflow-hidden sm:w-64">
            <Image
              src="/images/wheels/teaser.jpg"
              alt="Alloy wheel in shadow, lit by a thin blue rim light"
              fill
              sizes="(min-width: 640px) 256px, 112px"
              className="object-cover object-[78%_50%] transition-transform duration-[1200ms] ease-out-soft group-hover:scale-105"
            />
          </div>
          <div className="flex flex-1 flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-6">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-display text-2xl font-extrabold uppercase sm:text-[1.75rem]">BANFF Wheels</span>
                <span className="rounded-full border border-white/35 px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-[0.16em]">
                  Coming soon
                </span>
              </div>
              <p className="mt-1.5 hidden text-sm text-white/60 md:block">
                BANFF Wheels is in development. Details on the range will be published once available.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 text-[15px] font-semibold transition-colors group-hover:text-banff-red">
              Learn more <ArrowIcon />
            </span>
          </div>
        </Link>
      </Section>

      {/* Featured spotlight (the full list lives on /tyres) */}
      <ProductSpotlight items={spotlight} />

      {/* Tyre photo grid: two rows of four on desktop */}
      <Section tone="white" aria-labelledby="showcase-heading">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="showcase-heading"
            eyebrow="The BANFF line-up"
            heading="Tyres for every vehicle."
            description={`${tyres.length} tyre patterns across ${ranges.length} ranges, from passenger cars to light trucks.`}
          />
          <Button href="/tyres" variant="link" className="shrink-0">
            View all tyres
          </Button>
        </div>
        <HomeShowcase items={showcase} />
      </Section>

      {/* Why BANFF: charcoal band */}
      <Section tone="charcoal" aria-labelledby="why-heading">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading id="why-heading" eyebrow={whyBanff.eyebrow} heading={whyBanff.heading} surface="dark" />
          </div>
          <p data-reveal className="text-base leading-relaxed text-white/70 md:text-lg lg:col-span-5">
            {whyBanff.description}
          </p>
        </div>
        <StepCards steps={whyBanff.points} />
      </Section>
    </>
  );
}
