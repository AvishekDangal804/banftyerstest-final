import Link from "next/link";
import type { HeroMedia } from "@/data/home";
import { ArrowIcon } from "./Button";
import Container from "./Container";
import HeroBackground from "./HeroBackground";
import TyreFinder, { type FinderRange } from "./TyreFinder";

type HomeHeroProps = {
  eyebrow: string;
  /** Headline lines; each ends with a red full stop. */
  headline: string[];
  subheadline: string;
  lead: string;
  media: HeroMedia;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  finder: FinderRange[];
};

/**
 * Homepage hero. Three independent layers, so the background can change
 * from an image to a video without touching the copy:
 *   1. HeroBackground: image or video, plus the dark readability gradient
 *   2. Copy: eyebrow, headline, subheadline, lead and the two actions
 *   3. TyreFinder: docked across the bottom edge, overlapping the next section
 */
export default function HomeHero({
  eyebrow,
  headline,
  subheadline,
  lead,
  media,
  primaryCta,
  secondaryCta,
  finder,
}: HomeHeroProps) {
  return (
    <>
      <section
        aria-labelledby="hero-heading"
        className="relative isolate flex min-h-[640px] flex-col justify-end bg-black pt-header text-white sm:min-h-[720px] lg:h-[min(56.4vw,100svh)] lg:min-h-[700px]"
      >
        <HeroBackground media={media} />

        <Container className="pb-36 pt-20 sm:pb-44 lg:pb-44">
          <div className="max-w-[920px]">
            <p className="animate-fade-up flex items-center gap-3 font-display text-[13px] font-semibold uppercase tracking-[0.22em] text-white/80">
              <span aria-hidden className="h-[3px] w-7 bg-banff-red" />
              {eyebrow}
            </p>
            <h1
              id="hero-heading"
              className="animate-fade-up mt-5 font-display text-[3rem] font-extrabold uppercase leading-[0.88] tracking-[-0.01em] [animation-delay:80ms] [text-shadow:0_2px_30px_rgba(0,0,0,0.35)] sm:text-[4.25rem] lg:text-[4.85rem] xl:text-[5.35rem]"
            >
              {headline.map((line) => (
                <span key={line} className="block">
                  {line}
                  <span className="text-banff-red">.</span>
                </span>
              ))}
            </h1>
            <p className="animate-fade-up mt-5 font-display text-2xl font-bold [animation-delay:160ms] sm:text-[2rem]">
              {subheadline}
            </p>
            <span aria-hidden className="animate-fade-up mt-4 block h-1 w-16 bg-banff-red [animation-delay:200ms]" />
            <p className="animate-fade-up mt-5 max-w-xl text-base leading-relaxed text-white/75 [animation-delay:240ms] sm:text-lg">
              {lead}
            </p>
            <div className="animate-fade-up mt-8 flex flex-wrap gap-3 [animation-delay:300ms]">
              <Link
                href={primaryCta.href}
                className="group inline-flex h-14 items-center gap-2.5 rounded-full bg-banff-red px-7 font-display text-base font-bold uppercase tracking-[0.08em] text-white shadow-[0_12px_28px_-12px_rgba(215,25,32,0.9)] transition-colors duration-300 hover:bg-banff-red-dark"
              >
                {primaryCta.label}
                <ArrowIcon />
              </Link>
              <Link
                href={secondaryCta.href}
                className="inline-flex h-14 items-center rounded-full border-[1.5px] border-white/55 bg-white/5 px-7 font-display text-base font-bold uppercase tracking-[0.08em] text-white backdrop-blur-sm transition-colors duration-300 hover:border-white hover:bg-white hover:text-ink"
              >
                {secondaryCta.label}
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Finder overlaps the hero's bottom edge */}
      <div className="relative z-10 -mt-24 sm:-mt-28 lg:-mt-32">
        <Container>
          <div className="mx-auto max-w-[1080px]">
            <TyreFinder ranges={finder} />
          </div>
        </Container>
      </div>
    </>
  );
}
