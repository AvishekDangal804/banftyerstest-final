"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { headerNav, logo } from "@/data/site";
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
const tyreCount = ranges.reduce((total, r) => total + r.count, 0);
const wholesaleHref = "/contact?type=wholesale#enquiry";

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
    const behind = [
      document.getElementById("main"),
      document.querySelector("body > footer"),
      ...document.querySelectorAll("body > section"),
    ];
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

  return (
    <>
      <header
        data-clear={solid ? undefined : ""}
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300 ${
          solid ? "border-stone-200 bg-stone-50/95 backdrop-blur-md" : "border-transparent bg-transparent"
        }`}
      >
        <Container className="relative flex h-header items-center justify-between gap-6">
          <Link href="/" className="flex shrink-0 items-center" aria-label="BANFF Tyres — home">
            <Image
              src={logo.onLight}
              alt={logo.alt}
              width={logo.width}
              height={logo.height}
              preload
              sizes="200px"
              className="h-10 w-auto on-dark:hidden md:h-12"
            />
            <Image
              src={logo.onDark}
              alt={logo.alt}
              width={logo.width}
              height={logo.height}
              sizes="200px"
              className="hidden h-12 w-auto on-dark:block"
            />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex h-header items-center">
              {headerNav.map((link) => {
                const active = isActive(pathname, link.href);
                const isTyres = link.href === "/tyres";
                return (
                  <li
                    key={link.href}
                    className="flex h-full items-center"
                    onMouseEnter={isTyres ? openTyres : undefined}
                    onMouseLeave={isTyres ? closeTyresSoon : undefined}
                  >
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={`group relative flex items-center gap-2 py-2.5 pl-4 text-[15px] font-medium text-ink on-dark:text-white ${isTyres ? "pr-1" : "pr-4"}`}
                    >
                      {link.label}
                      {link.note && (
                        <span className="rounded-btn border border-ink/25 px-1.5 py-0.5 text-[11px] font-medium leading-none text-ink/80 on-dark:border-white/50 on-dark:text-white">
                          {link.note}
                        </span>
                      )}
                      <span
                        aria-hidden
                        className={`absolute bottom-1 left-4 h-[2px] origin-left bg-banff-red transition-transform duration-300 ease-out-soft group-hover:scale-x-100 ${
                          isTyres ? "right-1" : "right-4"
                        } ${active ? "scale-x-100" : "scale-x-0"}`}
                      />
                    </Link>
                    {isTyres && (
                      <button
                        type="button"
                        aria-label="Show tyre ranges"
                        aria-expanded={tyresOpen}
                        aria-controls="tyres-menu"
                        onClick={() => setTyresOpen((o) => !o)}
                        className="mr-1.5 inline-flex h-8 w-7 items-center justify-center text-ink on-dark:text-white"
                      >
                        <svg
                          aria-hidden
                          viewBox="0 0 16 16"
                          fill="none"
                          className={`h-3.5 w-3.5 transition-transform duration-300 ${tyresOpen ? "rotate-180" : ""}`}
                        >
                          <path
                            d="M4 6l4 4 4-4"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                    )}

                    {/* Range menu: centred on the header (not on the link), so it never runs off the screen */}
                    {isTyres && (
                      <div
                        id="tyres-menu"
                        className={`absolute inset-x-0 top-full mx-auto w-[min(880px,calc(100%-6rem))] transition-[opacity,transform,visibility] duration-300 ease-out-soft ${
                          tyresOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden rounded-b-md border border-t-0 border-stone-200 bg-white shadow-[var(--shadow-float)]">
                          <ul className="grid grid-cols-4 gap-3 p-4">
                            {ranges.map((r) => (
                              <li key={r.href}>
                                <Link href={r.href} className="group block" tabIndex={tyresOpen ? 0 : -1}>
                                  <span className="relative block aspect-square overflow-hidden rounded-btn bg-stone-100">
                                    <Image
                                      src={r.image.src}
                                      alt=""
                                      fill
                                      sizes="210px"
                                      className="object-cover object-[50%_32%] transition-transform duration-700 ease-out-soft group-hover:scale-[1.03]"
                                    />
                                  </span>
                                  <span className="mt-2.5 block font-display text-[17px] font-bold leading-tight text-ink group-hover:text-banff-red">
                                    {r.name}
                                  </span>
                                  <span className="text-[13px] text-stone-600">
                                    {r.count} {r.count === 1 ? "model" : "models"}
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                          <div className="flex items-center justify-between border-t border-stone-200 bg-stone-50 px-4 py-3 text-sm">
                            <Link
                              href="/tyres"
                              tabIndex={tyresOpen ? 0 : -1}
                              className="group inline-flex min-h-9 items-center gap-2 font-semibold text-ink hover:text-banff-red"
                            >
                              View all {tyreCount} models <ArrowIcon />
                            </Link>
                            <Link
                              href="/contact"
                              tabIndex={tyresOpen ? 0 : -1}
                              className="inline-flex min-h-9 items-center text-stone-600 hover:text-ink"
                            >
                              Product enquiry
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
              href={wholesaleHref}
              className="hidden h-11 items-center rounded-btn bg-charcoal-900 px-5 text-[14px] font-semibold text-white transition-colors duration-200 hover:bg-banff-red on-dark:bg-white on-dark:text-ink on-dark:hover:bg-banff-red on-dark:hover:text-white sm:inline-flex"
            >
              Wholesale enquiry
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-btn text-ink lg:hidden"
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
        className={`fixed inset-x-0 bottom-0 top-header z-40 overflow-y-auto bg-stone-50 transition-[opacity,visibility] duration-300 lg:hidden ${
          menuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <Container className="flex min-h-full flex-col gap-8 pb-8 pt-2">
          <nav aria-label="Mobile">
            <ul className="flex flex-col">
              {[{ href: "/", label: "Home" } as (typeof headerNav)[number], ...headerNav].map((link, i) => {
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
                      className="flex items-center justify-between py-3.5 font-display text-[1.75rem] font-bold leading-tight text-ink"
                    >
                      {link.label}
                      {active && <span aria-hidden className="h-2 w-6 bg-banff-red" />}
                      {!active && link.note && (
                        <span className="rounded-btn border border-ink/25 px-2 py-1 font-body text-[12px] font-medium leading-none text-stone-600">
                          {link.note}
                        </span>
                      )}
                    </Link>
                    {link.href === "/tyres" && (
                      <ul className="-mt-1 flex flex-col pb-3.5">
                        {ranges.map((r) => (
                          <li key={r.href}>
                            <Link
                              href={r.href}
                              onClick={() => setMenuOpen(false)}
                              className="flex min-h-10 items-center justify-between text-base text-stone-600"
                            >
                              {r.name}
                              <span className="text-[13px]">{r.count} models</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="mt-auto grid gap-3 sm:grid-cols-2">
            <Link
              href={wholesaleHref}
              onClick={() => setMenuOpen(false)}
              className="inline-flex h-[52px] items-center justify-center rounded-btn bg-banff-red px-5 text-[15px] font-semibold text-white"
            >
              Wholesale enquiry
            </Link>
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="inline-flex h-[52px] items-center justify-center rounded-btn border-[1.5px] border-charcoal-900 px-5 text-[15px] font-semibold text-ink"
            >
              Product enquiry
            </Link>
          </div>
        </Container>
      </div>
    </>
  );
}
