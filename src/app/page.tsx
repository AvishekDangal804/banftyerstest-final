import Hero from "@/components/Hero";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import CategoryCard from "@/components/CategoryCard";
import FeatureBlock from "@/components/FeatureBlock";
import ProductCard from "@/components/ProductCard";
import CTASection from "@/components/CTASection";
import { getAllProducts } from "@/lib/products";

const CATEGORIES = [
  {
    title: "Passenger & SUV",
    description: "[Placeholder — real range breakdown pending]",
    href: "/tyres",
  },
  {
    title: "Light Commercial",
    description: "[Placeholder — real range breakdown pending]",
    href: "/tyres",
  },
  {
    title: "4x4 & All-Terrain",
    description: "[Placeholder — real range breakdown pending]",
    href: "/tyres",
  },
];

const VALUES = [
  {
    title: "[Value 1 — placeholder]",
    description: "[Supporting copy pending verified brand information]",
  },
  {
    title: "[Value 2 — placeholder]",
    description: "[Supporting copy pending verified brand information]",
  },
  {
    title: "[Value 3 — placeholder]",
    description: "[Supporting copy pending verified brand information]",
  },
];

export default function Home() {
  const featuredProducts = getAllProducts().slice(0, 3);

  return (
    <>
      <Hero
        eyebrow="BANFF Tyres"
        title="[Hero headline placeholder — awaiting approved brand copy]"
        description="[Supporting hero copy placeholder — awaiting approved brand copy]"
        primaryCta={{ label: "Explore Tyres", href: "/tyres" }}
        secondaryCta={{ label: "About BANFF", href: "/about" }}
        backgroundImage="/images/hero-fleet.jpg"
        backgroundAlt="Four 4x4 vehicles in BANFF livery fitted with BANFF tyres"
      />

      {/* Brand intro — light */}
      <section className="py-section-mobile md:py-section-tablet lg:py-section">
        <Container>
          <SectionHeading
            eyebrow="About BANFF"
            heading="[Brand introduction placeholder]"
            description="[Placeholder paragraph introducing BANFF's positioning — pending verified brand copy.]"
          />
        </Container>
      </section>

      {/* Featured ranges — light */}
      <section className="bg-grey-100 py-section-mobile md:py-section-tablet lg:py-section">
        <Container>
          <SectionHeading
            eyebrow="Tyre Ranges"
            heading="Featured ranges"
            description="[Placeholder — final category set pending confirmed BANFF range.]"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {CATEGORIES.map((category) => (
              <CategoryCard key={category.title} {...category} />
            ))}
          </div>
        </Container>
      </section>

      {/* Brand storytelling — dark */}
      <section className="bg-navy-900 py-section-mobile md:py-section-tablet lg:py-section">
        <Container>
          <SectionHeading
            surface="dark"
            eyebrow="Our Story"
            heading="[Brand storytelling headline placeholder]"
            description="[Placeholder narrative — pending verified company background and manufacturing story.]"
          />
        </Container>
      </section>

      {/* Product showcase — dark section, light cards */}
      <section className="bg-navy-900 py-section-mobile md:py-section-tablet lg:py-section">
        <Container>
          <SectionHeading
            surface="dark"
            eyebrow="Product Showcase"
            heading="Flagship models"
            description="[Placeholder — populated once real BANFF tyre models are supplied.]"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.slug}
                slug={product.slug}
                name={product.name}
                tagline={product.tagline}
                features={product.features}
                image={product.image}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* Brand values — light */}
      <section className="py-section-mobile md:py-section-tablet lg:py-section">
        <Container>
          <SectionHeading
            eyebrow="Why BANFF"
            heading="Built on quality and precision"
            description="[Placeholder — pending verified claims about manufacturing, testing or quality standards.]"
          />
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {VALUES.map((value) => (
              <FeatureBlock key={value.title} {...value} />
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        eyebrow="Get in touch"
        title="Have a question about BANFF tyres?"
        description="Reach out to our team for product information and general enquiries."
        cta={{ label: "Contact Us", href: "/contact" }}
      />
    </>
  );
}
