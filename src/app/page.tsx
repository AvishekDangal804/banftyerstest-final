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
  const sizeCount = tyres.reduce((sum, p) => sum + p.sizes.length, 0);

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
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-12 lg:gap-16">
          <figure className="relative order-2 aspect-[4/5] overflow-hidden rounded-xl bg-grey-100 shadow-[0_30px_60px_-30px_rgba(8,22,39,0.45)] md:order-1 md:col-span-5">
            <Image
              src={intro.image.src}
              alt={intro.image.alt}
              fill
              sizes="(min-width: 1280px) 480px, (min-width: 768px) 40vw, 100vw"
              className="object-cover"
            />
          </figure>
          <div className="order-1 flex flex-col gap-6 md:order-2 md:col-span-7">
            <SectionHeading id="intro-heading" eyebrow={intro.eyebrow} heading={intro.heading} />
            <div className="flex flex-col gap-5 text-base leading-relaxed text-grey-600 md:text-lg">
              {intro.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <dl className="grid grid-cols-3 gap-4 border-y border-grey-200 py-6">
              {[
                { value: tyres.length, label: "Tyre models" },
                { value: ranges.length, label: "Product ranges" },
                { value: sizeCount, label: "Sizes available" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1">
                  <dt className="order-2 text-xs font-semibold uppercase tracking-[0.14em] text-grey-400">{stat.label}</dt>
                  <dd className="order-1 font-display text-4xl font-extrabold text-ink md:text-5xl">{stat.value}</dd>
                </div>
              ))}
            </dl>
            <Button href="/about" variant="link">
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
              One name, across the whole range.
            </h2>
            <p className="text-base leading-relaxed text-white/65 md:text-lg">
              From passenger touring to heavy duty, every tyre in the line-up carries the BANFF name — one consistent
              identity on every vehicle that runs them.
            </p>
            <Button href="/tyres" variant="link" surface="dark" className="mt-2">
              Explore the range
            </Button>
          </div>
          <figure className="relative aspect-[16/9] overflow-hidden rounded-xl lg:col-span-8">
            <Image
              src="/images/hero/tyre-navy.jpg"
              alt="Passenger tyre on a dark alloy wheel against a navy background"
              fill
              sizes="(min-width: 1280px) 800px, (min-width: 1024px) 64vw, 100vw"
              className="object-cover object-[75%_50%]"
            />
          </figure>
        </div>
      </Section>

      {/* F. Why BANFF */}
      <Section tone="white" aria-labelledby="why-heading">
        <SectionHeading
          id="why-heading"
          eyebrow={whyBanff.eyebrow}
          heading={whyBanff.heading}
          description={whyBanff.description}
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
        image={{ src: "/images/hero/cta-lineup.jpg", alt: "" }}
      />
    </>
  );
}
