import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import ContactForm from "@/components/ContactForm";
import { site } from "@/data/site";
import { getTyres } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Contact BANFF Tyres with a product or general enquiry.",
  path: "/contact",
});

export default function ContactPage() {
  const products = getTyres().map((p) => ({ slug: p.slug, name: p.name }));
  const { email, phone, address, hours } = site.contact;
  const details = [
    { label: "Email", value: email, href: email ? `mailto:${email}` : undefined },
    { label: "Phone", value: phone, href: phone ? `tel:${phone.replace(/\s+/g, "")}` : undefined },
    { label: "Address", value: address },
    { label: "Hours", value: hours },
  ].filter((d) => d.value);

  return (
    <>
      <PageHero
        compact
        eyebrow="Contact"
        title="Get in touch."
        description="Have a question about a BANFF tyre or the brand? Send us an enquiry using the form below."
      />

      <Section tone="white" aria-labelledby="enquiry-heading" className="!pt-12 md:!pt-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <aside className="flex flex-col gap-5 lg:col-span-4">
            <div data-reveal className="rounded-[1.5rem] bg-stone-100 p-7 md:p-8">
              <h2 className="font-display text-2xl font-bold text-ink">Contact details</h2>
              {details.length > 0 ? (
                <dl className="mt-6 flex flex-col divide-y divide-stone-300/70">
                  {details.map((d) => (
                    <div key={d.label} className="py-4 first:pt-0 last:pb-0">
                      <dt className="font-display text-[12px] font-semibold uppercase tracking-[0.16em] text-stone-500">{d.label}</dt>
                      <dd className="mt-1 whitespace-pre-line text-[15px] text-ink">
                        {d.href ? (
                          <a href={d.href} className="font-semibold transition-colors hover:text-banff-red">
                            {d.value}
                          </a>
                        ) : (
                          d.value
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p className="mt-4 text-sm leading-relaxed text-stone-600">
                  Use the enquiry form and the BANFF team will get back to you.
                </p>
              )}
            </div>
            <div data-reveal className="rounded-[1.5rem] border border-stone-200 p-7 md:p-8">
              <span aria-hidden className="block h-[3px] w-8 bg-banff-red" />
              <h2 className="mt-5 font-display text-xl font-bold text-ink">Product enquiries</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-stone-600">
                Include your vehicle make and model and your current tyre size so we can help with the right BANFF
                tyre.
              </p>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <div data-reveal className="rounded-[1.75rem] border border-stone-200 bg-white p-6 shadow-[var(--shadow-card)] sm:p-8 md:p-10">
              <h2 id="enquiry-heading" className="font-display text-3xl font-bold tracking-[-0.01em] text-ink md:text-4xl">
                Send an enquiry<span className="text-banff-red">.</span>
              </h2>
              <p className="mt-2 text-sm text-stone-500">Fields marked optional can be left blank.</p>
              <div className="mt-8">
                <Suspense fallback={<div className="h-[520px]" aria-hidden />}>
                  <ContactForm products={products} />
                </Suspense>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
