import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import Button from "@/components/Button";
import { getAllProducts, getProductBySlug } from "@/lib/products";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllProducts().map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Tyre not found | BANFF Tyres" };
  return {
    title: `${product.name} | BANFF Tyres`,
    description: product.description,
  };
}

export default async function TyreDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const specRows = [
    { label: "Section Width", value: product.specs.sectionWidth },
    { label: "Aspect Ratio", value: product.specs.aspectRatio },
    { label: "Rim Diameter", value: product.specs.rimDiameter },
    { label: "Load Index", value: product.specs.loadIndex },
    { label: "Speed Index", value: product.specs.speedIndex },
  ];

  return (
    <>
      <section className="flex min-h-[45vh] items-center bg-navy-900 pt-32">
        <Container>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-green">
            {product.tagline}
          </span>
          <h1 className="mt-4 font-heading text-4xl font-bold text-white md:text-5xl">
            {product.name}
          </h1>
          <p className="mt-4 max-w-xl text-white/70">{product.description}</p>
        </Container>
      </section>

      <section className="py-section-mobile md:py-section-tablet lg:py-section">
        <Container>
          <div className="grid gap-16 lg:grid-cols-[1.2fr_1fr]">
            <div className="flex flex-col gap-10">
              <div>
                <h2 className="font-heading text-xl font-bold text-ink">
                  Key features
                </h2>
                <ul className="mt-4 flex flex-col gap-2">
                  {product.features.map((feature) => (
                    <li key={feature} className="text-sm text-grey-600">
                      • {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-heading text-xl font-bold text-ink">
                  Intended application
                </h2>
                <p className="mt-2 text-sm text-grey-600">{product.application}</p>
              </div>

              <div>
                <h2 className="font-heading text-xl font-bold text-ink">
                  Available sizes
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <span
                      key={size}
                      className="rounded-md border border-black/10 bg-grey-100 px-3 py-1.5 text-sm text-ink"
                    >
                      {size}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <h2 className="font-heading text-xl font-bold text-ink">
                Technical specifications
              </h2>
              <table className="w-full border-collapse text-sm">
                <tbody>
                  {specRows.map((row) => (
                    <tr key={row.label} className="border-b border-black/10">
                      <td className="py-3 text-grey-600">{row.label}</td>
                      <td className="py-3 text-right font-semibold tabular-nums text-ink">
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <Button href="/contact" variant="primary" className="mt-4 self-start">
                Enquire about this tyre
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
