"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { HeroMedia } from "@/data/home";

/**
 * Full-bleed hero background: a static image today, a looping muted video
 * once `media.video` is set in src/data/home.ts.
 *
 * The image always renders first (it is the LCP element and the video's
 * poster). The video is only attached on screens ≥ 768px, with motion allowed
 * and no data saver, after the page has loaded, so it never slows the first
 * paint. Visitors can pause it at any time.
 */
export default function HeroBackground({ media }: { media: HeroMedia }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [useVideo, setUseVideo] = useState(false);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!media.video) return;
    const wide = window.matchMedia("(min-width: 768px)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const slow = Boolean(conn?.saveData) || /(^|-)2g$/.test(conn?.effectiveType ?? "");
    if (!wide || calm || slow) return;

    const start = () => setUseVideo(true);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, [media.video]);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden bg-black">
        <Image
          src={media.image.src}
          alt=""
          fill
          preload
          quality={85}
          sizes="100vw"
          className="animate-[hero-zoom_14s_cubic-bezier(0.22,1,0.36,1)_both] object-cover"
          style={{ objectPosition: media.image.position }}
        />
        {useVideo && media.video && (
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full animate-[fade-in_1.2s_ease-out_both] object-cover"
            style={{ objectPosition: media.image.position }}
            poster={media.image.src}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          >
            {media.video.webm && <source src={media.video.webm} type="video/webm" />}
            <source src={media.video.mp4} type="video/mp4" />
          </video>
        )}
        {/* Readability: dark wash from the left (copy) and the bottom (finder) */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(14,15,17,0.9)_0%,rgba(14,15,17,0.62)_34%,rgba(14,15,17,0.1)_66%,transparent_100%)] max-md:bg-[linear-gradient(90deg,rgba(14,15,17,0.75)_0%,rgba(14,15,17,0.35)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(14,15,17,0.95)_0%,rgba(14,15,17,0.3)_30%,transparent_55%),linear-gradient(180deg,rgba(0,0,0,0.55)_0%,transparent_20%)]" />
      </div>
      {/* Screen readers get the image's description once, as text */}
      <span className="sr-only">{media.image.alt}</span>

      {useVideo && (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause background video" : "Play background video"}
          className="absolute right-5 top-[calc(var(--spacing-header)+1.25rem)] z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-black/30 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-ink sm:right-8 lg:right-12"
        >
          {playing ? (
            <svg aria-hidden viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor">
              <rect x="3.5" y="2.5" width="3" height="11" rx="1" />
              <rect x="9.5" y="2.5" width="3" height="11" rx="1" />
            </svg>
          ) : (
            <svg aria-hidden viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor">
              <path d="M4 2.5v11l9-5.5z" />
            </svg>
          )}
        </button>
      )}
    </>
  );
}
