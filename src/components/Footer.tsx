import Image from "next/image";
import Link from "next/link";
import { logo, mainNav, site } from "@/data/site";
import { getProductsInRange, getRanges, rangeHref } from "@/lib/products";
import Button, { ArrowIcon } from "./Button";
import Container from "./Container";
import FooterCta from "./FooterCta";

export default function Footer() {
  const year = new Date().getFullYear();
  const ranges = getRanges("tyre");
  const { email, phone, address, hours } = site.contact;
  const hasContact = Boolean(email || phone || address);

  return (
    <>
      <FooterCta />
      <footer className="bg-charcoal-950 text-white">
        <Container className="pb-10 pt-16 md:pt-20">
          <div className="grid gap-12 md:grid-cols-12 md:gap-8">
            <div className="flex flex-col gap-6 md:col-span-12 lg:col-span-4">
              <Link href="/" aria-label="BANFF Tyres — home" className="w-fit">
                <Image src={logo.onDark} alt={logo.alt} width={logo.width} height={logo.height} sizes="230px" className="h-14 w-auto" />
              </Link>
              <p className="max-w-sm text-[15px] leading-relaxed text-white/60">{site.footerBlurb}</p>
            </div>

            <nav aria-label="Explore" className="md:col-span-4 lg:col-span-2">
              <h2 className="font-body text-[12px] font-medium uppercase tracking-[0.14em] text-white/60">Explore</h2>
              <ul className="mt-4 flex flex-col gap-1">
                {mainNav.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="inline-flex min-h-9 items-center text-[15px] text-white/75 transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Footer: tyres" className="md:col-span-4 lg:col-span-3">
              <h2 className="font-body text-[12px] font-medium uppercase tracking-[0.14em] text-white/60">Tyres</h2>
              <ul className="mt-4 flex flex-col gap-1">
                <li>
                  <Link href="/tyres" className="inline-flex min-h-9 items-center text-[15px] text-white/75 transition-colors hover:text-white">
                    All BANFF tyres
                  </Link>
                </li>
                {ranges.map((r) => (
                  <li key={r.slug}>
                    <Link
                      href={rangeHref(r)}
                      className="flex min-h-9 items-center gap-2 text-[15px] text-white/75 transition-colors hover:text-white"
                    >
                      {r.name}
                      <span className="text-xs text-white/55">{getProductsInRange(r.slug).length}</span>
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/wheels"
                    className="inline-flex min-h-9 items-center gap-2 text-[15px] text-white/75 transition-colors hover:text-white"
                  >
                    BANFF Wheels
                    <span className="rounded-full border border-white/15 px-2 py-0.5 text-[11px] font-medium uppercase tracking-[0.1em] text-white/60">
                      Coming soon
                    </span>
                  </Link>
                </li>
              </ul>
            </nav>

            <div className="md:col-span-4 lg:col-span-3">
              <h2 className="font-body text-[12px] font-medium uppercase tracking-[0.14em] text-white/60">Contact</h2>
              {hasContact ? (
                <ul className="mt-4 flex flex-col gap-1 text-[15px] text-white/75">
                  {email && (
                    <li>
                      <a href={`mailto:${email}`} className="inline-flex min-h-9 items-center transition-colors hover:text-white">
                        {email}
                      </a>
                    </li>
                  )}
                  {phone && (
                    <li>
                      <a href={`tel:${phone.replace(/\s+/g, "")}`} className="inline-flex min-h-9 items-center transition-colors hover:text-white">
                        {phone}
                      </a>
                    </li>
                  )}
                  {address && <li className="whitespace-pre-line">{address}</li>}
                  {hours && <li className="text-sm text-white/60">{hours}</li>}
                </ul>
              ) : (
                <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-white/60">
                  Questions about a BANFF tyre? Send us a product enquiry.
                </p>
              )}
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                <Button href="/contact?type=wholesale#enquiry" variant="accent" arrow className="h-11! px-5!">
                  Wholesale enquiry
                </Button>
                <Link
                  href="/contact"
                  className="group inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-white transition-colors hover:text-white/75"
                >
                  Product enquiry <ArrowIcon />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-white/60 md:flex-row md:items-center md:justify-between">
            <span>© {year} BANFF Tyres. All rights reserved.</span>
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
          </div>
        </Container>
      </footer>
    </>
  );
}
