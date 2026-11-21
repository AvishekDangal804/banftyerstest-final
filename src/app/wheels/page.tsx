import type { Metadata } from "next";
import Container from "@/components/Container";
import Button from "@/components/Button";

export const metadata: Metadata = {
  title: "BANFF Wheels | BANFF Tyres",
  description: "BANFF Wheels — coming soon.",
};

export default function WheelsPage() {
  return (
    <section className="flex min-h-[70vh] items-center bg-navy-900 pt-32">
      <Container>
        <div className="flex max-w-2xl flex-col gap-6">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-green">
            BANFF Wheels
          </span>
          <h1 className="font-heading text-4xl font-bold text-white md:text-5xl">
            Coming soon
          </h1>
          <p className="text-white/70">
            BANFF Wheels is in development. Details on the range will be published
            here once available.
          </p>
          <Button href="/tyres" variant="primary" className="self-start">
            Explore BANFF Tyres
          </Button>
        </div>
      </Container>
    </section>
  );
}
