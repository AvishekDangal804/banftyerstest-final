import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import Section from "@/components/Section";
import HelpTile from "@/components/HelpTile";
import ProductCard from "@/components/ProductCard";
import RangeMosaic from "@/components/RangeMosaic";
import SectionHeading from "@/components/SectionHeading";
import { getProductsInRange, getRangeBySlug, getRanges, rangeHref } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ range: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getRanges("tyre").map((r) => ({ range: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { range: slug } = await params;
  const range = getRangeBySlug(slug);
  if (!range) return {};
  return pageMetadata({
    title: `${range.name} Tyres`,
    description: `Explore BANFF ${range.name} tyres: models, intended applications and specifications.`,
    path: rangeHref(range),
    image: range.image,
  });
}

export default async function RangePage({ params }: Props) {
  const { range: slug } = await params;
  const range = getRangeBySlug(slug);
  if (!range) notFound();

  const models = getProductsInRange(range.slug);
  const otherRanges = getRanges("tyre").filter((r) => r.slug !== range.slug);

  return (
    <>
      <PageHero
        top={
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Tyres", href: "/tyres" },
              { label: range.name, href: rangeHref(range) },
            ]}
          />
        }
        title={range.name}
        description={<span className={range.confirmed ? "" : "pending"}>{range.intro}</span>}
        image={{ src: range.image.src, alt: range.image.alt, position: "50% 36%" }}
        tall
      >
        <dl className="mt-2 flex flex-wrap gap-x-10 gap-y-4 border-t border-stone-300 pt-6">
          <div>
            <dt className="text-[13px] text-stone-600">Models</dt>
            <dd className="mt-1 font-display text-4xl font-bold leading-none text-ink">{models.length}</dd>
          </div>
          <div>
            <dt className="text-[13px] text-stone-600">Vehicle types</dt>
            <dd className="mt-1.5 font-display text-2xl font-bold leading-tight text-ink md:text-[1.75rem]">
              {range.vehicleTypes.join(" · ")}
            </dd>
          </div>
        </dl>
      </PageHero>

      <Section tone="white" aria-labelledby="models-heading">
        <SectionHeading id="models-heading" heading="Models in this range." />
        {models.length > 0 ? (
          <div className="mt-7 grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-3 sm:gap-x-4 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-9">
            {models.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
            {models.length % 4 !== 0 && <HelpTile />}
          </div>
        ) : (
          <p className="mt-8 text-stone-600">Models in this range will be published soon.</p>
        )}
      </Section>

      {otherRanges.length > 0 && (
        <Section tone="stone" aria-labelledby="other-ranges-heading">
          <SectionHeading id="other-ranges-heading" heading="Other BANFF tyre ranges." />
          <div className="mt-7">
            <RangeMosaic
              ranges={otherRanges.map((r) => ({
                slug: r.slug,
                name: r.name,
                href: rangeHref(r),
                summary: r.summary,
                count: getProductsInRange(r.slug).length,
                image: r.image,
              }))}
            />
          </div>
        </Section>
      )}
    </>
  );
}
