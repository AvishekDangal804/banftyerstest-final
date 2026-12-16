import Image from "next/image";
import Link from "next/link";
import HomeHero from "@/components/HomeHero";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import RangeCard from "@/components/RangeCard";
import ProductSpotlight from "@/components/ProductSpotlight";
import ProductGrid from "@/components/ProductGrid";
import StepCards from "@/components/StepCards";
import Button, { ArrowIcon } from "@/components/Button";
import { hero, heroEyebrow, heroMedia, intro, whyBanff } from "@/data/home";
import {
  getFeaturedTyres,
  getProductsInRange,
  getRanges,
  getTyres,
  productHref,
} from "@/lib/products";

const shortName = (name: string) => name.replace(/^BANFF\s+/, "");

export default function Home() {
  const ranges = getRanges("tyre");
  const tyres = getTyres();
  const featured = getFeaturedTyres(3);
  const sizeCount = tyres.reduce((sum, p) => sum + p.sizes.length, 0);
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

  const spotlight = featured.map((p) => {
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

  const stats = [
    { value: tyres.length, label: "Tyre models" },
    { value: ranges.length, label: "Product ranges" },
    { value: sizeCount, label: "Sizes available" },
  ];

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
        <div className="mt-8 grid gap-3 sm:grid-cols-3 sm:gap-4">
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

      {/* Featured spotlight, then every model */}
      <ProductSpotlight items={spotlight} />

      <Section tone="stone" id="all-tyres" aria-labelledby="grid-heading">
        <SectionHeading
          id="grid-heading"
          eyebrow="The complete range"
          heading="Every BANFF tyre."
          description={`All ${tyres.length} models on the same red studio backdrop. Filter by range, or open any model for its sizes and specifications.`}
        />
        <div className="mt-8">
          <ProductGrid products={tyres} ranges={ranges.map((r) => ({ slug: r.slug, name: r.name }))} rangeNames={rangeNames} />
        </div>
      </Section>

      {/* About BANFF: editorial */}
      <Section tone="white" aria-labelledby="intro-heading">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <figure
            data-reveal
            className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-stone-200 lg:col-span-6 lg:aspect-[5/4]"
          >
            <Image
              src={intro.image.src}
              alt={intro.image.alt}
              fill
              sizes="(min-width: 1320px) 620px, (min-width: 1024px) 48vw, 100vw"
              className="object-cover"
              style={{ objectPosition: intro.image.position }}
            />
            <span aria-hidden className="absolute bottom-0 left-0 h-1.5 w-1/3 bg-banff-red" />
          </figure>

          <div className="flex flex-col gap-7 lg:col-span-6">
            <SectionHeading id="intro-heading" eyebrow={intro.eyebrow} heading={intro.heading} />
            <div data-reveal className="flex flex-col gap-5">
              <p className="font-display text-[1.5rem] font-semibold leading-[1.25] text-ink md:text-[1.75rem]">
                {intro.paragraphs[0]}
              </p>
              {intro.paragraphs.slice(1).map((p) => (
                <p key={p} className="text-base leading-relaxed text-stone-600 md:text-lg">
                  {p}
                </p>
              ))}
            </div>

            <dl data-reveal className="grid grid-cols-3 overflow-hidden rounded-2xl bg-charcoal-900 text-white">
              {stats.map((stat, i) => (
                <div key={stat.label} className={`flex flex-col gap-1 p-4 sm:p-5 ${i > 0 ? "border-l border-white/10" : ""}`}>
                  <dt className="order-2 text-[11px] font-medium uppercase tracking-[0.12em] text-white/55 sm:text-[12px]">
                    {stat.label}
                  </dt>
                  <dd className="order-1 font-display text-4xl font-extrabold leading-none text-white sm:text-5xl">
                    {stat.value}
                    <span className="text-banff-red">.</span>
                  </dd>
                </div>
              ))}
            </dl>

            <div data-reveal>
              <Button href="/about" variant="primary" arrow>
                More about BANFF
              </Button>
            </div>
          </div>
        </div>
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
