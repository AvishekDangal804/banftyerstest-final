import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import SectionHeading, { Eyebrow, RedStop } from "@/components/SectionHeading";
import Button, { ArrowIcon } from "@/components/Button";
import Container from "@/components/Container";
import { getRanges, getTyres } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About BANFF",
  description:
    "About BANFF Tyres: passenger, 4x4 & SUV, light truck & commercial and winter tyres for Australian roads, for retailers, workshops and fleets.",
  path: "/about",
});

/**
 * About page photography. Paths under /images/about/ are the generated
 * scenes (no brand logos, no recognisable vehicle makes). Swap a path here
 * to change a photo; nothing else on the page needs editing.
 */
const photos = {
  hero: { src: "/images/about/hero-warehouse.jpg", alt: "Rows of new tyres stacked on racking in a tyre distribution warehouse" },
  story: { src: "/images/showcase/hero-all-terrain.jpg", alt: "BANFF all-terrain tyre on a light studio backdrop" },
  owned: { src: "/images/about/distribution.jpg", alt: "Pallets of new tyres ready for dispatch at a distribution depot" },
  manufacturing: { src: "/images/about/production.jpg", alt: "Green tyres moving along a tyre production line" },
  quality: { src: "/images/about/inspection.jpg", alt: "Technician inspecting the tread of a new tyre" },
  retailers: { src: "/images/about/retail.jpg", alt: "Wall of new tyres displayed in a tyre retail store" },
  workshops: { src: "/images/about/workshop-bay.jpg", alt: "Technician fitting a tyre to a wheel in a workshop" },
  fleets: { src: "/images/about/fleet.jpg", alt: "Close-up of the rear tyre of a white light commercial van parked at a depot" },
  partner: { src: "/images/about/partner.jpg", alt: "Tyres being loaded for delivery at a warehouse dock" },
};

// SAMPLE CONTENT: company story, facts and values below are placeholder copy.
// Replace with BANFF's verified details before launch (docs/CONTENT-REQUIRED.md).
const facts = [
  {
    title: "Australian owned",
    description:
      "BANFF was founded in 2019 by a team with more than 20 years' experience in Australian tyre wholesale and distribution.",
    photo: photos.owned,
  },
  {
    title: "Design & manufacturing",
    description:
      "BANFF tyres are developed to BANFF specifications and produced by partner manufacturers on modern, high-volume production lines.",
    photo: photos.manufacturing,
  },
  {
    title: "Quality checked",
    description:
      "Every production batch is inspected against BANFF's quality standards before it is released to market.",
    photo: photos.quality,
  },
];

const values = [
  { title: "Dependability", description: "Tyres that perform the same on the last kilometre as the first." },
  { title: "Honest value", description: "Quality construction at a price that makes sense for drivers and fleets." },
  { title: "Real support", description: "Straight answers and fitment advice from people who know tyres." },
  { title: "Always improving", description: "Feedback from workshops and drivers shapes every new model." },
];

/** Range figures, counted from the catalogue data so they always match the site. */
function catalogueFigures() {
  const tyres = getTyres();
  const sizes = tyres.flatMap((t) => t.sizes);
  const rims = sizes
    .map((s) => s.size.match(/R[F]?\s?(\d{2})/)?.[1])
    .filter((r): r is string => Boolean(r))
    .map(Number);
  const commercial = tyres.filter((t) => t.range === "commercial").length;
  return {
    ranges: getRanges("tyre").length,
    patterns: tyres.length,
    sizes: sizes.length,
    rimMin: Math.min(...rims),
    rimMax: Math.max(...rims),
    commercial,
  };
}

export default function AboutPage() {
  const fig = catalogueFigures();

  const audiences = [
    {
      title: "Tyre retailers",
      photo: photos.retailers,
      points: [
        "Passenger, 4x4 & SUV, light truck & commercial and winter tyres from one brand.",
        `${fig.patterns} tread patterns across ${fig.sizes} sizes, ${fig.rimMin}″ to ${fig.rimMax}″.`,
      ],
      link: { href: "/tyres", label: "View the full range" },
    },
    {
      title: "Workshops",
      photo: photos.workshops,
      points: [
        "Load index, speed rating, ply rating and maximum pressure listed for every size.",
        "A size table on every model page for quick fitment checks.",
      ],
      link: { href: "/tyres", label: "Find a tyre" },
    },
    {
      title: "Fleet operators",
      photo: photos.fleets,
      points: [
        `A dedicated Light Truck & Commercial range of ${fig.commercial} models.`,
        "Light truck and trailer sizes with full load and pressure data.",
      ],
      link: { href: "/tyres/range/commercial", label: "Light Truck & Commercial" },
    },
  ];

  const stats = [
    { value: String(fig.ranges), label: "Tyre ranges" },
    { value: String(fig.patterns), label: "Tread patterns" },
    { value: String(fig.sizes), label: "Tyre sizes" },
    { value: `${fig.rimMin}–${fig.rimMax}″`, label: "Rim diameters" },
  ];

  return (
    <>
      <PageHero
        eyebrow="About BANFF"
        title="A tyre brand of its own."
        description="BANFF Tyres develops passenger, 4×4 & SUV and commercial tyres for Australian roads, and backs them with real, local support."
        image={{ ...photos.hero, position: "50% 55%" }}
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/tyres" arrow>
            Explore BANFF tyres
          </Button>
          <Button href="/contact" variant="secondary">
            Talk to the team
          </Button>
        </div>
      </PageHero>

      {/* Range in numbers: figures come from the catalogue data */}
      <section aria-label="The BANFF range in numbers" className="bg-charcoal-950 text-white">
        <Container>
          <dl className="grid grid-cols-2 divide-white/10 md:grid-cols-4 md:divide-x">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`flex flex-col gap-1.5 py-7 md:px-8 md:py-9 md:first:pl-0 ${
                  i < 2 ? "border-b border-white/10 md:border-b-0" : ""
                } ${i % 2 === 0 ? "pr-4" : "pl-4 md:pl-8"}`}
              >
                <dt className="order-2 font-display text-[13px] font-semibold uppercase tracking-[0.2em] text-white/70">
                  {s.label}
                </dt>
                <dd className="order-1 font-display text-[2.6rem] font-extrabold leading-none md:text-[3.25rem]">
                  {s.value}
                  <span className="text-banff-red">.</span>
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Story */}
      <Section tone="white" aria-labelledby="brand-heading">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-7 lg:col-span-6">
            <SectionHeading id="brand-heading" eyebrow="Our story" heading="Named for country that tests everything." />
            <div data-reveal className="flex flex-col gap-5 border-l-[3px] border-banff-red pl-6">
              <p className="font-display text-2xl font-semibold leading-snug text-ink md:text-[1.75rem]">
                The BANFF name comes from rugged alpine country, the kind of terrain that demands grip, durability and
                confidence in every condition. That is the standard every BANFF tyre is built to.
              </p>
              <p className="text-base leading-relaxed text-stone-600 md:text-lg">
                Today the BANFF line-up covers passenger touring, 4x4 & SUV and commercial tyres, supplied to workshops,
                fleets and retailers across Australia. BANFF Wheels is in development and will join the range soon.
              </p>
            </div>
            <div data-reveal className="flex flex-wrap items-center gap-3">
              <Button href="/tyres" arrow>
                Explore BANFF tyres
              </Button>
              <Link
                href="/wheels"
                className="inline-flex h-12 items-center gap-2.5 rounded-full border border-stone-300 px-6 font-display text-[15px] font-bold uppercase tracking-[0.08em] text-ink transition-colors hover:border-charcoal-900"
              >
                BANFF Wheels
                <span className="rounded-full bg-stone-100 px-2 py-0.5 text-[11px] tracking-[0.12em] text-stone-600">
                  Coming soon
                </span>
              </Link>
            </div>
          </div>
          <figure
            data-reveal
            className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-stone-100 shadow-[var(--shadow-lift)] lg:col-span-6"
          >
            <Image
              src={photos.story.src}
              alt={photos.story.alt}
              fill
              sizes="(min-width: 1320px) 620px, (min-width: 1024px) 48vw, 100vw"
              className="object-cover"
            />
          </figure>
        </div>
      </Section>

      {/* At a glance: image cards */}
      <Section tone="stone" aria-labelledby="facts-heading">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading id="facts-heading" eyebrow="BANFF at a glance" heading="Experience behind every tyre." />
          </div>
          <p data-reveal className="text-base leading-relaxed text-stone-600 md:text-lg lg:col-span-5">
            A focused Australian team, a complete range and a quality process that checks every batch.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3 lg:mt-12">
          {facts.map((fact, i) => (
            <article
              key={fact.title}
              data-reveal
              className="group flex flex-col overflow-hidden rounded-[1.25rem] bg-white shadow-[var(--shadow-card)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-charcoal-900">
                <Image
                  src={fact.photo.src}
                  alt={fact.photo.alt}
                  fill
                  sizes="(min-width: 1320px) 400px, (min-width: 768px) 32vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-6 md:p-7">
                <span className="font-display text-sm font-bold text-banff-red">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display text-2xl font-extrabold uppercase leading-none text-ink">{fact.title}</h3>
                <p className="text-[15px] leading-relaxed text-stone-600">{fact.description}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Who BANFF is for */}
      <Section tone="white" aria-labelledby="trade-heading">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading id="trade-heading" eyebrow="For the trade" heading="Built for the Australian tyre trade." />
          </div>
          <p data-reveal className="text-base leading-relaxed text-stone-600 md:text-lg lg:col-span-5">
            One brand that covers the vehicles your customers drive, with the technical detail you need published for
            every size.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3 lg:mt-12">
          {audiences.map((a) => (
            <article
              key={a.title}
              data-reveal
              className="group flex flex-col overflow-hidden rounded-[1.25rem] border border-stone-200 bg-white"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-charcoal-900">
                <Image
                  src={a.photo.src}
                  alt={a.photo.alt}
                  fill
                  sizes="(min-width: 1320px) 400px, (min-width: 768px) 32vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col gap-4 p-6 md:p-7">
                <h3 className="font-display text-2xl font-extrabold uppercase leading-none text-ink">
                  <RedStop>{`${a.title}.`}</RedStop>
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {a.points.map((p) => (
                    <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-stone-600">
                      <span aria-hidden className="mt-[0.6rem] h-[3px] w-3 shrink-0 bg-banff-red" />
                      {p}
                    </li>
                  ))}
                </ul>
                <Link
                  href={a.link.href}
                  className="group/link mt-auto inline-flex items-center gap-2 pt-2 text-[15px] font-semibold text-ink transition-colors hover:text-banff-red"
                >
                  {a.link.label}
                  <ArrowIcon className="group-hover/link:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Values */}
      <Section tone="stone" aria-labelledby="values-heading">
        <SectionHeading id="values-heading" eyebrow="What we stand for" heading="The BANFF values." />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {values.map((value, i) => (
            <div
              key={value.title}
              data-reveal
              className="flex flex-col gap-3 rounded-[1.25rem] border-t-[3px] border-banff-red bg-white p-6 shadow-[var(--shadow-card)] md:p-7"
            >
              <span className="font-display text-sm font-bold text-banff-red">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-display text-2xl font-extrabold uppercase leading-none text-ink">{value.title}</h3>
              <p className="text-[15px] leading-relaxed text-stone-600">{value.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Final CTA. Replaces the site-wide enquiry band on this page only (see FooterCta). */}
      <section aria-labelledby="partner-heading" className="relative isolate overflow-hidden bg-charcoal-950 text-white">
        <div className="grid lg:grid-cols-2">
          <div className="relative aspect-[16/9] lg:order-2 lg:aspect-auto">
            <Image
              src={photos.partner.src}
              alt={photos.partner.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 hidden bg-gradient-to-r from-charcoal-950 via-charcoal-950/30 to-transparent lg:block"
            />
          </div>
          <div className="relative flex flex-col justify-center gap-6 px-5 py-12 sm:px-8 md:py-14 lg:order-1 lg:py-16 lg:pl-[max(3rem,calc((100vw-var(--container-content))/2+3rem))] lg:pr-12">
            <span aria-hidden className="absolute inset-y-0 left-0 w-1.5 bg-banff-red" />
            <Eyebrow surface="dark">Retailers · Workshops · Fleets</Eyebrow>
            <h2
              id="partner-heading"
              className="font-display text-[2.6rem] font-extrabold uppercase leading-[0.95] text-balance sm:text-5xl lg:text-[3.75rem]"
            >
              <RedStop>Become a BANFF partner.</RedStop>
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
              Talk to the BANFF team about stocking, fitting or running BANFF tyres. Tell us about your business and
              the sizes you need, and we will be in touch.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href="/contact" variant="accent" arrow>
                Become a partner
              </Button>
              <Button href="/tyres" variant="secondary" surface="dark">
                Explore the range
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
