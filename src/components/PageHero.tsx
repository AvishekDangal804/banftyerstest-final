import Image from "next/image";
import { ReactNode } from "react";
import { RedStop } from "./SectionHeading";

type PageHeroProps = {
  /** No longer shown; still accepted from pages not yet redesigned. */
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  image?: {
    src: string;
    alt: string;
    position?: string;
    /** Kept for compatibility; images always show at full strength. */ full?: boolean;
  };
  /** Taller photo box, for portrait photos that must not be cut. */
  tall?: boolean;
  children?: ReactNode;
  /** Content rendered above the eyebrow, e.g. breadcrumbs. */
  top?: ReactNode;
  /** Shorter header for utility pages (e.g. Contact) so content shows sooner. */
  compact?: boolean;
};

/**
 * Shared hero for inner pages: warm stone band with large display type on
 * the left and, when an image is given, a photograph that runs to the right
 * edge of the screen.
 */
export default function PageHero({
  title,
  description,
  image,
  children,
  top,
  compact = false,
  tall = false,
}: PageHeroProps) {
  return (
    <section className="bg-stone-50 pt-header">
      <div className={`mx-auto max-w-[1920px] ${image ? "lg:grid lg:grid-cols-2" : ""}`}>
        <div
          className={`flex flex-col justify-center px-5 sm:px-8 lg:pl-[max(3rem,calc((min(100vw,1920px)-1320px)/2+3rem))] lg:pr-12 ${
            compact ? "py-8 md:py-10" : "py-8 md:py-12"
          }`}
        >
          {top && <div className="mb-6">{top}</div>}
          <h1
            className={`max-w-4xl font-display text-[2.625rem] font-extrabold uppercase leading-[0.95] tracking-[-0.005em] text-ink text-balance sm:text-[3.25rem] ${
              compact ? "lg:text-[3.5rem]" : "lg:text-[3.75rem] xl:text-[4.25rem]"
            }`}
          >
            {typeof title === "string" ? <RedStop>{title}</RedStop> : title}
          </h1>
          {description && (
            <p className="mt-4 max-w-xl text-base leading-relaxed text-stone-600 text-pretty md:text-lg">
              {description}
            </p>
          )}
          {children && <div className="mt-6">{children}</div>}
        </div>

        {image && (
          <div className="relative overflow-hidden bg-stone-200">
            <div aria-hidden className={tall ? "aspect-[6/5]" : "aspect-[16/10]"} />
            <Image
              src={image.src}
              alt={image.alt}
              fill
              preload
              sizes="(min-width: 1920px) 960px, (min-width: 1024px) 50vw, 100vw"
              className="object-cover"
              style={{ objectPosition: image.position ?? "60% 50%" }}
            />
          </div>
        )}
      </div>
    </section>
  );
}
