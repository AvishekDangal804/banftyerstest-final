"use client";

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

  return (
    <section aria-labelledby="footer-cta-heading" className="relative isolate overflow-hidden bg-banff-red text-white">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(90%_160%_at_85%_50%,#e8333a_0%,#d71920_40%,#a8121a_100%)]"
      />
      <Container className="py-6 md:py-9">
        <div data-reveal className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-8">
          <div className="flex flex-col gap-1">
            <h2
              id="footer-cta-heading"
              className="font-display text-[1.4rem] font-extrabold uppercase leading-[1] text-balance sm:text-[1.7rem]"
            >
              {productSlug ? "Interested in this tyre?" : "Need help choosing a BANFF tyre?"}
            </h2>
            <p className="max-w-2xl text-[14px] leading-relaxed text-white/85 md:text-[15px]">
              {productSlug
                ? "Send a product enquiry with your vehicle and tyre size, and the BANFF team will get back to you."
                : "Tell us your vehicle and current tyre size, and the BANFF team will point you to the right model."}
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2.5">
            <Button
              href={productSlug ? `/contact?product=${productSlug}` : "/contact"}
              variant="primary"
              surface="dark"
              arrow
              className="h-11! px-5! text-[14px]!"
            >
              {productSlug ? "Enquire about this tyre" : "Product enquiry"}
            </Button>
            <Button href="/tyres" variant="secondary" surface="dark" className="h-11! px-5! text-[14px]!">
              Explore tyres
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
