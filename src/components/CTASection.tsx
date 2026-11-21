import Button from "./Button";
import Container from "./Container";

type CTASectionProps = {
  eyebrow: string;
  title: string;
  description: string;
  cta: { label: string; href: string };
};

export default function CTASection({ eyebrow, title, description, cta }: CTASectionProps) {
  return (
    <section className="bg-navy-900 py-section-mobile md:py-section-tablet lg:py-section">
      <Container>
        <div className="flex flex-col items-center gap-6 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-green">
            {eyebrow}
          </span>
          <h2 className="font-heading text-3xl font-bold text-white md:text-4xl">
            {title}
          </h2>
          <p className="max-w-xl text-base text-white/70">{description}</p>
          <Button href={cta.href} variant="primary">
            {cta.label}
          </Button>
        </div>
      </Container>
    </section>
  );
}
