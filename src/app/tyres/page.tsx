import type { Metadata } from "next";
import Container from "@/components/Container";
import ProductCard from "@/components/ProductCard";
import { getAllProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "Tyres | BANFF Tyres",
  description: "Explore the BANFF tyre range.",
};

export default function TyresPage() {
  const tyres = getAllProducts().filter((product) => product.category === "tyre");

  return (
    <>
      <section className="flex min-h-[35vh] items-center bg-navy-900 pt-32">
        <Container>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-green">
            Tyres
          </span>
          <h1 className="mt-4 font-heading text-4xl font-bold text-white md:text-5xl">
            The BANFF tyre range
          </h1>
        </Container>
      </section>

      <section className="py-section-mobile md:py-section-tablet lg:py-section">
        <Container>
          <div className="grid gap-6 md:grid-cols-3">
            {tyres.map((tyre) => (
              <ProductCard
                key={tyre.slug}
                slug={tyre.slug}
                name={tyre.name}
                tagline={tyre.tagline}
                features={tyre.features}
                image={tyre.image}
              />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
