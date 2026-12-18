import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Section from "@/components/Section";
import SectionHeading, { Eyebrow, RedStop } from "@/components/SectionHeading";
import Button from "@/components/Button";
import Container from "@/components/Container";
import RangeCard from "@/components/RangeCard";
import { logo } from "@/data/site";
import { getProductsInRange, getRanges, getTyres } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About BANFF",
  description:
    "About BANFF Tyres: passenger, 4x4 & SUV, light truck and winter tyres for Australian roads, with BANFF Wheels coming soon.",
  path: "/about",
});

// SAMPLE CONTENT: company story, facts and values below are placeholder copy.
// Replace with BANFF's verified details before launch (docs/CONTENT-REQUIRED.md).
const facts = [
  {
    title: "Australian owned",
    description:
      "BANFF was founded in 2019 by a team with more than 20 years' experience in Australian tyre wholesale and distribution.",
    icon: (
      <g>
        <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
        <circle cx="12" cy="10" r="2.3" />
      </g>
    ),
  },
  {
    title: "Design & manufacturing",
    description:
      "BANFF tyres are developed to BANFF specifications and produced by partner manufacturers on modern, high-volume production lines.",
    icon: (
      <g>
        <path d="M3.5 20.5V10l5 3V10l5 3V10l7 4v6.5Z" />
        <path d="M7 17h2M11.5 17h2M16 17h2" />
      </g>
    ),
  },
  {
    title: "Quality checked",
    description:
      "Every production batch is inspected against BANFF's quality standards before it is released to market.",
    icon: (
      <g>
        <path d="M12 3.5 19 6v5.5c0 4.4-3 7.8-7 9-4-1.2-7-4.6-7-9V6Z" />
        <path d="m8.8 12.2 2.2 2.2 4.3-4.6" />
      </g>
    ),
  },
];

const values = [
  {
    title: "Dependability",
    description: "Tyres that perform the same on the last kilometre as the first.",
    icon: (
      <g>
        <circle cx="12" cy="12" r="8.5" />
        <circle cx="12" cy="12" r="3" />
        <path d="M12 3.5V9M12 15v5.5M3.5 12H9M15 12h5.5" />
      </g>
    ),
  },
  {
    title: "Honest value",
    description: "Quality construction at a price that makes sense for drivers and fleets.",
    icon: (
      <g>
        <path d="M3.5 12.5V4.5h8l9 9-8 8Z" />
        <circle cx="8" cy="9" r="1.4" />
      </g>
    ),
  },
  {
    title: "Real support",
    description: "Straight answers and fitment advice from people who know tyres.",
    icon: (
      <g>
        <path d="M4 5.5h16v10H9.5L5 19.5v-4H4Z" />
        <path d="M8 9.5h8M8 12.5h5" />
      </g>
    ),
  },
  {
    title: "Always improving",
    description: "Feedback from workshops and drivers shapes every new model.",
    icon: (
      <g>
        <path d="M4 17.5 9.5 12l3.5 3.5 7-7" />
        <path d="M15 8.5h5v5" />
      </g>
    ),
  },
];

function Icon({ children, className = "h-7 w-7" }: { children: ReactNode; className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {children}
    </svg>
  );
}

export default function AboutPage() {
  const tyres = getTyres();
  const ranges = getRanges();
  const sizeCount = tyres.reduce((sum, p) => sum + p.sizes.length, 0);
  // Rim diameters across every listed size (e.g. "175/65R14" → 14).
  const rims = tyres.flatMap((p) =>
    p.sizes.map((s) => Number(s.size.replace(/\s/g, "").match(/R[F]?(\d{2})/)?.[1])).filter(Boolean),
  );
  const rimRange = `${Math.min(...rims)}–${Math.max(...rims)}″`;

  // All figures come from the product data (the factory catalogue).
  const stats = [
    { value: String(tyres.length), label: "Tyre patterns" },
    { value: String(ranges.length), label: "Tyre ranges" },
    { value: String(sizeCount), label: "Sizes listed" },
    { value: rimRange, label: "Rim diameters" },
  ];

  return (
    <>
      {/* Hero: full-bleed photo, matching the homepage's look */}
      <section aria-labelledby="about-heading" className="relative isolate overflow-hidden bg-black text-white">
        <Image
          src="/images/hero/banff-hero-poster.jpg"
          alt="Dark dual-cab 4x4 ute kicking up red dust on an outback track at sunset"
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-[62%_50%]"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(14,15,17,0.92)_0%,rgba(14,15,17,0.72)_38%,rgba(14,15,17,0.15)_75%),linear-gradient(0deg,rgba(14,15,17,0.85)_0%,transparent_45%)]"
        />
        <Container className="flex min-h-[500px] flex-col justify-end gap-6 pb-12 pt-[calc(var(--spacing-header)+2.5rem)] md:min-h-[540px] lg:min-h-[580px] lg:pb-14">
          <div className="animate-fade-up">
            <Eyebrow surface="dark">About BANFF</Eyebrow>
          </div>
          <h1
            id="about-heading"
            className="animate-fade-up max-w-3xl font-display text-[2.9rem] font-extrabold uppercase leading-[0.92] tracking-[-0.01em] text-balance [animation-delay:60ms] sm:text-6xl lg:text-[4.5rem]"
          >
            <RedStop>A tyre brand of its own.</RedStop>
          </h1>
          <p className="animate-fade-up max-w-2xl text-base leading-relaxed text-white/75 text-pretty [animation-delay:120ms] md:text-lg">
            BANFF Tyres develops passenger, 4x4 & SUV, light truck and winter tyres for Australian roads, and backs
            them with real, local support.
          </p>
          <div className="animate-fade-up flex flex-wrap gap-3 [animation-delay:180ms]">
            <Button href="/tyres" variant="accent" arrow>
              Explore BANFF tyres
            </Button>
            <Button href="/contact" variant="secondary" surface="dark">
              Product enquiry
            </Button>
          </div>
        </Container>
      </section>

      {/* BANFF in numbers: every figure is counted from the product data */}
      <section aria-label="BANFF in numbers" className="border-t border-white/10 bg-charcoal-950 text-white">
        <Container>
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={s.label}
                data-reveal
                style={{ "--reveal-delay": `${i * 90}ms` } as CSSProperties}
                className={`flex flex-col gap-1 py-7 lg:py-9 ${i % 2 === 1 ? "border-l border-white/10 pl-6 lg:pl-10" : ""} ${
                  i === 2 ? "border-t border-white/10 lg:border-l lg:border-t-0 lg:pl-10" : ""
                } ${i === 3 ? "border-t border-white/10 lg:border-t-0" : ""}`}
              >
                <dt className="order-2 font-display text-[12px] font-semibold uppercase tracking-[0.16em] text-white/55">
                  {s.label}
                </dt>
                <dd className="order-1 font-display text-[2.6rem] font-extrabold leading-none tabular-nums sm:text-5xl">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Story: editorial spread */}
      <Section tone="white" aria-labelledby="brand-heading">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-8 lg:col-span-6">
            <SectionHeading id="brand-heading" eyebrow="Our story" heading="Named for country that tests everything." size="lg" />
            <div data-reveal className="flex flex-col gap-6">
              <p className="font-display text-2xl font-semibold leading-snug text-ink md:text-[1.75rem]">
                The BANFF name comes from rugged alpine country, the kind of terrain that demands grip, durability and
                confidence in every condition. That is the standard every BANFF tyre is built to.
              </p>
              <p className="text-base leading-relaxed text-stone-600 md:text-lg">
                Today the BANFF line-up covers passenger touring, 4x4 & SUV, light truck and winter tyres, supplied to
                workshops, fleets and retailers across Australia. BANFF Wheels is in development and will join the range
                soon.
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
            className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-stone-100 shadow-[var(--shadow-lift)] lg:col-span-6"
          >
            <Image
              src="/images/showcase/hero-all-terrain.jpg"
              alt="BANFF all-terrain tyre on a light studio backdrop"
              fill
              sizes="(min-width: 1320px) 620px, (min-width: 1024px) 48vw, 100vw"
              className="object-cover"
            />
          </figure>
        </div>
      </Section>

      {/* At a glance: white cards with icons */}
      <Section tone="stone" aria-labelledby="facts-heading">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading id="facts-heading" eyebrow="BANFF at a glance" heading="Experience behind every tyre." />
          </div>
          <p data-reveal className="text-base leading-relaxed text-stone-600 md:text-lg lg:col-span-5">
            A focused Australian team, a complete range and a quality process that checks every batch.
          </p>
        </div>
        <ul className="mt-10 grid gap-3 sm:gap-4 md:grid-cols-3 lg:mt-12">
          {facts.map((fact, i) => (
            <li
              key={fact.title}
              data-reveal
              style={{ "--reveal-delay": `${i * 100}ms` } as CSSProperties}
              className="group relative flex flex-col overflow-hidden rounded-[1.25rem] border border-stone-200 bg-white p-6 shadow-[var(--shadow-card)] transition-[box-shadow,transform] duration-500 ease-out-soft hover:-translate-y-1 hover:shadow-[var(--shadow-lift)] lg:p-7"
            >
              <span aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-banff-red" />
              <div className="flex items-start justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-banff-red/10 text-banff-red transition-colors duration-500 group-hover:bg-banff-red group-hover:text-white sm:h-14 sm:w-14">
                  <Icon>{fact.icon}</Icon>
                </span>
                <span className="font-display text-sm font-semibold tabular-nums text-stone-400">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-6 font-display text-2xl font-bold leading-tight text-ink">{fact.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-stone-600">{fact.description}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Values: charcoal band, same card style as "Why BANFF" on the homepage */}
      <Section tone="charcoal" aria-labelledby="values-heading">
        <SectionHeading id="values-heading" eyebrow="What we stand for" heading="The BANFF values." surface="dark" />
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:mt-12 lg:grid-cols-4">
          {values.map((value, i) => (
            <li
              key={value.title}
              data-reveal
              style={{ "--reveal-delay": `${i * 100}ms` } as CSSProperties}
              className="group relative flex flex-col overflow-hidden rounded-[1.25rem] border border-white/10 bg-white/[0.04] p-6 transition-[background-color,transform,border-color] duration-500 ease-out-soft hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.07] lg:p-7"
            >
              <span aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-banff-red" />
              <div className="flex items-start justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-banff-red/15 text-banff-red transition-colors duration-500 group-hover:bg-banff-red group-hover:text-white sm:h-14 sm:w-14">
                  <Icon>{value.icon}</Icon>
                </span>
                <span className="font-display text-sm font-semibold tabular-nums text-white/35">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-6 font-display text-[1.45rem] font-bold uppercase leading-[1] text-white sm:text-[1.6rem]">
                {value.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-white/65">{value.description}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* The range: four photo cards */}
      <Section tone="white" aria-labelledby="ranges-heading">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="ranges-heading"
            eyebrow="The BANFF range"
            heading="A tyre for every vehicle."
            description={`${tyres.length} tyre patterns across ${ranges.length} ranges.`}
          />
          <Button href="/tyres" variant="link" className="shrink-0">
            View all tyres
          </Button>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {ranges.map((range, i) => (
            <RangeCard key={range.slug} range={range} index={i} modelCount={getProductsInRange(range.slug).length} />
          ))}
        </div>
      </Section>

      {/* Identity */}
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
