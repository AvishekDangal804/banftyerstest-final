"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowIcon } from "./Button";
import Container from "./Container";
import { Eyebrow } from "./SectionHeading";
import TyreFinder, { type FinderRange } from "./TyreFinder";

const INTERVAL_MS = 5000;

export type HomeHeroSlide = {
  id: string;
  titleLines: string[];
  description: string;
  /** Short caption shown on the photo for this slide. */
  caption: string;
  image: { src: string; alt: string };
  position: string;
  tone?: "light" | "dark";
};

type HomeHeroProps = {
  eyebrow: string;
  /** Headline lines; each ends with a red full stop. */
  headline: string[];
  lead: string;
  slides: HomeHeroSlide[];
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  finder: FinderRange[];
};

/**
 * Homepage hero: a fixed headline and actions beside a framed photo carousel,
 * with the tyre finder docked underneath. The carousel advances every 5s with
 * a soft wipe, pauses on hover/focus, stops after manual navigation and never
 * autoplays for visitors who prefer reduced motion.
 */
export default function HomeHero({ eyebrow, headline, lead, slides, primaryCta, secondaryCta, finder }: HomeHeroProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [userStopped, setUserStopped] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const count = slides.length;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const playing = count > 1 && !hoverPaused && !userStopped && !reducedMotion;

  const show = useCallback(
    (next: number, dir: 1 | -1) => {
      const target = ((next % count) + count) % count;
      if (target === index) return;
      setPrevIndex(index);
      setDirection(dir);
      setIndex(target);
    },
    [count, index],
  );

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => {
      if (document.visibilityState === "visible") show(index + 1, 1);
    }, INTERVAL_MS);
    return () => window.clearTimeout(id);
  }, [playing, index, show]);

  const goTo = useCallback(
    (next: number, dir?: 1 | -1) => {
      show(next, dir ?? (next >= index ? 1 : -1));
      setUserStopped(true);
    },
    [index, show],
  );

  const slide = slides[index];

  return (
    <section className="relative isolate bg-stone-50 pt-header">
      {/* Soft warm light behind the photo */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_55%_at_75%_35%,#ffffff_0%,transparent_70%)]"
      />

      <Container className="pt-6 md:pt-10 lg:pt-12">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Copy */}
          <div className="flex flex-col lg:col-span-6">
            <div className="animate-fade-up">
              <Eyebrow>{eyebrow}</Eyebrow>
            </div>
            <h1 className="animate-fade-up mt-6 font-display text-[3.35rem] font-bold uppercase leading-[0.86] tracking-[-0.025em] text-ink [animation-delay:60ms] sm:text-[5.25rem] lg:text-[4.1rem] xl:text-[5rem]">
              {headline.map((line) => (
                <span key={line} className="block">
                  {line}
                  <span className="text-banff-red">.</span>
                </span>
              ))}
            </h1>
            <p className="animate-fade-up mt-7 max-w-md text-base leading-relaxed text-stone-600 [animation-delay:120ms] md:text-lg">
              {lead}
            </p>
            <div className="animate-fade-up mt-8 flex flex-wrap gap-3 [animation-delay:180ms]">
              <Link
                href={primaryCta.href}
                className="group inline-flex h-14 items-center gap-2.5 rounded-full bg-charcoal-900 px-7 text-base font-semibold text-white transition-colors duration-300 hover:bg-charcoal-700"
              >
                {primaryCta.label}
                <ArrowIcon />
              </Link>
              <Link
                href={secondaryCta.href}
                className="inline-flex h-14 items-center rounded-full bg-banff-red px-7 text-base font-semibold text-white shadow-[0_10px_24px_-12px_rgba(215,25,32,0.7)] transition-colors duration-300 hover:bg-banff-red-dark"
              >
                {secondaryCta.label}
              </Link>
            </div>
          </div>

          {/* Photo carousel */}
          <div
            className="animate-fade-up lg:col-span-6 [animation-delay:120ms]"
            aria-roledescription="carousel"
            aria-label="BANFF highlights"
            onMouseEnter={() => setHoverPaused(true)}
            onMouseLeave={() => setHoverPaused(false)}
            onFocus={() => setHoverPaused(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node)) setHoverPaused(false);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") goTo(index + 1, 1);
              if (e.key === "ArrowLeft") goTo(index - 1, -1);
            }}
          >
            <div
              className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-charcoal-900 shadow-[var(--shadow-float)] sm:aspect-[16/11] lg:rounded-[2rem]"
              onTouchStart={(e) => (touchStartX.current = e.touches[0].clientX)}
              onTouchEnd={(e) => {
                if (touchStartX.current === null) return;
                const dx = e.changedTouches[0].clientX - touchStartX.current;
                if (Math.abs(dx) > 50) goTo(index + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
                touchStartX.current = null;
              }}
            >
              {slides.map((s, i) => {
                const active = i === index;
                const previous = i === prevIndex;
                // Active slide wipes in over the previous one; the rest wait, clipped, on the incoming side.
                const hiddenClip = direction === 1 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)";
                return (
                  <div
                    key={s.id}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${i + 1} of ${count}: ${s.caption}`}
                    aria-hidden={!active}
                    className={`absolute inset-0 ${active ? "z-20" : previous ? "z-10" : "z-0"}`}
                    style={{
                      clipPath: active || previous ? "inset(0 0 0 0)" : hiddenClip,
                      transition: active ? "clip-path 1.1s cubic-bezier(0.65, 0, 0.35, 1)" : "none",
                    }}
                  >
                    <Image
                      src={s.image.src}
                      alt={s.image.alt}
                      fill
                      preload={i === 0}
                      sizes="(min-width: 1320px) 740px, (min-width: 1024px) 56vw, 100vw"
                      quality={85}
                      className={`object-cover ease-out ${s.tone === "light" ? "brightness-[.85]" : ""}`}
                      style={{
                        objectPosition: s.position,
                        transform: active ? "scale(1)" : "scale(1.08)",
                        transition: active ? "transform 6.5s cubic-bezier(0.22, 1, 0.36, 1)" : "none",
                      }}
                    />
                  </div>
                );
              })}

              {/* Legibility wash for the caption */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-2/5 bg-gradient-to-t from-charcoal-950/70 to-transparent"
              />

              {/* Caption + controls */}
              <div className="absolute inset-x-0 bottom-0 z-40 flex items-end justify-between gap-4 p-5 sm:p-7">
                <div key={slide.id} aria-live={userStopped ? "polite" : "off"} className="min-w-0 max-w-md text-white">
                  <span className="animate-fade-up block font-display text-[13px] font-semibold uppercase tracking-[0.2em] text-white/70">
                    {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                  </span>
                  <p className="animate-fade-up mt-1.5 font-display text-2xl font-bold leading-tight [animation-delay:80ms] sm:text-[1.9rem]">
                    {slide.caption}
                  </p>
                  {index > 0 && (
                    <p className="animate-fade-up mt-1.5 hidden text-sm leading-relaxed text-white/75 [animation-delay:140ms] sm:block">
                      {slide.description}
                    </p>
                  )}
                </div>
                {count > 1 && (
                  <div className="flex shrink-0 gap-2">
                    <HeroArrow direction="prev" onClick={() => goTo(index - 1, -1)} />
                    <HeroArrow direction="next" onClick={() => goTo(index + 1, 1)} />
                  </div>
                )}
              </div>
            </div>

            {/* Progress */}
            {count > 1 && (
              <div className="mt-4 flex gap-2" role="tablist" aria-label="Choose slide">
                {slides.map((s, i) => {
                  const active = i === index;
                  const done = i < index;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Show slide ${i + 1}: ${s.caption}`}
                      onClick={() => goTo(i)}
                      className="group flex-1 py-2"
                    >
                      <span className="relative block h-[3px] overflow-hidden rounded-full bg-stone-300 transition-colors group-hover:bg-stone-400">
                        <span
                          key={active ? `${index}-${playing}` : "idle"}
                          className={`absolute inset-0 origin-left rounded-full bg-charcoal-900 ${
                            active
                              ? playing
                                ? "animate-[progress_5s_linear]"
                                : ""
                              : done
                                ? "opacity-30"
                                : "scale-x-0"
                          }`}
                        />
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Finder docks under the hero and overlaps the next section */}
        <div className="relative z-10 mt-12 translate-y-12 md:mt-16 lg:mt-20">
          <TyreFinder ranges={finder} />
        </div>
      </Container>
    </section>
  );
}

function HeroArrow({ direction, onClick }: { direction: "prev" | "next"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "prev" ? "Previous slide" : "Next slide"}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/35 bg-white/10 text-white backdrop-blur-md transition-colors duration-300 hover:border-white hover:bg-white hover:text-ink"
    >
      <svg aria-hidden viewBox="0 0 16 16" fill="none" className={`h-4 w-4 ${direction === "prev" ? "rotate-180" : ""}`}>
        <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
