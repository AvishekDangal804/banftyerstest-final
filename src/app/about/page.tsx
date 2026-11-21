import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "About BANFF | BANFF Tyres",
  description: "Learn about the BANFF tyre brand.",
};

export default function AboutPage() {
  return (
    <>
      <section className="flex min-h-[40vh] items-center bg-navy-900 pt-32">
        <Container>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-green">
            About BANFF
          </span>
          <h1 className="mt-4 font-heading text-4xl font-bold text-white md:text-5xl">
            [About page headline placeholder]
          </h1>
        </Container>
      </section>

      <section className="py-section-mobile md:py-section-tablet lg:py-section">
        <Container>
          <div className="grid gap-16 md:grid-cols-2">
            <SectionHeading
              eyebrow="Background"
              heading="[Company background placeholder]"
              description="[Placeholder — pending verified company history, founding story and manufacturing background.]"
            />
            <SectionHeading
              eyebrow="Mission & Values"
              heading="[Mission statement placeholder]"
              description="[Placeholder — pending verified mission statement and brand values.]"
            />
          </div>
        </Container>
      </section>
    </>
  );
}
