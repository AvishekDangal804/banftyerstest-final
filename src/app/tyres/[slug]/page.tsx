import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import Button from "@/components/Button";
import Container from "@/components/Container";
import FeatureBlock from "@/components/FeatureBlock";
import ProductCard from "@/components/ProductCard";
import ProductGallery from "@/components/ProductGallery";
import Section from "@/components/Section";
import SectionHeading, { Eyebrow } from "@/components/SectionHeading";
import SpecTable, { PendingData, SpecList } from "@/components/SpecTable";
import type { ProductSize } from "@/data/products";
import { site } from "@/data/site";
import {
  getProductBySlug,
  getRangeBySlug,
  getRelatedProducts,
  getTyres,
  productHref,
  rangeHref,
} from "@/lib/products";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getTyres().map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  const range = getRangeBySlug(product.range);
  return pageMetadata({
    title: product.name,
    description: `${product.name}${range ? ` — BANFF ${range.name} tyre` : ""}. ${product.summary}`,
    path: productHref(product),
    image: product.images.main,
  });
}

const sizeColumns: { key: keyof ProductSize & string; label: string; numeric?: boolean }[] = [
  { key: "size", label: "Size" },
  { key: "loadIndex", label: "Load index", numeric: true },
  { key: "speedRating", label: "Speed", numeric: true },
  { key: "plyRating", label: "PR / Load" },
  { key: "rim", label: "Std rim", numeric: true },
  { key: "sectionWidth", label: "Width mm", numeric: true },
  { key: "outerDiameter", label: "OD mm", numeric: true },
  { key: "maxLoadKg", label: "Max load kg", numeric: true },
  { key: "maxLoadLbs", label: "Max load lbs", numeric: true },
  { key: "maxPressureKpa", label: "Max kPa", numeric: true },
  { key: "maxPressurePsi", label: "Max psi", numeric: true },
  { key: "notes", label: "Notes" },
];

export default async function TyreDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const range = getRangeBySlug(product.range);
  const related = getRelatedProducts(product, 4);
  // Red studio shot first, then the original photo and any extra views.
  const gallery = [product.images.studio, product.images.main, ...(product.images.gallery ?? [])].filter(
    (img): img is NonNullable<typeof img> => Boolean(img),
  );
  const enquiryHref = `/contact?product=${encodeURIComponent(product.slug)}`;
  const pending = product.placeholder ? "pending" : "";

  const productJsonLd = product.placeholder
    ? null
    : {
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.name,
        brand: { "@type": "Brand", name: "BANFF" },
        category: range ? `${range.name} tyres` : "Tyres",
        description: product.summary,
        url: `${site.url}${productHref(product)}`,
        ...(product.images.main ? { image: `${site.url}${product.images.main.src}` } : {}),
      };

  return (
    <>
      {/* Product showcase */}
      <section className="bg-stone-50 pb-section-mobile pt-[calc(var(--spacing-header)+1.5rem)] md:pb-section-tablet md:pt-[calc(var(--spacing-header)+2.5rem)] lg:pb-24">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Tyres", href: "/tyres" },
              ...(range ? [{ label: range.name, href: rangeHref(range) }] : []),
              { label: product.name, href: productHref(product) },
            ]}
          />
          <div className="mt-8 grid gap-10 lg:mt-10 lg:grid-cols-12 lg:gap-14">
            <div className="animate-fade-up lg:col-span-7">
              <div className="lg:sticky lg:top-[calc(var(--spacing-header)+1.5rem)]">
                <ProductGallery images={gallery} />
              </div>
            </div>

            <div className="flex flex-col gap-8 lg:col-span-5 lg:pt-4">
              <div className="animate-fade-up flex flex-col gap-5 [animation-delay:80ms]">
                {range && <Eyebrow>{range.name}</Eyebrow>}
                <h1 className="font-display font-extrabold uppercase leading-[0.92] tracking-[-0.005em] text-ink">
                  {/* Full model name, with "BANFF" on its own line so the model never breaks at its hyphen */}
                  <span className="block text-[1.6rem] tracking-[0.06em] text-stone-500 sm:text-[2rem]">
                    {product.name.startsWith("BANFF ") ? "BANFF" : ""}
                  </span>
                  <span className="block whitespace-nowrap text-[2.6rem] sm:text-6xl lg:text-[clamp(2.75rem,4.3vw,3.9rem)]">
                    {product.name.replace(/^BANFF\s+/, "")}
                  </span>
                </h1>
                <p className={`text-lg leading-relaxed text-stone-600 md:text-xl ${pending}`}>{product.summary}</p>
              </div>

              <dl className="animate-fade-up grid overflow-hidden rounded-2xl border border-stone-200 bg-white [animation-delay:140ms] sm:grid-cols-2">
                {[
                  { label: "Tyre category", value: range?.name ?? "—" },
                  { label: "Intended vehicles", value: product.vehicleTypes.join(", ") || "—" },
                  { label: "Application", value: product.application, wide: true },
                ].map((item, i) => (
                  <div
                    key={item.label}
                    className={`p-5 ${item.wide ? "border-t border-stone-200 sm:col-span-2" : ""} ${
                      i === 1 ? "border-t border-stone-200 sm:border-l sm:border-t-0" : ""
                    }`}
                  >
                    <dt className="font-body text-[12px] font-medium uppercase tracking-[0.14em] text-stone-500">{item.label}</dt>
                    <dd className="mt-1.5 text-ink">{item.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="animate-fade-up flex flex-wrap gap-3 [animation-delay:200ms]">
                <Button href={enquiryHref} variant="accent" arrow>
                  Enquire about this tyre
                </Button>
                <Button href="#sizes" variant="secondary">
                  Sizes &amp; specifications
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Overview + key features, side by side (no half-empty bands) */}
      <Section tone="white" aria-labelledby="overview-heading">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <SectionHeading id="overview-heading" eyebrow="Overview" heading={`About the ${product.name}.`} />
            {product.overview.map((p, i) => (
              <p
                key={p}
                data-reveal
                className={`${
                  i === 0
                    ? "font-display text-xl font-semibold leading-snug text-ink md:text-[1.4rem]"
                    : "text-base leading-relaxed text-stone-600"
                } ${pending}`}
              >
                {p}
              </p>
            ))}
          </div>
          <div className="lg:col-span-7">
            <h3 className="font-body text-[12px] font-medium uppercase tracking-[0.14em] text-stone-500">
              Key features
            </h3>
            {product.features.length > 0 ? (
              <div
                className={`mt-5 grid gap-x-8 gap-y-8 ${
                  product.features.length % 2 === 0 ? "sm:grid-cols-2" : ""
                }`}
              >
                {product.features.map((feature, i) => (
                  <FeatureBlock
                    key={feature.title}
                    index={i}
                    title={feature.title}
                    description={feature.description}
                    headingLevel="h4"
                  />
                ))}
              </div>
            ) : (
              <div className="mt-5">
                <PendingData>Key features pending verified product information.</PendingData>
              </div>
            )}
          </div>
        </div>
      </Section>

      {/* Sizes + specs (with the tread close-up alongside when one exists) */}
      <Section tone="stone" id="sizes" aria-labelledby="sizes-heading">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {product.images.tread && (
            <div className="flex min-w-0 flex-col gap-5 lg:col-span-4 lg:row-span-2">
              <h2 className="font-display text-[1.75rem] font-extrabold uppercase leading-none text-ink md:text-[2rem]">Tread pattern</h2>
              <div data-reveal className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-stone-100 sm:aspect-[16/9] lg:aspect-[3/4]">
                <Image
                  src={product.images.tread.src}
                  alt={product.images.tread.alt}
                  fill
                  sizes="(min-width: 1024px) 380px, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          )}

          <div className={`flex min-w-0 flex-col gap-5 ${product.images.tread ? "lg:col-span-8" : "lg:col-span-12"}`}>
            <h2 id="sizes-heading" className="font-display text-[1.75rem] font-extrabold uppercase leading-none text-ink md:text-[2rem]">
              Available sizes
            </h2>
            {product.sizes.length > 0 ? (
              <SpecTable caption={`${product.name} available sizes`} columns={sizeColumns} rows={product.sizes} />
            ) : (
              <PendingData>Contact us for the current size list.</PendingData>
            )}
            {product.sizes.length > 0 && (
              <p className="text-sm text-stone-500">
                Load index and max load show single/dual figures where two are listed. Max pressure is the maximum
                inflation pressure, not a recommended running pressure.
              </p>
            )}
            <p className="text-sm text-stone-600">
              Need a size that isn&apos;t listed?{" "}
              <a href={enquiryHref} className="font-semibold text-ink underline decoration-banff-red decoration-2 underline-offset-4 hover:text-banff-red">
                Send us an enquiry
              </a>
              .
            </p>
          </div>

          <div
            className={`flex min-w-0 flex-col gap-5 ${product.images.tread ? "lg:col-span-8 lg:col-start-5" : "lg:col-span-7"}`}
          >
            <h2 className="font-display text-[1.75rem] font-extrabold uppercase leading-none text-ink md:text-[2rem]">Technical specifications</h2>
            {product.specs.length > 0 ? (
              <SpecList rows={product.specs} />
            ) : (
              <PendingData>Contact us for full technical specifications.</PendingData>
            )}
          </div>
        </div>
      </Section>

      {/* Related */}
      {related.length > 0 && (
        <Section tone="white" aria-labelledby="related-heading">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading id="related-heading" eyebrow="Keep exploring" heading="More BANFF tyres." />
            <Button href="/tyres" variant="link" className="shrink-0">
              View all tyres
            </Button>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {related.map((p, i) => (
              <ProductCard key={p.slug} index={i} product={p} rangeName={getRangeBySlug(p.range)?.name} />
            ))}
          </div>
        </Section>
      )}

      {productJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />
      )}
    </>
  );
}
