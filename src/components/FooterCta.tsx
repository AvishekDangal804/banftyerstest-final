"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import Button from "./Button";
import Container from "./Container";

/**
 * Enquiry prompt above the footer. Hidden on the Contact page, which is the
 * form itself, and on About, which ends with its own partner call to action.
 */
export default function FooterCta() {
  const pathname = usePathname();
  if (pathname === "/contact" || pathname === "/about") return null;

  // On a tyre page (/tyres/<model>, not a range page) the prompt is about that model.
  const parts = pathname.split("/").filter(Boolean);
  const productSlug = parts.length === 2 && parts[0] === "tyres" ? parts[1] : null;
  // The homepage's closing call to action leads with wholesale enquiries.
  const isHome = pathname === "/";

  const copy = productSlug
    ? {
        heading: "Interested in this tyre?",
        text: "Send a product enquiry with your vehicle and tyre size, and the BANFF team will get back to you.",
        primary: { href: `/contact?product=${productSlug}`, label: "Enquire about this tyre" },
        secondary: { href: "/tyres", label: "Explore tyres" },
      }
    : isHome
      ? {
          heading: "Bring BANFF to your business.",
          text: "Retailers, workshops and fleet operators: talk to the BANFF team about wholesale supply.",
          primary: { href: "/contact?type=wholesale#enquiry", label: "Wholesale enquiry" },
          secondary: { href: "/contact", label: "Product enquiry" },
        }
      : {
          heading: "Need help choosing a BANFF tyre?",
          text: "Tell us your vehicle and current tyre size, and the BANFF team will point you to the right model.",
          primary: { href: "/contact", label: "Product enquiry" },
          secondary: { href: "/tyres", label: "Explore tyres" },
        };

  // Homepage: a larger close, with the tyre wall beside the red panel.
  if (isHome) {
    return (
      <section aria-labelledby="footer-cta-heading" className="bg-banff-red text-white">
        <div className="mx-auto grid max-w-[1920px] md:grid-cols-2">
          <div className="flex flex-col items-start justify-center px-5 py-10 sm:px-8 lg:py-14 lg:pl-[max(3rem,calc((min(100vw,1920px)-1320px)/2+3rem))]">
            <h2
              id="footer-cta-heading"
              className="max-w-[12ch] font-display text-[2.25rem] font-extrabold uppercase leading-[0.98] lg:text-[3.25rem]"
            >
              {copy.heading}
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed md:text-lg">{copy.text}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={copy.primary.href} surface="dark" size="lg" arrow>
                {copy.primary.label}
              </Button>
              <Button
                href={copy.secondary.href}
                variant="secondary"
                surface="dark"
                size="lg"
                className="border-white/70!"
              >
                {copy.secondary.label}
              </Button>
            </div>
          </div>
          <div className="relative">
            <div aria-hidden className="aspect-[16/10]" />
            <Image
              src="/images/about/retail.jpg"
              alt="Tyre store with rows of tyres on lit shelves"
              fill
              sizes="(min-width: 1920px) 960px, (min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="footer-cta-heading" className="relative isolate overflow-hidden bg-banff-red text-white">
      <Container className="py-6 md:py-9">
        <div data-reveal className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-8">
          <div className="flex flex-col gap-1">
            <h2
              id="footer-cta-heading"
              className="font-display text-[1.4rem] font-extrabold uppercase leading-[1] text-balance sm:text-[1.7rem]"
            >
              {copy.heading}
            </h2>
            <p className="max-w-2xl text-[14px] leading-relaxed md:text-[15px]">{copy.text}</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2.5">
            <Button
              href={copy.primary.href}
              variant="primary"
              surface="dark"
              arrow
              className="h-11! px-5! text-[14px]!"
            >
              {copy.primary.label}
            </Button>
            <Button href={copy.secondary.href} variant="secondary" surface="dark" className="h-11! px-5! text-[14px]!">
              {copy.secondary.label}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
