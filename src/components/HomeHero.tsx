"use client";

import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, useCallback, useEffect, useRef, useState } from "react";
import type { HeroSlide } from "@/data/home";
import { ArrowIcon } from "./Button";
import Container from "./Container";

const INTERVAL_MS = 5000;

/** Where each photo sits on desktop, so the vehicle or tyre is never covered by the copy. */
const FRAME: Record<HeroSlide["layout"], string> = {
  full: "lg:inset-0",
  right:
    "lg:left-auto lg:top-auto lg:bottom-0 lg:right-0 lg:h-auto lg:max-h-full lg:w-[62%] xl:w-[70%] lg:[mask-composite:intersect] lg:[mask-image:linear-gradient(90deg,transparent,#000_30%),linear-gradient(180deg,transparent,#000_16%)]",
};

/**
 * Homepage hero: photos that change every five seconds with a soft fade and a
 * slow zoom. A slide with a video plays it once, then moves on. Pauses while pointed at or focused, stops once the visitor picks
 * a slide, and never plays for visitors who prefer reduced motion.
 * - Desktop: the photo fills the screen, headline at the top left, copy and
 *   buttons at the bottom left.
 * - Phones and tablets: the photo comes first and the text sits below it.
 */
export default function HomeHero({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [paused, setPaused] = useState(false);
  // True while the video is on screen, covering its photo.
  const [rolling, setRolling] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const rewind = useRef(false);
  const [reduced, setReduced] = useState(false);
  // Later photos load only after the first one is on screen, so the page opens fast.
  const [loadAll, setLoadAll] = useState(false);
  const touchX = useRef<number | null>(null);
  const count = slides.length;
  const playing = !held && !stopped && !reduced;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    const id = window.setTimeout(() => setLoadAll(true), 1500);
    return () => {
      mq.removeEventListener("change", update);
      window.clearTimeout(id);
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    // A video slide moves on when its video ends; the longer time is only a safety net.
    const wait = slides[index].video && rolling ? slides[index].video.seconds * 1000 + 6000 : INTERVAL_MS;
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") setIndex((i) => (i + 1) % count);
    }, wait);
    return () => window.clearInterval(id);
  }, [playing, count, index, rolling, slides]);

  // Plays the video from the start each time its slide comes up, or when the slides resume.
  const videoIndex = slides.findIndex((s) => s.video);
  const onVideoSlide = index === videoIndex;
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (!onVideoSlide || paused || reduced) {
      if (!onVideoSlide) rewind.current = true;
      v.pause();
      return;
    }
    if (v.ended || rewind.current) v.currentTime = 0;
    rewind.current = false;
    v.play().catch(() => {
      // Autoplay refused (for example in low-power mode): the photo stays.
    });
  }, [onVideoSlide, paused, reduced, playing, loadAll]);

  // The clear header switches to white text and logo over a dark photo (see `on-dark` in globals.css).
  const tone = slides[index].tone;
  useEffect(() => {
    document.documentElement.dataset.heroTone = tone;
    return () => {
      delete document.documentElement.dataset.heroTone;
    };
  }, [tone]);

  const goTo = useCallback(
    (next: number) => {
      setLoadAll(true);
      setStopped(true);
      setPaused(false);
      setIndex((next + count) % count);
    },
    [count],
  );

  return (
    <section
      aria-roledescription="carousel"
      aria-label="BANFF Tyres"
      className="relative isolate overflow-hidden bg-stone-50 pt-header lg:h-[min(56.25vw,calc(100svh-3rem))] lg:min-h-[36rem] lg:pt-0"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") goTo(index + 1);
        if (e.key === "ArrowLeft") goTo(index - 1);
      }}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = touchX.current === null ? 0 : e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) goTo(index + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
    >
      {/* Photos */}
      <div className="relative aspect-[4/3] overflow-hidden bg-charcoal-950 sm:aspect-[16/9] lg:absolute lg:inset-0 lg:-z-10 lg:aspect-auto">
        {slides.map((s, i) => (
          <div
            key={s.id}
            aria-hidden={i !== index}
            style={{ backgroundColor: s.background }}
            className={`absolute inset-0 transition-opacity duration-1000 ease-out ${i === index ? "opacity-100" : "opacity-0"}`}
          >
            {(i === 0 || loadAll) && (
              <div
                style={{ "--ratio": s.image.width / s.image.height } as CSSProperties}
                className={`absolute inset-0 overflow-hidden ${FRAME[s.layout]} ${s.layout === "right" ? "lg:aspect-(--ratio)" : ""} ${
                  // Fades the edges of a photo that does not fill the box on phones (top) and tablets (sides).
                  s.fit === "contain"
                    ? "max-sm:[mask-image:linear-gradient(180deg,transparent_10%,#000_32%)] sm:max-lg:[mask-image:linear-gradient(90deg,transparent_7.8%,#000_9.5%,#000_90.5%,transparent_92.2%)]"
                    : ""
                }`}
              >
                <Image
                  src={s.image.src}
                  alt={s.image.alt}
                  fill
                  preload={i === 0}
                  fetchPriority={i === 0 ? "high" : "low"}
                  sizes={
                    s.layout === "full"
                      ? "(min-width: 640px) 100vw, 134vw"
                      : "(min-width: 1024px) 70vw, (min-width: 640px) 100vw, 134vw"
                  }
                  style={{ "--pos": s.position, "--pos-phone": s.phonePosition } as CSSProperties}
                  className={`object-[var(--pos-phone)] transition-transform duration-[6000ms] ease-out sm:object-[var(--pos)] motion-reduce:transform-none ${
                    s.fit === "contain" ? "object-contain lg:object-cover" : "object-cover"
                  } ${i === index && !s.video ? "scale-[1.03]" : "scale-100"}`}
                />
              </div>
            )}
            {s.video && i === videoIndex && loadAll && !reduced && (
              <video
                ref={video}
                aria-hidden
                muted
                playsInline
                preload="auto"
                onPlaying={() => setRolling(true)}
                onEnded={() => {
                  // Moving on keeps the last frame during the fade; staying brings the photo back.
                  if (playing) setIndex((n) => (n + 1) % count);
                  else setRolling(false);
                }}
                style={{ "--pos": s.position, "--pos-phone": s.phonePosition } as CSSProperties}
                className={`absolute inset-0 h-full w-full object-cover object-[var(--pos-phone)] transition-opacity sm:object-[var(--pos)] ${
                  rolling ? "opacity-100 duration-300" : "opacity-0 duration-1000"
                }`}
              >
                <source src={s.video.mobile} media="(max-width: 900px)" type="video/mp4" />
                <source src={s.video.desktop} type="video/mp4" />
              </video>
            )}
            {/* Darkens only the bottom-left corner on desktop, behind the copy. */}
            {s.layout === "full" && (
              <div
                aria-hidden
                className={`absolute inset-0 hidden lg:block ${
                  s.tone === "light"
                    ? "bg-[radial-gradient(62%_70%_at_0%_100%,rgba(20,12,8,0.9),rgba(20,12,8,0.68)_38%,rgba(20,12,8,0.24)_70%,transparent)]"
                    : "bg-[radial-gradient(55%_60%_at_0%_100%,rgba(5,8,12,0.8),transparent)]"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Copy: every slide shares one grid cell, so the height never jumps. */}
      <Container className="grid pt-6 sm:pt-8 lg:h-full lg:pb-10 lg:pt-[calc(var(--spacing-header)+1.25rem)]">
        {slides.map((s, i) => {
          const on = i === index;
          const Heading = i === 0 ? "h1" : "h2";
          return (
            <div
              key={s.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={!on}
              inert={!on}
              className={`col-start-1 row-start-1 flex flex-col transition-[opacity,visibility] md:grid md:grid-cols-[auto_1fr] md:items-end md:gap-9 lg:flex lg:items-start lg:justify-between lg:gap-0 ${
                on ? "visible opacity-100 delay-200 duration-700" : "invisible opacity-0 duration-300"
              }`}
            >
              <Heading
                className={`font-display text-[2.875rem] font-extrabold uppercase leading-[0.95] tracking-[-0.005em] text-ink sm:text-[3.25rem] lg:text-[3.75rem] xl:text-[4.5rem] 2xl:text-[4.75rem] ${
                  s.tone === "dark" ? "lg:text-white" : ""
                }`}
              >
                {s.headline.map((line, n) => (
                  <span key={line} className="block whitespace-nowrap">
                    {line}
                    {n === s.headline.length - 1 ? <span className="text-banff-red">.</span> : " "}
                  </span>
                ))}
              </Heading>
              <div
                className="mt-4 md:mt-0 lg:max-w-[360px] lg:text-white xl:max-w-[420px]"
                onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
                onPointerLeave={() => setHeld(false)}
                onFocus={() => setHeld(true)}
                onBlur={() => setHeld(false)}
              >
                <p className="max-w-md text-base leading-relaxed text-stone-600 lg:text-[17px] lg:leading-normal lg:text-white xl:text-lg xl:leading-normal">
                  {s.lead}
                </p>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:flex-nowrap">
                  <Link
                    href={s.primaryCta.href}
                    className="group inline-flex h-[52px] items-center justify-between gap-3 whitespace-nowrap rounded-btn bg-banff-red px-5 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-banff-red-dark sm:justify-center"
                  >
                    {s.primaryCta.label}
                    <ArrowIcon />
                  </Link>
                  <Link
                    href={s.secondaryCta.href}
                    className="inline-flex h-[52px] items-center whitespace-nowrap rounded-btn border-[1.5px] border-charcoal-900 px-5 text-[15px] font-semibold text-ink transition-colors duration-200 hover:bg-charcoal-900 hover:text-white lg:border-white/80 lg:text-white lg:hover:border-white lg:hover:bg-white lg:hover:text-ink"
                  >
                    {s.secondaryCta.label}
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </Container>

      {/* Slide controls: under the copy on phones and tablets, bottom right on desktop */}
      <Container className="flex items-center justify-between pb-6 pt-4 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-10 lg:justify-end lg:gap-6 lg:py-0">
        <div
          role="group"
          aria-label="Choose slide"
          className="flex items-center gap-1 lg:pointer-events-auto lg:rounded-btn lg:bg-charcoal-950/70 lg:pl-3 lg:pr-1"
        >
          {slides.map((s, i) => {
            const on = i === index;
            return (
              <button
                key={s.id}
                type="button"
                aria-label={`${String(i + 1).padStart(2, "0")}: ${s.headline.join(" ")}`}
                aria-current={on ? "true" : undefined}
                onClick={() => goTo(i)}
                className="group flex h-11 min-w-9 items-center gap-2 pr-2 text-[13px] font-semibold tabular-nums"
              >
                <span
                  className={
                    on
                      ? "text-ink lg:text-white"
                      : "text-stone-600 group-hover:text-ink lg:text-white/75 lg:group-hover:text-white"
                  }
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  aria-hidden
                  className={`relative block h-0.5 overflow-hidden bg-ink/20 transition-[width] duration-300 lg:bg-white/30 ${on ? "w-10" : "w-3"}`}
                >
                  {on && (
                    <span
                      key={`${index}-${playing}-${rolling}`}
                      style={{ animationDuration: `${s.video && rolling ? s.video.seconds : INTERVAL_MS / 1000}s` }}
                      className={`absolute inset-0 origin-left bg-banff-red ${playing ? "animate-[progress_linear]" : ""}`}
                    />
                  )}
                </span>
              </button>
            );
          })}
          <button
            type="button"
            aria-label={stopped || reduced ? "Play slides" : "Pause slides"}
            onClick={() => {
              setLoadAll(true);
              setReduced(false);
              setStopped(!(stopped || reduced));
              setPaused(!(stopped || reduced));
            }}
            className="grid h-11 w-11 place-items-center text-ink lg:text-white"
          >
            <svg aria-hidden viewBox="0 0 16 16" fill="currentColor" className="h-4 w-4">
              {stopped || reduced ? <path d="M4 2.5v11l9-5.5z" /> : <path d="M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z" />}
            </svg>
          </button>
        </div>
        <div className="hidden gap-2 sm:flex lg:pointer-events-auto">
          {([-1, 1] as const).map((step) => (
            <button
              key={step}
              type="button"
              aria-label={step < 0 ? "Previous slide" : "Next slide"}
              onClick={() => goTo(index + step)}
              className="grid h-11 w-11 place-items-center rounded-btn border border-charcoal-900 text-ink transition-colors duration-200 hover:bg-charcoal-900 hover:text-white lg:border-transparent lg:bg-charcoal-950/70 lg:text-white lg:hover:bg-banff-red"
            >
              <svg aria-hidden viewBox="0 0 16 16" fill="none" className={`h-4 w-4 ${step < 0 ? "rotate-180" : ""}`}>
                <path
                  d="m6 3 5 5-5 5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          ))}
        </div>
      </Container>
    </section>
  );
}
