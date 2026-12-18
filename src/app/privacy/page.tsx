import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy policy",
  description: "How BANFF Tyres handles the details you send through the website enquiry form.",
  path: "/privacy",
});

/*
 * REVIEW REQUIRED: this page only describes what the website's enquiry form
 * actually collects and does. It is not a complete privacy policy. BANFF
 * management (and ideally a legal adviser) should replace or approve it
 * before launch. See docs/CONTENT-REQUIRED.md.
 */
export default function PrivacyPage() {
  const email = site.contact.email;

  return (
    <>
      <PageHero
        compact
        eyebrow="Privacy"
        title="Privacy policy."
        description="How BANFF Tyres handles the details you send through this website."
      />
      <Section tone="white">
        <div className="flex max-w-3xl flex-col gap-8 text-base leading-relaxed text-stone-600 md:text-lg [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:uppercase [&_h2]:leading-none [&_h2]:text-ink">
          <div className="flex flex-col gap-3">
            <h2>What we collect</h2>
            <p>
              When you send an enquiry through our{" "}
              <Link href="/contact" className="font-semibold text-ink underline underline-offset-4 hover:text-banff-red">
                contact form
              </Link>
              , we receive the details you enter: your name, email address and message, plus any optional details you
              choose to give (business name, phone number, state or territory, enquiry type, tyre category, vehicle
              and tyre size, and the product you asked about).
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <h2>How we use it</h2>
            <p>
              We use these details to read and respond to your enquiry. Your enquiry is sent to the BANFF Tyres team
              by email, using an email delivery service.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <h2>Accessing or correcting your details</h2>
            <p>
              To ask about the details you have sent us, or to have them corrected,{" "}
              {email ? (
                <>
                  email{" "}
                  <a
                    href={`mailto:${email}`}
                    className="font-semibold text-ink underline underline-offset-4 hover:text-banff-red"
                  >
                    {email}
                  </a>
                  .
                </>
              ) : (
                <>
                  contact us through the{" "}
                  <Link href="/contact" className="font-semibold text-ink underline underline-offset-4 hover:text-banff-red">
                    contact page
                  </Link>
                  .
                </>
              )}
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
