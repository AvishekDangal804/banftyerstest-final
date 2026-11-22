import Image from "next/image";
import Button from "./Button";
import Container from "./Container";

type HeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  backgroundImage?: string;
  backgroundAlt?: string;
};

export default function Hero({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
  backgroundImage,
  backgroundAlt = "",
}: HeroProps) {
  return (
    <section className="relative flex min-h-[85vh] items-center overflow-hidden bg-navy-900 pt-32">
      {backgroundImage ? (
        <>
          <Image
            src={backgroundImage}
            alt={backgroundAlt}
            fill
            preload
            sizes="100vw"
            className="object-cover object-[70%_center]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/75 to-navy-900/0" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-900/70 via-transparent to-navy-900/40" />
        </>
      ) : (
        <div
          aria-hidden
          className="absolute -right-1/4 top-1/3 h-[2px] w-[150%] -rotate-6 bg-brand-swoosh opacity-40"
        />
      )}

      <Container className="relative z-10">
        <div className="flex max-w-3xl flex-col gap-6">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-green">
            {eyebrow}
          </span>
          <h1 className="font-heading text-4xl font-bold leading-tight text-white md:text-6xl">
            {title}
          </h1>
          <p className="max-w-xl text-base text-white/70 md:text-lg">
            {description}
          </p>
          <div className="mt-2 flex flex-wrap gap-4">
            <Button href={primaryCta.href} variant="primary">
              {primaryCta.label}
            </Button>
            {secondaryCta && (
              <Button href={secondaryCta.href} variant="secondary" surface="dark">
                {secondaryCta.label}
              </Button>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
