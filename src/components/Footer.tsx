import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";
import { mainNav, site } from "@/data/site";
import { getFeaturedTyres, getRanges, productHref, rangeHref } from "@/lib/products";
import Container from "./Container";

const iconPaths: Record<"mail" | "phone" | "pin" | "clock", ReactNode> = {
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3.5 6.5l8.5 6 8.5-6" />
    </>
  ),
  phone: (
    <path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 005.5 5.5l1.5-2 4 1.5V19a1.5 1.5 0 01-1.5 1.5C10 20.5 3.5 14 3.5 5.5A1.5 1.5 0 015 4z" />
  ),
  pin: (
    <>
      <path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0113 0c0 4.8-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.3" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
};

function ContactRow({ icon, children }: { icon: keyof typeof iconPaths; children: ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-accent-green">
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
        >
          {iconPaths[icon]}
        </svg>
      </span>
      <span className="pt-1.5 text-sm leading-snug text-white/75">{children}</span>
    </li>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string; badge?: string }[];
}) {
  return (
    <nav aria-label={title}>
      <h2 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-white">{title}</h2>
      <span aria-hidden className="mt-3 block h-0.5 w-8 rounded-full bg-brand-swoosh" />
      <ul className="mt-5 flex flex-col gap-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="group inline-flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-white"
            >
              <span className="transition-transform duration-200 group-hover:translate-x-0.5">{link.label}</span>
              {link.badge && (
                <span className="rounded-full border border-accent-green/40 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent-green">
                  {link.badge}
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  const ranges = getRanges("tyre");
  const popular = getFeaturedTyres(4);
  const { email, phone, address, hours } = site.contact;

  return (
    <footer className="relative isolate overflow-hidden bg-navy-950 text-white">
      <div aria-hidden className="h-1 w-full bg-brand-swoosh" />

      {/* Faint tyre watermark: blended into the navy and feathered on every edge
          so it adds depth without sitting behind any of the text. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[12%] top-0 bottom-0 -z-10 hidden w-[48%] opacity-25 mix-blend-lighten lg:block [mask-composite:intersect] [mask-image:linear-gradient(to_right,transparent,black_50%),linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)] [-webkit-mask-composite:source-in]"
      >
        <Image
          src="/images/hero/tyre-navy.jpg"
          alt=""
          fill
          sizes="48vw"
          className="object-cover object-[82%_50%]"
        />
      </div>

      <Container className="pb-8 pt-14 md:pt-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-12 lg:gap-10">
          {/* Brand + contact */}
          <div className="col-span-2 flex flex-col gap-6 lg:col-span-4">
            <Link href="/" aria-label="BANFF Tyres & Wheels — home" className="w-fit">
              <Image
                src="/logo.png"
                alt="BANFF Tyres & Wheels"
                width={1397}
                height={318}
                sizes="220px"
                className="h-11 w-auto"
              />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-white/60">{site.footerBlurb}</p>
            <ul className="flex flex-col gap-3">
              {email && (
                <ContactRow icon="mail">
                  <a href={`mailto:${email}`} className="transition-colors hover:text-white">
                    {email}
                  </a>
                </ContactRow>
              )}
              {phone && (
                <ContactRow icon="phone">
                  <a href={`tel:${phone.replace(/\s+/g, "")}`} className="transition-colors hover:text-white">
                    {phone}
                  </a>
                </ContactRow>
              )}
              {address && <ContactRow icon="pin">{address.replace(/\n/g, ", ")}</ContactRow>}
              {hours && <ContactRow icon="clock">{hours}</ContactRow>}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <FooterColumn title="Explore" links={mainNav} />
          </div>

          <div className="lg:col-span-3">
            <FooterColumn
              title="Tyre ranges"
              links={[
                { href: "/tyres", label: "All BANFF tyres" },
                ...ranges.map((r) => ({ href: rangeHref(r), label: r.name })),
                { href: "/wheels", label: "BANFF Wheels", badge: "Soon" },
              ]}
            />
          </div>

          <div className="col-span-2 sm:col-span-1 lg:col-span-3">
            <FooterColumn
              title="Popular models"
              links={popular.map((p) => ({ href: productHref(p), label: p.name }))}
            />
            <Link
              href="/contact"
              className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-[10px] bg-accent-blue px-5 font-display text-[13px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-accent-blue-dark"
            >
              Product enquiry <span aria-hidden>→</span>
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <span>© {year} BANFF Tyres. All rights reserved.</span>
          <div className="flex items-center gap-6">
            {site.social.length > 0 && (
              <ul className="flex gap-5">
                {site.social.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
            <a
              href="#main"
              className="inline-flex items-center gap-2 font-semibold uppercase tracking-[0.14em] text-white/60 transition-colors hover:text-white"
            >
              Back to top
              <span
                aria-hidden
                className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 transition-colors group-hover:border-white"
              >
                ↑
              </span>
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
