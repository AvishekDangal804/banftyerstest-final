import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Button from "@/components/Button";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";
import { getAllProducts } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "BANFF Wheels",
  description: "BANFF Wheels is in development. Details on the range will be published here once available.",
  path: "/wheels",
});

/**
 * Wheels use the same product data structure as tyres (kind: "wheel").
 * While there are none, this page shows a coming-soon state; once wheel
 * products are added to `src/data/products.ts` they are listed here.
 */
export default function WheelsPage() {
  const wheels = getAllProducts("wheel");

  return (
    <>
      <PageHero
        eyebrow="BANFF Wheels"
        title={wheels.length ? "BANFF Wheels." : "Coming soon."}
        description="BANFF Wheels is in development. Details on the range will be published here once available."
        image={{ src: "/images/wheels/wheel-studio.jpg", alt: "Gunmetal ten-spoke alloy wheel on a dark studio floor with a red rim light", position: "51% 50%" }}
      >
        <div className="mt-4 flex flex-wrap gap-3">
          <Button href="/tyres" arrow>
            Explore BANFF tyres
          </Button>
          <Button href="/contact" variant="secondary">
            Register interest
          </Button>
        </div>
      </PageHero>

      {wheels.length > 0 && (
        <Section tone="white" aria-labelledby="wheels-heading">
          <SectionHeading id="wheels-heading" eyebrow="The range" heading="BANFF wheels." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-6">
            {wheels.map((wheel, i) => (
              <ProductCard key={wheel.slug} index={i} product={wheel} />
            ))}
          </div>
        </Section>
      )}
    </>
  );
}
