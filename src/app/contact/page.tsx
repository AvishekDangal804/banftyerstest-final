import type { Metadata } from "next";
import Image from "next/image";
import { ReactNode, Suspense } from "react";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import ContactForm from "@/components/ContactForm";
import Button from "@/components/Button";
import { Eyebrow, RedStop } from "@/components/SectionHeading";
import { site } from "@/data/site";
import { enquiryTypes, extraTyreCategories } from "@/data/enquiry";
import { getRanges, getTyres } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact BANFF Tyres",
  description:
    "Contact BANFF Tyres for product enquiries, wholesale partnerships, distribution and fleet enquiries.",
  path: "/contact",
});

/* Small line icons for the contact cards. */
const icons: Record<string, ReactNode> = {
  email: <path d="M3.5 6.5h17v11h-17zM3.5 7l8.5 6.5L20.5 7" />,
  phone: (
    <path d="M6.6 3.5h3l1.5 4-2 1.3a11 11 0 0 0 6.1 6.1l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z" />
  ),
  location: (
    <>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.4" />
    </>
  ),
  hours: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
};

export default function ContactPage() {
  const ranges = getRanges("tyre");
  const products = getTyres().map((p) => ({ slug: p.slug, name: p.name, range: p.range, sizes: p.sizes.map((s) => s.size) }));
  const categories = [...ranges.map((r) => ({ value: r.slug, label: r.name })), ...extraTyreCategories];
  const { email, phone, address, hours } = site.contact;

  // Contact details come from src/data/site.ts and are shown exactly as set there.
  const cards = [
    { key: "email", label: "Email", value: email, href: email ? `mailto:${email}` : undefined, action: "Send an email" },
    {
      key: "phone",
      label: "Phone",
      value: phone,
      href: phone ? `tel:${phone.replace(/[^\d+]/g, "")}` : undefined,
      action: "Call us",
    },
    { key: "location", label: "Location", value: address },
    { key: "hours", label: "Business hours", value: hours },
  ].filter((c): c is typeof c & { value: string } => Boolean(c.value));

  return (
    <>
      <PageHero
        eyebrow="Contact BANFF"
        title="Let's move your business forward."
        description="Connect with BANFF for product enquiries, wholesale opportunities and distribution partnerships."
        image={{
          src: "/images/about/distribution.jpg",
          alt: "Pallets of new tyres ready for dispatch at a distribution depot",
          position: "50% 55%",
        }}
      >
        <div className="flex flex-wrap gap-3">
          <Button href="#enquiry" variant="accent" arrow>
            Send an enquiry
          </Button>
          {email && (
            <Button href={`mailto:${email}`} variant="secondary">
              Email us
            </Button>
          )}
        </div>
      </PageHero>

      {/* Contact information cards */}
      {cards.length > 0 && (
        <section aria-label="Contact information" className="bg-charcoal-950 text-white">
          <div className="mx-auto w-full max-w-content px-5 py-8 sm:px-8 md:py-10 lg:px-12">
            <ul className={`grid gap-3 sm:grid-cols-2 sm:gap-4 ${cards.length >= 4 ? "xl:grid-cols-4" : "lg:grid-cols-3"}`}>
              {cards.map((c) => {
                const inner = (
                  <>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-banff-red text-white">
                      <svg
                        aria-hidden
                        viewBox="0 0 24 24"
                        className="h-[22px] w-[22px]"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        {icons[c.key]}
                      </svg>
                    </span>
                    <span className="flex min-w-0 flex-col gap-1">
                      <span className="font-body text-[12px] font-medium uppercase tracking-[0.14em] text-white/70">
                        {c.label}
                      </span>
                      <span className="whitespace-pre-line text-[17px] leading-snug text-white">
                        {c.key === "email" ? (
                          // Let a long address wrap after the @ rather than mid-word.
                          <>
                            {c.value.split("@")[0]}@<wbr />
                            {c.value.split("@").slice(1).join("@")}
                          </>
                        ) : (
                          c.value
                        )}
                      </span>
                      {c.href && (
                        <span className="mt-1 text-sm font-semibold text-white/70 transition-colors group-hover:text-white">
                          {c.action} →
                        </span>
                      )}
                    </span>
                  </>
                );
                const cardClass =
                  "group flex h-full items-start gap-4 rounded-[1.25rem] border border-white/10 bg-white/[0.04] p-5 md:p-6";
                return (
                  <li key={c.key}>
                    {c.href ? (
                      <a
                        href={c.href}
                        className={`${cardClass} transition-[background-color,border-color] duration-300 hover:border-white/30 hover:bg-white/[0.08]`}
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className={cardClass}>{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {/* Enquiry form */}
      <Section tone="stone" id="enquiry" aria-labelledby="enquiry-heading">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8">
            <div className="rounded-[1.75rem] border border-stone-200 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8 md:p-10">
              <Eyebrow>Enquiry form</Eyebrow>
              <h2
                id="enquiry-heading"
                className="mt-3 font-display text-[2rem] font-extrabold uppercase leading-[0.98] text-ink sm:text-[2.5rem] lg:text-[2.75rem]"
              >
                <RedStop>Send an enquiry.</RedStop>
              </h2>
              <p className="mt-3 text-[15px] text-stone-600">
                Fields marked <span className="text-banff-red">*</span> are required.
              </p>
              <div className="mt-8">
                <Suspense fallback={<div className="h-[900px]" aria-hidden />}>
                  <ContactForm products={products} categories={categories} contactEmail={email} />
                </Suspense>
              </div>
            </div>
          </div>

          {/* Desktop only: on smaller screens the hint under the enquiry type buttons covers this. */}
          <aside className="hidden lg:col-span-4 lg:block">
            <div className="flex flex-col gap-6 rounded-[1.75rem] bg-charcoal-900 p-6 text-white sm:p-8 lg:sticky lg:top-[calc(var(--spacing-header)+1.5rem)]">
              <div>
                <Eyebrow surface="dark">How we can help</Eyebrow>
                <h2 className="mt-3 font-display text-[1.9rem] font-extrabold uppercase leading-[0.95]">
                  <RedStop>Choose your enquiry.</RedStop>
                </h2>
              </div>
              <ul className="flex flex-col divide-y divide-white/10 border-y border-white/10">
                {enquiryTypes.map((t) => (
                  <li key={t.value} className="flex gap-3 py-3.5">
                    <span aria-hidden className="mt-[0.55rem] h-[3px] w-3 shrink-0 bg-banff-red" />
                    <span>
                      <span className="flex flex-wrap items-center gap-2 font-display text-[17px] font-bold uppercase tracking-[0.02em]">
                        {t.label}
                        {t.group === "trade" && (
                          <span className="rounded-full bg-banff-red px-2 py-0.5 font-body text-[11px] font-medium tracking-[0.14em]">
                            Trade
                          </span>
                        )}
                      </span>
                      <span className="block text-sm leading-relaxed text-white/70">{t.hint}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="text-sm leading-relaxed text-white/70">
                For a product enquiry, include your vehicle and current tyre size so we can point you to the right
                BANFF model.
              </p>
            </div>
          </aside>
        </div>
      </Section>

      {/* Wholesale call to action */}
      <section aria-labelledby="grow-heading" className="relative isolate overflow-hidden bg-charcoal-950 text-white">
        <div className="grid lg:grid-cols-2">
          <div className="relative aspect-[16/9] lg:order-2 lg:aspect-auto">
            <Image
              src="/images/about/partner.jpg"
              alt="Tyres being loaded for delivery at a warehouse dock"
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
            <Eyebrow surface="dark">Wholesale · Distribution · Fleet</Eyebrow>
            <h2
              id="grow-heading"
              className="font-display text-[2.125rem] font-extrabold uppercase leading-[0.98] text-balance sm:text-[2.625rem] lg:text-[2.875rem]"
            >
              <RedStop>Grow with BANFF.</RedStop>
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
              Interested in bringing BANFF tyres to your business? Talk to our team about wholesale opportunities.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button href="/contact?type=wholesale#enquiry" variant="accent" arrow>
                Become a BANFF partner
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
