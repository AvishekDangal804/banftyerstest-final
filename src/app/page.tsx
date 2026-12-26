import Image from "next/image";
import HomeHero from "@/components/HomeHero";
import Container from "@/components/Container";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import RangeMosaic from "@/components/RangeMosaic";
import ProductSpotlight from "@/components/ProductSpotlight";
import AustraliaMap from "@/components/AustraliaMap";
import Button from "@/components/Button";
import { heroSlides, intro, showcase, whyBanff } from "@/data/home";
import TyreFinder from "@/components/TyreFinder";
import HomeShowcase from "@/components/HomeShowcase";
import { getProductsInRange, getRanges, getTyres, productHref, rangeHref } from "@/lib/products";

export default function Home() {
  const ranges = getRanges("tyre");
  const tyres = getTyres();
  const rangeNames = Object.fromEntries(ranges.map((r) => [r.slug, r.name]));

  const finder = ranges.map((range) => ({
    slug: range.slug,
    name: range.name,
    href: rangeHref(range),
    models: getProductsInRange(range.slug).map((p) => {
      const img = p.images.studio ?? p.images.main;
      return {
        slug: p.slug,
        name: p.name,
        href: productHref(p),
        application: p.application,
        rims: p.specs.find((spec) => spec.label === "Rim diameters")?.value,
        image: img ? { src: img.src, alt: img.alt } : undefined,
      };
    }),
  }));

  // Spotlight models with a photo (featured ones first), not just a fixed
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
      rims: p.specs.find((spec) => spec.label === "Rim diameters")?.value,
      sizeCount: p.sizes.length,
      image: img ? { src: img.src, alt: img.alt } : undefined,
    };
  });

  const sizeCount = tyres.reduce((total, p) => total + p.sizes.length, 0);
  const fill = (text: string) => text.replace("{models}", String(tyres.length)).replace("{sizes}", String(sizeCount));
  const slides = heroSlides.map((s) => ({
    ...s,
    headline: s.headline.map(fill),
    lead: fill(s.lead),
    secondaryCta: { ...s.secondaryCta, label: fill(s.secondaryCta.label) },
  }));
  // Two uneven rows: the landscape photos take the wide panels, so Winter sits third.
  const mosaic = ["4x4-suv", "passenger-touring", "winter", "commercial"].flatMap((slug) => {
    const r = ranges.find((range) => range.slug === slug);
    return r
      ? [
          {
            slug,
            name: r.name,
            href: rangeHref(r),
            summary: r.summary,
            count: getProductsInRange(slug).length,
            image: r.image,
          },
        ]
      : [];
  });

  return (
    <>
      <HomeHero slides={slides} />

      {/* Tyre finder */}
      <section id="finder" className="scroll-mt-header bg-stone-50 py-8 md:py-10 lg:py-12">
        <Container>
          <TyreFinder ranges={finder} />
        </Container>
      </section>

      {/* Main tyre categories */}
      <Section tone="white" id="ranges" aria-labelledby="ranges-heading">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <SectionHeading id="ranges-heading" heading="Choose your range." />
          <Button href="/tyres" variant="link">
            View all {tyres.length} models
          </Button>
        </div>
        <RangeMosaic ranges={mosaic} />
      </Section>

      <ProductSpotlight items={spotlight} />

      {/* The line-up: heading in the page width, photos edge to edge */}
      <section
        aria-labelledby="showcase-heading"
        className="bg-white pt-section-mobile md:pt-section-tablet lg:pt-section"
      >
        <Container>
          <div className="mb-7 grid gap-x-12 gap-y-3 lg:grid-cols-2 lg:items-end">
            <SectionHeading id="showcase-heading" heading="Tyres for every vehicle." />
            <p className="text-base leading-relaxed text-stone-600 md:text-lg lg:justify-self-end">
              {tyres.length} tyre patterns in {sizeCount} sizes, from small passenger cars to light trucks and trailers.
            </p>
          </div>
        </Container>
        <HomeShowcase items={showcase} />
      </section>

      {/* Map of Australia: no pins until BANFF's address is confirmed */}
      <Section tone="warm" aria-labelledby="map-heading">
        <AustraliaMap>
          <SectionHeading id="map-heading" heading="Wherever the road takes you." />
          <p className="mt-4 max-w-md text-base leading-relaxed text-stone-600 md:text-lg">
            Talk to the BANFF team about choosing, fitting or stocking BANFF tyres. Choose your state or territory to
            start an enquiry.
          </p>
        </AustraliaMap>
      </Section>

      {/* Why BANFF */}
      <Section tone="white" aria-labelledby="why-heading">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
          <div className="relative aspect-[4/3] overflow-hidden bg-stone-200 lg:aspect-auto lg:min-h-[480px]">
            <Image
              src={intro.image.src}
              alt={intro.image.alt}
              fill
              sizes="(min-width: 1320px) 584px, (min-width: 1024px) 46vw, 100vw"
              className="object-cover object-[45%_100%]"
            />
          </div>
          <div className="flex flex-col justify-center">
            <SectionHeading id="why-heading" heading={whyBanff.heading} />
            <p className="mt-4 text-base leading-relaxed text-stone-600 md:text-lg">{whyBanff.description}</p>
            <dl className="mt-6 grid gap-x-8 sm:grid-cols-2">
              {whyBanff.points.map((point) => (
                <div key={point.title} className="border-t border-stone-300 py-4">
                  <dt className="font-display text-[22px] font-bold leading-tight text-ink">{point.title}</dt>
                  <dd className="mt-1.5 text-[15px] leading-relaxed text-stone-600">{point.description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      {/* BANFF Wheels: coming soon */}
      <section aria-labelledby="wheels-heading" className="bg-[#17181b] text-white">
        <div className="relative mx-auto max-w-[1920px] md:grid md:grid-cols-2">
          <div className="relative md:order-2">
            <div aria-hidden className="aspect-video" />
            <Image
              src="/images/wheels/wheel-studio.jpg"
              alt="Gunmetal ten-spoke alloy wheel on a dark studio floor"
              fill
              sizes="(min-width: 1920px) 960px, (min-width: 768px) 50vw, 100vw"
              className="object-cover [mask-image:linear-gradient(0deg,transparent,#000_18%)] md:[mask-image:linear-gradient(90deg,transparent,#000_30%)]"
            />
          </div>
          <div className="flex flex-col items-start justify-center px-5 pb-9 pt-2 sm:px-8 md:py-8 lg:pl-[max(3rem,calc((min(100vw,1920px)-1320px)/2+3rem))]">
            <SectionHeading id="wheels-heading" heading="BANFF Wheels." surface="dark" />
            <p className="mt-3 font-display text-2xl font-semibold">Coming soon</p>
            <p className="mt-3 max-w-md text-base leading-relaxed text-white/75 md:text-lg">
              BANFF Wheels is in development. Details on the range will be published once available.
            </p>
            <Button href="/wheels" variant="secondary" surface="dark" size="lg" arrow className="mt-6">
              About BANFF Wheels
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
