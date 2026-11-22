import Image from "next/image";
import Button from "./Button";
import Container from "./Container";
import { Eyebrow } from "./SectionHeading";

type CTASectionProps = {
  eyebrow: string;
  title: string;
  description: string;
  cta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  image?: { src: string; alt: string };
};

/** Full-bleed enquiry band with optional cinematic background. */
export default function CTASection({ eyebrow, title, description, cta, secondaryCta, image }: CTASectionProps) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-900 py-section-mobile md:py-section-tablet">
      {image && (
        <>
          <Image src={image.src} alt="" fill sizes="100vw" className="-z-10 object-cover object-[70%_50%] opacity-40" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-900 via-navy-900/90 to-navy-900/40" />
        </>
      )}
      <Container>
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="flex max-w-2xl flex-col gap-5">
            <Eyebrow surface="dark">{eyebrow}</Eyebrow>
            <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-white text-balance md:text-4xl lg:text-5xl">
              {title}
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-white/70 md:text-lg">{description}</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Button href={cta.href}>{cta.label}</Button>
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
