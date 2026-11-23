import Image from "next/image";
import HomeHero from "@/components/HomeHero";
import HeroInfoBar, { type InfoItem } from "@/components/HeroInfoBar";
import Section from "@/components/Section";
import SectionHeading, { Eyebrow } from "@/components/SectionHeading";
import RangeCard from "@/components/RangeCard";
import ProductCard from "@/components/ProductCard";
import FeatureBlock from "@/components/FeatureBlock";
import CTASection from "@/components/CTASection";
import Button from "@/components/Button";
import { heroEyebrow, heroSlides, intro, whyBanff } from "@/data/home";
import {
  getFeaturedTyres,
  getProductsInRange,
  getRangeBySlug,
  getRanges,
  getTyres,
  productHref,
  rangeHref,
} from "@/lib/products";

const NUMBER_WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];
const RANGE_ICONS: Record<string, InfoItem["icon"]> = {
  "4x4-suv": "terrain",
  "passenger-touring": "car",
  commercial: "truck",
};

const shortName = (name: string) => name.replace(/^BANFF\s+/, "");

export default function Home() {
  const ranges = getRanges("tyre");
  const featured = getFeaturedTyres(3);
  const tyres = getTyres();
  const countWord = NUMBER_WORDS[tyres.length] ?? String(tyres.length);

  const slides = heroSlides.map((slide) => ({
    ...slide,
    titleLines: slide.titleLines.map((line) => line.replace("{count}", countWord)),
  }));

  const finder = ranges.map((range) => ({
    slug: range.slug,
    name: range.name,
    models: getProductsInRange(range.slug).map((p) => ({ slug: p.slug, name: p.name, href: productHref(p) })),
  }));

  const infoItems: InfoItem[] = [
    ...ranges.map((range) => {
      const n = getProductsInRange(range.slug).length;
      return {
        icon: RANGE_ICONS[range.slug] ?? "tyre",
        title: range.name,
        detail: `${n} BANFF ${n === 1 ? "model" : "models"}`,
        link: { label: "View range", href: rangeHref(range) },
      };
    }),
    { icon: "wheel", title: "BANFF Wheels", detail: "Coming soon", link: { label: "Learn more", href: "/wheels" } },
  ];

  return (
    <>
      <HomeHero
        eyebrow={heroEyebrow}
        slides={slides}
        primaryCta={{ label: "Explore tyres", href: "/tyres" }}
        secondaryCta={{ label: "Product enquiry", href: "/contact" }}
        finder={finder}
        chips={tyres.map((p) => ({ label: shortName(p.name), href: productHref(p) }))}
      />
      <HeroInfoBar items={infoItems} />

      {/* C. Introduction */}
      <Section tone="white" aria-labelledby="intro-heading">
        <div className="grid gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <SectionHeading id="intro-heading" eyebrow={intro.eyebrow} heading={intro.heading} />
          </div>
          <div className="flex flex-col gap-5 text-base leading-relaxed text-grey-600 md:col-span-7 md:pt-10 md:text-lg">
            {intro.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p className="pending text-sm md:text-base">{intro.pending}</p>
            <Button href="/about" variant="link" className="mt-2">
              More about BANFF
            </Button>
          </div>
        </div>
      </Section>

      {/* D. Explore ranges */}
      <Section tone="grey" id="ranges" aria-labelledby="ranges-heading">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="ranges-heading"
            eyebrow="Explore BANFF tyres"
            heading="Tyre ranges"
            description="Browse the BANFF line-up by range to find models suited to your vehicle."
          />
          <Button href="/tyres" variant="link" className="shrink-0">
            View all tyres
          </Button>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3 md:gap-6">
          {ranges.map((range) => (
            <RangeCard key={range.slug} range={range} modelCount={getProductsInRange(range.slug).length} />
          ))}
        </div>
      </Section>

      {/* E. Featured models */}
      <Section tone="white" aria-labelledby="featured-heading">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="featured-heading"
            eyebrow="Featured models"
            heading="Selected BANFF tyres"
            description="A closer look at models from across the BANFF range."
          />
          <Button href="/tyres" variant="link" className="shrink-0">
            Browse every model
          </Button>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => (
            <ProductCard key={product.slug} product={product} rangeName={getRangeBySlug(product.range)?.name} />
          ))}
        </div>
      </Section>

      {/* G. Visual storytelling */}
      <Section tone="charcoal" aria-labelledby="story-heading" className="overflow-hidden">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-6 lg:col-span-4">
            <Eyebrow surface="dark">On the road</Eyebrow>
            <h2
              id="story-heading"
              className="font-heading text-3xl font-bold leading-[1.1] tracking-tight text-white text-balance md:text-4xl lg:text-[2.75rem]"
            >
              The BANFF identity, from tread to sidewall.
            </h2>
            <p className="text-base leading-relaxed text-white/65 md:text-lg">
              From the tread pattern to the sidewall lettering, BANFF branding carries through every tyre — one
              consistent identity on every vehicle that runs them.
            </p>
            <Button href="/tyres" variant="link" surface="dark" className="mt-2">
              Explore the range
            </Button>
          </div>
          <div className="grid grid-cols-6 grid-rows-[auto_auto] gap-3 md:gap-4 lg:col-span-8">
            <figure className="relative col-span-6 aspect-[16/9] overflow-hidden rounded-xl">
              <Image
                src="/images/tyres/tread-detail.jpg"
                alt="Close-up of a BANFF tyre tread pattern"
                fill
                sizes="(min-width: 1024px) 760px, 100vw"
                className="object-cover"
              />
            </figure>
            <figure className="relative col-span-3 aspect-[4/3] overflow-hidden rounded-xl">
              <Image
                src="/images/fleet-wrangler.jpg"
                alt="Grey 4x4 in BANFF livery showing BANFF sidewall lettering"
                fill
                sizes="(min-width: 1024px) 380px, 50vw"
                className="object-cover object-[70%_60%]"
              />
            </figure>
            <figure className="relative col-span-3 aspect-[4/3] overflow-hidden rounded-xl">
              <Image
                src="/images/products/x-terrain.jpg"
                alt="BANFF X-Terrain off-road tyre on a bronze alloy wheel"
                fill
                sizes="(min-width: 1024px) 380px, 50vw"
                className="object-cover"
              />
            </figure>
          </div>
        </div>
      </Section>

      {/* F. Why BANFF */}
      <Section tone="white" aria-labelledby="why-heading">
        <SectionHeading
          id="why-heading"
          eyebrow={whyBanff.eyebrow}
          heading={<span className="pending">{whyBanff.heading}</span>}
          description={<span className="pending">{whyBanff.description}</span>}
        />
        <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {whyBanff.points.map((point, i) => (
            <FeatureBlock key={point.title} index={i} title={point.title} description={point.description} />
          ))}
        </div>
      </Section>

      {/* H. Contact CTA */}
      <CTASection
        eyebrow="Product enquiries"
        title="Have a question about a BANFF tyre?"
        description="Tell us about your vehicle or the model you’re interested in and we’ll get back to you."
        cta={{ label: "Send an enquiry", href: "/contact" }}
        secondaryCta={{ label: "Explore tyres", href: "/tyres" }}
        image={{ src: "/images/hero-fleet.jpg", alt: "" }}
      />
    </>
  );
}
