import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import Button from "@/components/Button";
import Container from "@/components/Container";
import ProductCard from "@/components/ProductCard";
import ProductGallery from "@/components/ProductGallery";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import SizeTable from "@/components/SizeTable";
import { PendingData } from "@/components/SpecTable";
import { site } from "@/data/site";
import { getProductBySlug, getRangeBySlug, getRelatedProducts, getTyres, productHref, rangeHref } from "@/lib/products";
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
  const shortName = product.name.replace(/^BANFF\s+/, "");
  const facts = [
    { label: "Range", value: range?.name },
    { label: "Vehicles", value: product.vehicleTypes.join(", ") },
    ...product.specs,
  ].filter((f) => f.value);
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
      {/* The tyre: photo to the edge of the screen, every fact beside it */}
      <section className="bg-stone-50 pt-header">
        <div className="mx-auto max-w-[1920px] lg:grid lg:grid-cols-2">
          <ProductGallery images={gallery} />
          <div className="flex flex-col justify-center px-5 py-7 sm:px-8 md:py-10 lg:pl-12 lg:pr-[max(3rem,calc((min(100vw,1920px)-1320px)/2+3rem))]">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Tyres", href: "/tyres" },
                ...(range ? [{ label: range.name, href: rangeHref(range) }] : []),
                { label: product.name, href: productHref(product) },
              ]}
            />
            <h1 className="mt-4 font-display text-[2.875rem] font-extrabold uppercase leading-[0.95] tracking-[-0.005em] text-ink sm:text-[3.75rem] xl:text-[4.5rem]">
              <span className="sr-only">BANFF </span>
              {shortName}
            </h1>
            {product.overview.map((p) => (
              <p key={p} className={`mt-3 max-w-xl text-base leading-relaxed text-stone-600 md:text-lg ${pending}`}>
                {p}
              </p>
            ))}
            <dl className="mt-6 grid grid-cols-2 gap-x-6">
              {facts.map((f) => (
                <div key={f.label} className="border-t border-stone-300 py-2.5">
                  <dt className="text-[13px] text-stone-600">{f.label}</dt>
                  <dd className="mt-0.5 text-[15px] font-semibold leading-snug text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button href={enquiryHref} variant="accent" size="lg" arrow>
                Enquire about this tyre
              </Button>
              <Button href="#sizes" variant="secondary" size="lg">
                View sizes
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Key features */}
      <section aria-labelledby="features-heading" className="bg-charcoal-900 py-10 text-white md:py-12 lg:py-14">
        <Container className="grid gap-5 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <SectionHeading id="features-heading" heading="Key features." surface="dark" />
          </div>
          <div className="lg:col-span-8">
            {product.features.length > 0 ? (
              <dl className="border-b border-white/20">
                {product.features.map((feature) => (
                  <div
                    key={feature.title}
                    className="grid gap-x-8 gap-y-1 border-t border-white/20 py-4 md:grid-cols-[2fr_3fr]"
                  >
                    <dt className="font-display text-[22px] font-bold leading-tight lg:text-2xl lg:leading-tight">
                      {feature.title}
                    </dt>
                    <dd className="text-base leading-relaxed text-white/85">{feature.description}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <PendingData>Key features pending verified product information.</PendingData>
            )}
          </div>
        </Container>
      </section>

      {/* Sizes */}
      <Section tone="white" id="sizes" aria-labelledby="sizes-heading">
        <div className="mb-6 grid gap-x-12 gap-y-3 lg:grid-cols-2 lg:items-end">
          <SectionHeading id="sizes-heading" heading={`${shortName} sizes.`} />
          {product.sizes.length > 0 && (
            <p className="text-base leading-relaxed text-stone-600">
              Choose a size to enquire about it. Can&apos;t see yours?{" "}
              <a
                href={enquiryHref}
                className="font-semibold text-ink underline decoration-stone-400 underline-offset-4 hover:text-banff-red hover:decoration-banff-red"
              >
                Ask the BANFF team
              </a>
              .
            </p>
          )}
        </div>
        {product.sizes.length > 0 ? (
          <>
            <SizeTable name={product.name} slug={product.slug} sizes={product.sizes} />
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-stone-600">
              Load index and max load show single/dual figures where two are listed. Max pressure is the maximum
              inflation pressure, not a recommended running pressure.
            </p>
          </>
        ) : (
          <PendingData>Contact us for the current size list.</PendingData>
        )}
      </Section>

      {/* Related */}
      {related.length > 0 && (
        <Section tone="stone" aria-labelledby="related-heading">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <SectionHeading id="related-heading" heading="More BANFF tyres." />
            <Button href="/tyres" variant="link">
              View all tyres
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-4 lg:grid-cols-4 lg:gap-x-5">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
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
