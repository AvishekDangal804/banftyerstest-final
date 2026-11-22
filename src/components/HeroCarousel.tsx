"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { HeroSlide } from "@/data/home";
import Button from "./Button";
import Container from "./Container";
import { Eyebrow } from "./SectionHeading";

const INTERVAL_MS = 5000;

export default function HeroCarousel({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  // Hover/focus pauses temporarily; a manual control click stops autoplay.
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

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") setIndex((i) => (i + 1) % count);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [playing, count, index]);

  const goTo = useCallback(
    (next: number) => {
      setIndex(((next % count) + count) % count);
      setUserStopped(true);
    },
    [count],
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") goTo(index + 1);
    if (e.key === "ArrowLeft") goTo(index - 1);
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="BANFF highlights"
      className="relative isolate flex min-h-[640px] h-[100svh] max-h-[960px] items-end overflow-hidden bg-navy-950 md:items-center"
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
      onFocus={() => setHoverPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setHoverPaused(false);
      }}
      onKeyDown={onKeyDown}
      onTouchStart={(e) => (touchStartX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(dx) > 50) goTo(index + (dx < 0 ? 1 : -1));
        touchStartX.current = null;
      }}
    >
      {/* Slides (images) */}
      {slides.map((slide, i) => (
        <div
          key={slide.id}
          aria-hidden={i !== index}
          className={`absolute inset-0 -z-10 transition-opacity duration-[1200ms] ease-out ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={slide.image.src}
            alt={slide.image.alt}
            fill
            sizes="100vw"
            preload={i === 0}
            quality={85}
            className={`object-cover transition-transform duration-[7000ms] ease-out [object-position:var(--pos-m)] md:[object-position:var(--pos-d)] ${
              i === index ? "scale-105" : "scale-100"
            }`}
            style={
              {
                "--pos-m": slide.position.mobile,
                "--pos-d": slide.position.desktop,
              } as React.CSSProperties
            }
          />
        </div>
      ))}

      {/* Overlays: keep the vehicle visible, keep copy readable */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950 via-navy-950/55 to-navy-950/10 md:bg-gradient-to-r md:from-navy-950/95 md:via-navy-950/60 md:to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-navy-950/80 to-transparent" />

      <Container className="relative pb-28 pt-header md:pb-0">
        {/* Stable page heading: slide headings change, the document outline should not. */}
        <h1 className="sr-only">BANFF Tyres — the BANFF tyre range</h1>
        <div className="max-w-xl lg:max-w-2xl" aria-live={userStopped ? "polite" : "off"}>
          {slides.map((slide, i) =>
            i === index ? (
              <div
                key={slide.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}`}
                className="flex flex-col gap-5 md:gap-6"
              >
                <div className="animate-fade-up">
                  <Eyebrow surface="dark">{slide.eyebrow}</Eyebrow>
                </div>
                <h2 className="animate-fade-up font-heading text-4xl font-bold leading-[1.05] tracking-tight text-white text-balance [animation-delay:80ms] sm:text-5xl lg:text-6xl xl:text-7xl">
                  {slide.title}
                </h2>
                <p className="animate-fade-up max-w-lg text-base leading-relaxed text-white/75 [animation-delay:160ms] md:text-lg">
                  {slide.description}
                </p>
                <div className="animate-fade-up mt-2 flex flex-wrap gap-3 [animation-delay:240ms]">
                  <Button href={slide.primaryCta.href}>{slide.primaryCta.label}</Button>
                  {slide.secondaryCta && (
                    <Button href={slide.secondaryCta.href} variant="secondary" surface="dark">
                      {slide.secondaryCta.label}
                    </Button>
                  )}
                </div>
              </div>
            ) : null,
          )}
        </div>
      </Container>

      {/* Controls */}
      {count > 1 && (
        <div className="absolute inset-x-0 bottom-0 pb-8 md:pb-10">
          <Container className="flex items-center justify-between gap-6">
            <div className="flex items-center gap-2" role="tablist" aria-label="Choose slide">
              {slides.map((slide, i) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Show slide ${i + 1}: ${slide.eyebrow}`}
                  onClick={() => goTo(i)}
                  className="group flex h-11 items-center"
                >
                  <span className="relative block h-[3px] w-10 overflow-hidden rounded-full bg-white/25 transition-all group-hover:bg-white/40 md:w-14">
                    <span
                      key={`${index}-${playing}`}
                      className={`absolute inset-y-0 left-0 rounded-full bg-brand-swoosh ${
                        i === index ? (playing ? "w-full origin-left animate-[progress_5s_linear]" : "w-full") : "w-0"
                      }`}
                    />
                  </span>
                </button>
              ))}
              <span className="ml-3 font-heading text-sm tabular-nums text-white/60">
                <span className="text-white">{String(index + 1).padStart(2, "0")}</span> / {String(count).padStart(2, "0")}
              </span>
            </div>
            <div className="flex gap-2">
              <CarouselArrow direction="prev" onClick={() => goTo(index - 1)} />
              <CarouselArrow direction="next" onClick={() => goTo(index + 1)} />
            </div>
          </Container>
        </div>
      )}
    </section>
  );
}

function CarouselArrow({ direction, onClick }: { direction: "prev" | "next"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "prev" ? "Previous slide" : "Next slide"}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white/10 md:h-12 md:w-12"
    >
      <svg aria-hidden viewBox="0 0 16 16" fill="none" className={`h-4 w-4 ${direction === "prev" ? "rotate-180" : ""}`}>
        <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
