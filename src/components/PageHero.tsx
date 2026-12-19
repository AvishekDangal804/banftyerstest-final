import Image from "next/image";
import { ReactNode } from "react";
import Container from "./Container";
import { Eyebrow, RedStop } from "./SectionHeading";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  image?: { src: string; alt: string; position?: string; /** Kept for compatibility; images always show at full strength. */ full?: boolean };
  children?: ReactNode;
  /** Content rendered above the eyebrow, e.g. breadcrumbs. */
  top?: ReactNode;
  /** Shorter header for utility pages (e.g. Contact) so content shows sooner. */
  compact?: boolean;
};

/**
 * Shared hero for inner pages: warm stone band with large display type on
 * the left and, when an image is given, a framed photograph on the right.
 */
export default function PageHero({ eyebrow, title, description, image, children, top, compact = false }: PageHeroProps) {
  return (
    <section
      className={`relative isolate overflow-hidden bg-stone-50 ${
        compact
          ? "pb-10 pt-[calc(var(--spacing-header)+1.75rem)] md:pb-12 md:pt-[calc(var(--spacing-header)+2.5rem)]"
          : "pb-12 pt-[calc(var(--spacing-header)+1.75rem)] md:pb-14 md:pt-[calc(var(--spacing-header)+2.5rem)]"
      }`}
    >
      <Container>
        {top && <div className="mb-8 md:mb-10">{top}</div>}
        <div className={`grid items-center gap-10 ${image ? "lg:grid-cols-12 lg:gap-14" : ""}`}>
          <div className={`flex flex-col gap-6 ${image ? "lg:col-span-6" : "max-w-4xl"}`}>
            <div className="animate-fade-up">
              <Eyebrow>{eyebrow}</Eyebrow>
            </div>
            <h1
              className={`animate-fade-up font-display font-extrabold uppercase leading-[0.92] tracking-[-0.01em] text-ink text-balance [animation-delay:60ms] ${
                compact ? "text-[2.5rem] sm:text-[3.25rem] lg:text-[4rem]" : "text-[2.625rem] sm:text-[3.5rem] lg:text-[4.5rem]"
              }`}
            >
              {typeof title === "string" ? <RedStop>{title}</RedStop> : title}
            </h1>
            {description && (
              <p className="animate-fade-up max-w-2xl text-base leading-relaxed text-stone-600 text-pretty [animation-delay:120ms] md:text-lg">
                {description}
              </p>
            )}
            {children && <div className="animate-fade-up [animation-delay:180ms]">{children}</div>}
          </div>

          {image && (
            <div className="lg:col-span-6">
              <div className="animate-fade-up relative aspect-[16/10] overflow-hidden rounded-[1.5rem] bg-charcoal-900 shadow-[var(--shadow-lift)] [animation-delay:120ms] lg:aspect-[4/3]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  preload
                  sizes="(min-width: 1320px) 620px, (min-width: 1024px) 48vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: image.position ?? "60% 50%" }}
                />
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
