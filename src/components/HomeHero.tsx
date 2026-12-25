import Image from "next/image";
import Link from "next/link";
import type { HeroPhoto } from "@/data/home";
import { ArrowIcon } from "./Button";
import Container from "./Container";

type HomeHeroProps = {
  /** Headline lines. The last one ends with a red full stop. */
  headline: string[];
  lead: string;
  photo: HeroPhoto;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  ranges: { name: string; href: string; count: number }[];
};

/**
 * Homepage hero.
 * - Desktop: the photo fills the screen, with the headline in the open sky and
 *   the copy and buttons on the ground, clear of the vehicle and its tyres.
 * - Phones and tablets: the photo comes first, whole and uncropped, and the
 *   text sits below it, so the vehicle is never cut off or covered.
 * A strip of the four tyre ranges closes the first screen.
 */
export default function HomeHero({ headline, lead, photo, primaryCta, secondaryCta, ranges }: HomeHeroProps) {
  return (
    <>
      <section
        aria-labelledby="hero-heading"
        className="relative isolate bg-stone-50 pt-header lg:h-[min(56.25vw,calc(100svh-5.5rem))] lg:min-h-[36rem] lg:pt-0"
      >
        <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/9] lg:absolute lg:inset-0 lg:-z-10 lg:aspect-auto">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 640px) 100vw, 134vw"
            style={{ "--pos": photo.position, "--pos-phone": photo.phonePosition } as React.CSSProperties}
            className="object-cover object-[var(--pos-phone)] sm:object-[var(--pos)]"
          />
          {/* Darkens only the bottom-left corner, so the copy reads clearly and the photo stays bright. */}
          <div
            aria-hidden
            className="absolute inset-0 hidden bg-[radial-gradient(62%_70%_at_0%_100%,rgba(20,12,8,0.9),rgba(20,12,8,0.68)_38%,rgba(20,12,8,0.24)_70%,transparent)] lg:block"
          />
        </div>

        <Container className="flex flex-col pb-8 pt-6 sm:pb-10 sm:pt-8 md:grid md:grid-cols-[auto_1fr] md:items-end md:gap-9 lg:flex lg:h-full lg:items-start lg:justify-between lg:gap-0 lg:pb-10 lg:pt-[calc(var(--spacing-header)+1.25rem)]">
          <h1
            id="hero-heading"
            className="font-display text-[2.875rem] font-extrabold uppercase leading-[0.95] tracking-[-0.005em] text-ink sm:text-[3.25rem] lg:text-[3.75rem] xl:text-[4.5rem] 2xl:text-[4.75rem]"
          >
            {headline.map((line, i) => (
              <span key={line} className="block">
                {line}
                {i === headline.length - 1 ? <span className="text-banff-red">.</span> : " "}
              </span>
            ))}
          </h1>
          <div className="mt-4 md:mt-0 lg:max-w-[360px] lg:text-white xl:max-w-[420px]">
            <p className="max-w-md text-base leading-relaxed text-stone-600 lg:text-[17px] lg:leading-normal lg:text-white xl:text-lg xl:leading-normal">
              {lead}
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:flex-nowrap">
              <Link
                href={primaryCta.href}
                className="group inline-flex h-[52px] items-center justify-between gap-3 rounded-btn bg-banff-red px-5 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-banff-red-dark sm:justify-center"
              >
                {primaryCta.label}
                <ArrowIcon />
              </Link>
              <Link
                href={secondaryCta.href}
                className="inline-flex h-[52px] items-center rounded-btn border-[1.5px] border-charcoal-900 px-5 text-[15px] font-semibold text-ink transition-colors duration-200 hover:bg-charcoal-900 hover:text-white lg:border-white/80 lg:text-white lg:hover:border-white lg:hover:bg-white lg:hover:text-ink"
              >
                {secondaryCta.label}
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* The four ranges, straight below the photo */}
      <nav aria-label="Tyre ranges" className="bg-charcoal-900 text-white">
        <ul className="mx-auto grid w-full max-w-content grid-cols-2 lg:grid-cols-4 lg:px-12">
          {ranges.map((range, i) => (
            <li
              key={range.href}
              className={`border-white/12 ${i % 2 === 1 ? "border-l" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""} ${i > 0 ? "lg:border-l" : ""}`}
            >
              <Link
                href={range.href}
                className={`group flex h-full items-start justify-between gap-3 px-5 py-[18px] transition-colors duration-200 hover:bg-charcoal-800 sm:px-8 lg:px-5 lg:py-5 ${i === 0 ? "lg:-ml-5" : ""}`}
              >
                <span className="flex flex-col gap-0.5">
                  <span className="font-display text-[19px] font-bold uppercase leading-[1.15] xl:whitespace-nowrap xl:text-[20px]">
                    {range.name}
                  </span>
                  <span className="text-sm text-white/70">
                    {range.count} {range.count === 1 ? "model" : "models"}
                  </span>
                </span>
                <ArrowIcon className="mt-1 hidden text-white/60 group-hover:text-white lg:block" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
