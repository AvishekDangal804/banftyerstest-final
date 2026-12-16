import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import FeatureBlock from "@/components/FeatureBlock";
import Button from "@/components/Button";
import { logo } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About BANFF",
  description:
    "About BANFF Tyres: passenger, 4x4 & SUV and commercial tyres developed for Australian roads, with BANFF Wheels coming soon.",
  path: "/about",
});

// SAMPLE CONTENT: company story, facts and values below are placeholder copy.
// Replace with BANFF's verified details before launch (docs/CONTENT-REQUIRED.md).
const facts = [
  {
    title: "Australian owned",
    description:
      "BANFF was founded in 2019 by a team with more than 20 years' experience in Australian tyre wholesale and distribution.",
  },
  {
    title: "Design & manufacturing",
    description:
      "BANFF tyres are developed to BANFF specifications and produced by partner manufacturers on modern, high-volume production lines.",
  },
  {
    title: "Quality checked",
    description:
      "Every production batch is inspected against BANFF's quality standards before it is released to market.",
  },
];

const values = [
  { title: "Dependability", description: "Tyres that perform the same on the last kilometre as the first." },
  { title: "Honest value", description: "Quality construction at a price that makes sense for drivers and fleets." },
  { title: "Real support", description: "Straight answers and fitment advice from people who know tyres." },
  { title: "Always improving", description: "Feedback from workshops and drivers shapes every new model." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About BANFF"
        title="A tyre brand of its own."
        description="BANFF Tyres develops passenger, 4x4 & SUV and commercial tyres for Australian roads, and backs them with real, local support."
        image={{
          // The warehouse photo (/images/brand/warehouse.jpg) shows the previous logo on its
          // sign, so it is not used until it is replaced.
          src: "/images/about/workshop.jpg",
          alt: "Stack of four BANFF tyres in a clean workshop with an SUV on a lift behind",
          position: "50% 60%",
        }}
      />

      {/* Story: editorial spread */}
      <Section tone="white" aria-labelledby="brand-heading">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-8 lg:col-span-6">
            <SectionHeading id="brand-heading" eyebrow="Our story" heading="Named for country that tests everything." size="lg" />
            <div data-reveal className="flex flex-col gap-6">
              <p className="font-display text-2xl font-semibold leading-snug text-ink md:text-[1.75rem]">
                The BANFF name comes from rugged alpine country, the kind of terrain that demands grip, durability and
                confidence in every condition. That is the standard every BANFF tyre is built to.
              </p>
              <p className="text-base leading-relaxed text-stone-600 md:text-lg">
                Today the BANFF line-up covers passenger touring, 4x4 & SUV and commercial tyres, supplied to workshops,
                fleets and retailers across Australia. BANFF Wheels is in development and will join the range soon.
              </p>
            </div>
            <div data-reveal className="flex flex-wrap gap-3 pt-2">
              <Button href="/tyres" arrow>
                Explore BANFF tyres
              </Button>
              <Button href="/wheels" variant="secondary">
                BANFF Wheels
              </Button>
            </div>
          </div>
          <figure
            data-reveal
            className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-stone-100 shadow-[var(--shadow-lift)] lg:col-span-6 lg:aspect-auto lg:min-h-[560px]"
          >
            <Image
              src="/images/studio/trail-at.jpg"
              alt="BANFF Trail-A/T all-terrain tyre with BANFF sidewall lettering on a red studio backdrop"
              fill
              sizes="(min-width: 1320px) 620px, (min-width: 1024px) 48vw, 100vw"
              className="object-cover"
            />
          </figure>
        </div>
      </Section>

      <Section tone="stone" aria-labelledby="facts-heading">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading id="facts-heading" eyebrow="BANFF at a glance" heading="Experience behind every tyre." />
          </div>
          <p data-reveal className="text-base leading-relaxed text-stone-600 md:text-lg lg:col-span-5">
            A focused Australian team, a complete range and a quality process that checks every batch.
          </p>
        </div>
        <div className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-3 lg:mt-16">
          {facts.map((fact, i) => (
            <FeatureBlock key={fact.title} index={i} title={fact.title} description={fact.description} />
          ))}
        </div>
      </Section>

      <Section tone="white" aria-labelledby="values-heading">
        <SectionHeading id="values-heading" eyebrow="What we stand for" heading="The BANFF values." />
        <div className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {values.map((value, i) => (
            <FeatureBlock key={value.title} index={i} title={value.title} description={value.description} />
          ))}
        </div>
      </Section>

      <Section tone="warm" aria-labelledby="identity-heading">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div
            data-reveal
            className="order-2 flex aspect-[16/10] items-center justify-center rounded-[1.75rem] bg-charcoal-950 p-10 md:p-16 lg:order-1 lg:col-span-6"
          >
            <Image
              src={logo.onDark}
              alt="The BANFF Tyres logo"
              width={logo.width}
              height={logo.height}
              sizes="(min-width: 1024px) 480px, 80vw"
              className="h-auto w-full max-w-md"
            />
          </div>
          <div className="order-1 flex flex-col gap-6 lg:order-2 lg:col-span-6">
            <SectionHeading id="identity-heading" eyebrow="Identity" heading="One mark, from logo to sidewall." />
            <p data-reveal className="text-base leading-relaxed text-stone-600 md:text-lg">
              The BANFF Tyres mark sets the BANFF wordmark in bold italic capitals, with a red swoosh above and twin
              red speed lines beside the word &ldquo;Tyres&rdquo;. BANFF red carries through this website as the
              brand&apos;s accent colour.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
