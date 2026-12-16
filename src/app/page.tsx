import Image from "next/image";
import Link from "next/link";
import HomeHero from "@/components/HomeHero";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import RangeCard from "@/components/RangeCard";
import ProductCard from "@/components/ProductCard";
import StepCards from "@/components/StepCards";
import Button, { ArrowIcon } from "@/components/Button";
import { heroEyebrow, heroSlides, intro, whyBanff } from "@/data/home";
import {
  getFeaturedTyres,
  getProductsInRange,
  getRangeBySlug,
  getRanges,
  getTyres,
  productHref,
} from "@/lib/products";

const NUMBER_WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];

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
    models: getProductsInRange(range.slug).map((p) => ({
      slug: p.slug,
      name: p.name,
      href: productHref(p),
      application: p.application,
      image: p.images.main ? { src: p.images.main.src, alt: p.images.main.alt } : undefined,
    })),
  }));

  const stats = [
    { value: tyres.length, label: "Tyre models" },
    { value: ranges.length, label: "Product ranges" },
    { value: sizeCount, label: "Sizes available" },
  ];

  return (
    <>
      <HomeHero
        eyebrow={heroEyebrow}
        headline={slides[0].titleLines}
        lead={slides[0].description}
        slides={slides}
        primaryCta={{ label: "Explore tyres", href: "/tyres" }}
        secondaryCta={{ label: "Product enquiry", href: "/contact" }}
        finder={finder}
      />

      {/* Product categories */}
      <Section tone="white" id="ranges" aria-labelledby="ranges-heading" className="!pt-28 md:!pt-36 lg:!pt-44">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="ranges-heading"
            eyebrow="Explore BANFF tyres"
            heading="Choose your range."
            description="Browse the BANFF line-up by range to find models suited to your vehicle."
          />
          <Button href="/tyres" variant="link" className="shrink-0">
            View all tyres
          </Button>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3 lg:mt-14 lg:gap-6">
          {ranges.map((range, i) => (
            <RangeCard key={range.slug} range={range} index={i} modelCount={getProductsInRange(range.slug).length} />
          ))}
        </div>

        {/* BANFF Wheels: coming soon */}
        <Link
          href="/wheels"
          data-reveal
          className="group mt-5 flex flex-col overflow-hidden rounded-[1.5rem] border border-stone-200 bg-stone-50 transition-colors duration-300 hover:border-stone-300 sm:flex-row sm:items-center lg:mt-6"
        >
          <div className="relative aspect-[16/7] w-full shrink-0 overflow-hidden bg-charcoal-900 sm:aspect-auto sm:h-36 sm:w-64">
            <Image
              src="/images/wheels/teaser.jpg"
              alt="Alloy wheel in shadow, lit by a thin blue rim light"
              fill
              sizes="(min-width: 640px) 256px, 100vw"
              className="object-cover object-[78%_50%] transition-transform duration-[1200ms] ease-out-soft group-hover:scale-105"
            />
          </div>
          <div className="flex flex-1 flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <div className="flex items-center gap-3">
                <span className="font-display text-2xl font-bold text-ink">BANFF Wheels</span>
                <span className="rounded-full bg-charcoal-900 px-2.5 py-1 font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
                  Coming soon
                </span>
              </div>
              <p className="mt-1.5 text-[15px] text-stone-600">
                BANFF Wheels is in development. Details on the range will be published once available.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 text-[15px] font-semibold text-ink transition-colors group-hover:text-banff-red">
              Learn more <ArrowIcon />
            </span>
          </div>
        </Link>
      </Section>

      {/* About BANFF: editorial */}
      <Section tone="warm" aria-labelledby="intro-heading">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <SectionHeading id="intro-heading" eyebrow={intro.eyebrow} heading={intro.heading} size="lg" />
            <figure
              data-reveal
              className="relative mt-10 aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-stone-200 shadow-[var(--shadow-lift)] lg:mt-14 lg:aspect-[16/11]"
            >
              <Image
                src={intro.image.src}
                alt={intro.image.alt}
                fill
                sizes="(min-width: 1320px) 720px, (min-width: 1024px) 56vw, 100vw"
                className="object-cover"
                style={{ objectPosition: intro.image.position }}
              />
            </figure>
          </div>

          <div className="flex flex-col justify-end gap-10 lg:col-span-5 lg:pb-2">
            <div data-reveal className="flex flex-col gap-6">
              <p className="font-display text-[1.65rem] font-semibold leading-[1.2] tracking-[-0.005em] text-ink text-pretty md:text-[2rem]">
                {intro.paragraphs[0]}
              </p>
              {intro.paragraphs.slice(1).map((p) => (
                <p key={p} className="text-base leading-relaxed text-stone-600 md:text-lg">
                  {p}
                </p>
              ))}
            </div>

            <dl data-reveal className="grid grid-cols-3 border-y border-stone-300">
              {stats.map((stat, i) => (
                <div key={stat.label} className={`flex flex-col gap-1 py-6 ${i > 0 ? "border-l border-stone-300 pl-5" : ""}`}>
                  <dt className="order-2 text-[12px] font-medium uppercase tracking-[0.12em] text-stone-500">{stat.label}</dt>
                  <dd className="order-1 font-display text-5xl font-bold leading-none tracking-[-0.02em] text-ink md:text-6xl">
                    {stat.value}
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

      {/* Featured tyres */}
      <Section tone="white" aria-labelledby="featured-heading">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="featured-heading"
            eyebrow="Featured models"
            heading="Selected BANFF tyres."
            description="A closer look at models from across the BANFF range."
          />
          <Button href="/tyres" variant="link" className="shrink-0">
            Browse every model
          </Button>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-6">
          {featured.map((product, i) => (
            <ProductCard key={product.slug} index={i} product={product} rangeName={getRangeBySlug(product.range)?.name} />
          ))}
        </div>
      </Section>

      {/* Why BANFF */}
      <Section tone="stone" aria-labelledby="why-heading">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading id="why-heading" eyebrow={whyBanff.eyebrow} heading={whyBanff.heading} />
          </div>
          <p data-reveal className="text-base leading-relaxed text-stone-600 md:text-lg lg:col-span-5">
            {whyBanff.description}
          </p>
        </div>
        <StepCards steps={whyBanff.points} />
      </Section>
    </>
  );
}
