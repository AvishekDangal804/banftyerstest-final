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
    <section aria-labelledby="footer-cta-heading" className="relative isolate overflow-hidden bg-banff-red text-white">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(90%_160%_at_85%_50%,#e8333a_0%,#d71920_40%,#a8121a_100%)]"
      />
      <Container className="py-12 md:py-14">
        <div data-reveal className="flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
          <div className="flex max-w-2xl flex-col gap-3">
            <Eyebrow surface="dark" className="text-white/85 [&>span:first-child]:bg-white">
              Product enquiry
            </Eyebrow>
            <h2
              id="footer-cta-heading"
              className="font-display text-[2.25rem] font-extrabold uppercase leading-[0.95] text-balance sm:text-[3rem]"
            >
              Need help choosing a BANFF tyre?
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
              Tell us your vehicle and current tyre size, and the BANFF team will point you to the right model.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Button href="/contact" variant="primary" surface="dark" size="lg" arrow className="font-display uppercase tracking-[0.08em]">
              Product enquiry
            </Button>
            <Button href="/tyres" variant="secondary" surface="dark" size="lg" className="font-display uppercase tracking-[0.08em]">
              Explore tyres
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
