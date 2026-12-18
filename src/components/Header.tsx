"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { logo, mainNav } from "@/data/site";
import { getProductsInRange, getRanges, rangeHref } from "@/lib/products";
import { ArrowIcon } from "./Button";
import Container from "./Container";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

const ranges = getRanges("tyre").map((r) => ({
  href: rangeHref(r),
  name: r.name,
  image: r.image,
  count: getProductsInRange(r.slug).length,
}));

/** Routes whose hero is a dark full-bleed photo. */
const DARK_HERO_PATHS = ["/", "/about"];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [tyresOpen, setTyresOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation (adjusting state during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
    setTyresOpen(false);
  }

  // While the mobile menu is open: lock page scroll, allow Escape, keep keyboard
  // focus inside the menu (the page behind is made inert), and return focus
  // to the menu button when it closes.
  useEffect(() => {
    if (!menuOpen) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const behind = [document.getElementById("main"), document.querySelector("body > footer"), ...document.querySelectorAll("body > section")];
    behind.forEach((el) => el?.setAttribute("inert", ""));
    // Move focus into the menu once its fade-in transition has finished.
    const focusTimer = window.setTimeout(() => {
      document.querySelector<HTMLAnchorElement>("#mobile-menu a")?.focus({ preventScroll: true });
    }, 320);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    const toggleButton = menuButtonRef.current;
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = overflow;
      behind.forEach((el) => el?.removeAttribute("inert"));
      window.removeEventListener("keydown", onKey);
      toggleButton?.focus({ preventScroll: true });
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!tyresOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setTyresOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [tyresOpen]);

  // Close the mobile menu if the viewport grows past the desktop breakpoint.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setMenuOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const openTyres = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setTyresOpen(true);
  };
  const closeTyresSoon = () => {
    closeTimer.current = window.setTimeout(() => setTyresOpen(false), 140);
  };

  const solid = scrolled || menuOpen || tyresOpen;
  // Pages with a dark full-bleed hero photo: the header sits over it (white
  // logo and links) until it turns solid.
  const overlay = DARK_HERO_PATHS.includes(pathname) && !solid;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300 ${
          solid
            ? "border-b border-stone-200 bg-white/90 shadow-[0_10px_30px_-20px_rgba(27,29,32,0.25)] backdrop-blur-xl"
            : overlay
            ? "border-b border-white/10 bg-gradient-to-b from-black/55 to-transparent"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <Container className="flex h-header items-center justify-between gap-6">
          <Link href="/" className="relative flex shrink-0 items-center" aria-label="BANFF Tyres — home">
            <Image
              src={logo.onLight}
              alt={logo.alt}
              width={logo.width}
              height={logo.height}
              preload
              sizes="200px"
              className={`h-10 w-auto transition-opacity duration-300 md:h-12 ${overlay ? "opacity-0" : "opacity-100"}`}
            />
            <Image
              src={logo.onDark}
              alt=""
              aria-hidden
              width={logo.width}
              height={logo.height}
              preload
              sizes="200px"
              className={`absolute inset-0 h-10 w-auto transition-opacity duration-300 md:h-12 ${overlay ? "opacity-100" : "opacity-0"}`}
            />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((link) => {
                const active = isActive(pathname, link.href);
                const isTyres = link.href === "/tyres";
                return (
                  <li
                    key={link.href}
                    className="relative"
                    onMouseEnter={isTyres ? openTyres : undefined}
                    onMouseLeave={isTyres ? closeTyresSoon : undefined}
                  >
                    <div className="flex items-center">
                      <Link
                        href={link.href}
                        aria-current={active ? "page" : undefined}
                        className={`relative block px-4 py-2.5 text-[15px] font-medium transition-colors ${
                          overlay
                            ? active
                              ? "text-white"
                              : "text-white/75 hover:text-white"
                            : active
                              ? "text-ink"
                              : "text-stone-600 hover:text-ink"
                        } ${isTyres ? "pr-1.5" : ""}`}
                      >
                        {link.label}
                        <span
                          aria-hidden
                          className={`absolute bottom-0.5 left-4 h-[2px] bg-banff-red transition-all duration-300 ease-out-soft ${
                            isTyres ? "right-1.5" : "right-4"
                          } ${active ? "scale-x-100" : "scale-x-0"} origin-left`}
                        />
                      </Link>
                      {isTyres && (
                        <button
                          type="button"
                          aria-label="Show tyre ranges"
                          aria-expanded={tyresOpen}
                          aria-controls="tyres-menu"
                          onClick={() => setTyresOpen((o) => !o)}
                          className={`mr-2 inline-flex h-8 w-6 items-center justify-center ${
                            overlay ? "text-white/70 hover:text-white" : "text-stone-500 hover:text-ink"
                          }`}
                        >
                          <svg
                            aria-hidden
                            viewBox="0 0 16 16"
                            fill="none"
                            className={`h-3.5 w-3.5 transition-transform duration-300 ${tyresOpen ? "rotate-180" : ""}`}
                          >
                            <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </button>
                      )}
                    </div>

                    {isTyres && (
                      <div
                        id="tyres-menu"
                        className={`absolute left-1/2 top-full w-[760px] -translate-x-1/2 pt-4 transition-[opacity,transform,visibility] duration-300 ease-out-soft ${
                          tyresOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-[var(--shadow-float)]">
                          <ul className="grid grid-cols-4 gap-3 p-3">
                            {ranges.map((r) => (
                              <li key={r.href}>
                                <Link
                                  href={r.href}
                                  className="group block overflow-hidden rounded-xl bg-stone-100"
                                  tabIndex={tyresOpen ? 0 : -1}
                                >
                                  <div className="relative aspect-[4/3] overflow-hidden">
                                    <Image
                                      src={r.image.src}
                                      alt=""
                                      fill
                                      sizes="200px"
                                      className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105"
                                    />
                                  </div>
                                  <div className="px-3.5 py-3">
                                    <span className="block font-display text-[17px] font-bold leading-tight text-ink">
                                      {r.name}
                                    </span>
                                    <span className="text-xs text-stone-500">
                                      {r.count} {r.count === 1 ? "model" : "models"}
                                    </span>
                                  </div>
                                </Link>
                              </li>
                            ))}
                          </ul>
                          <div className="flex items-center justify-between border-t border-stone-200 bg-stone-50 px-5 py-3.5 text-sm">
                            <Link
                              href="/tyres"
                              tabIndex={tyresOpen ? 0 : -1}
                              className="group inline-flex items-center gap-2 font-semibold text-ink hover:text-banff-red"
                            >
                              View all BANFF tyres <ArrowIcon />
                            </Link>
                            <Link
                              href="/wheels"
                              tabIndex={tyresOpen ? 0 : -1}
                              className="inline-flex items-center gap-2 text-stone-600 hover:text-ink"
                            >
                              BANFF Wheels
                              <span className="rounded-full bg-stone-200 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-stone-600">
                                Coming soon
                              </span>
                            </Link>
                          </div>
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="group hidden h-11 items-center gap-2 rounded-full bg-banff-red px-5 font-display text-[15px] font-bold uppercase tracking-[0.06em] text-white shadow-[0_10px_24px_-12px_rgba(215,25,32,0.7)] transition-colors duration-300 hover:bg-banff-red-dark sm:inline-flex"
            >
              Product enquiry
              <ArrowIcon className="h-3.5 w-3.5" />
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              className={`-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full lg:hidden ${overlay ? "text-white" : "text-ink"}`}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="relative block h-3.5 w-6" aria-hidden>
                <span
                  className={`absolute left-0 h-[2px] w-6 rounded bg-current transition-all duration-300 ${
                    menuOpen ? "top-[6px] rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 h-[2px] rounded bg-current transition-all duration-300 ${
                    menuOpen ? "top-[6px] w-6 -rotate-45" : "top-[12px] w-4"
                  }`}
                />
              </span>
            </button>
          </div>
        </Container>
      </header>

      {/* Mobile menu — a sibling of <header>, because the header's backdrop-filter
          would otherwise become the containing block for this fixed panel. */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 bottom-0 top-header z-40 overflow-y-auto bg-white transition-[opacity,visibility] duration-300 lg:hidden ${
          menuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <Container className="flex min-h-full flex-col gap-10 pb-10 pt-4">
          <nav aria-label="Mobile">
            <ul className="flex flex-col">
              {mainNav.map((link, i) => {
                const active = isActive(pathname, link.href);
                return (
                  <li
                    key={link.href}
                    className={`border-b border-stone-200 transition-all duration-500 ease-out-soft ${
                      menuOpen ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                    }`}
                    style={{ transitionDelay: menuOpen ? `${60 + i * 45}ms` : "0ms" }}
                  >
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center justify-between py-4 font-display text-[2rem] font-bold leading-tight ${
                        active ? "text-ink" : "text-stone-500"
                      }`}
                    >
                      {link.label}
                      {active && <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-banff-red" />}
                    </Link>
                    {link.href === "/tyres" && (
                      <ul className="-mt-1 flex flex-col gap-1 pb-4">
                        {ranges.map((r) => (
                          <li key={r.href}>
                            <Link
                              href={r.href}
                              onClick={() => setMenuOpen(false)}
                              className="flex items-center justify-between py-1.5 text-base text-stone-600"
                            >
                              {r.name}
                              <span className="text-xs text-stone-400">{r.count} models</span>
                            </Link>
                          </li>
                        ))}
                        <li>
                          <Link
                            href="/wheels"
                            onClick={() => setMenuOpen(false)}
                            className="flex items-center justify-between py-1.5 text-base text-stone-600"
                          >
                            BANFF Wheels
                            <span className="text-xs text-stone-400">Coming soon</span>
                          </Link>
                        </li>
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            className="mt-auto inline-flex h-14 items-center justify-center rounded-full bg-banff-red px-6 text-base font-semibold text-white"
          >
            Product enquiry
          </Link>
        </Container>
      </div>
    </>
  );
}
