"use client";

import { usePathname } from "next/navigation";
import Button from "./Button";
import Container from "./Container";
import { Eyebrow } from "./SectionHeading";

/** Enquiry prompt above the footer. Hidden on the Contact page, which is the form itself. */
export default function FooterCta() {
  const pathname = usePathname();
  if (pathname === "/contact") return null;

  return (
    <section aria-labelledby="footer-cta-heading" className="bg-stone-100">
      <Container className="py-16 md:py-20">
        <div data-reveal className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="flex max-w-2xl flex-col gap-4">
            <Eyebrow>Product enquiry</Eyebrow>
            <h2
              id="footer-cta-heading"
              className="font-display text-[2.25rem] font-bold leading-[0.98] tracking-[-0.015em] text-ink text-balance sm:text-5xl"
            >
              Need help choosing a BANFF tyre<span className="text-banff-red">?</span>
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-stone-600 md:text-lg">
              Tell us your vehicle and current tyre size, and the BANFF team will point you to the right model.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Button href="/contact" variant="accent" size="lg" arrow>
              Product enquiry
            </Button>
            <Button href="/tyres" variant="secondary" size="lg">
              Explore tyres
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
