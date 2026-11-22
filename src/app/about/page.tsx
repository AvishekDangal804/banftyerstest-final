import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import FeatureBlock from "@/components/FeatureBlock";
import CTASection from "@/components/CTASection";
import Button from "@/components/Button";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About BANFF",
  description: "About BANFF — a tyre brand with its own range of BANFF tyres, and BANFF Wheels to follow.",
  path: "/about",
});

const pendingTopics = [
  { title: "[Company background]", description: "[Pending: who is behind BANFF and when the brand was established.]" },
  { title: "[Design & manufacturing]", description: "[Pending: where BANFF tyres are designed, manufactured and tested.]" },
  { title: "[Quality & standards]", description: "[Pending: verified certifications and quality standards, if any.]" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About BANFF"
        title="A tyre brand of its own."
        description="BANFF is a tyre brand. Every tyre on this site is a BANFF product, sold under the BANFF name."
        image={{ src: "/images/hero-fleet.jpg", alt: "Four 4x4 vehicles in BANFF livery fitted with BANFF tyres", position: "75% 55%" }}
      />

      <Section tone="white" aria-labelledby="brand-heading">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-6 lg:col-span-6">
            <SectionHeading id="brand-heading" eyebrow="The brand" heading="BANFF Tyres, with BANFF Wheels to come." />
            <p className="text-base leading-relaxed text-grey-600 md:text-lg">
              BANFF currently offers its own range of tyres, presented on this site by range and by model. BANFF Wheels
              is in development and will be added to the line-up in the future.
            </p>
            <p className="pending text-base leading-relaxed text-grey-600">
              [Brand story pending: the origin of the BANFF name, the brand&apos;s mission and its values — to be
              supplied by BANFF.]
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button href="/tyres">Explore BANFF tyres</Button>
              <Button href="/wheels" variant="secondary">
                BANFF Wheels
              </Button>
            </div>
          </div>
          <figure className="relative aspect-[4/3] overflow-hidden rounded-xl lg:col-span-6">
            <Image
              src="/images/fleet-landcruiser.jpg"
              alt="White SUV in BANFF livery fitted with BANFF tyres"
              fill
              sizes="(min-width: 1024px) 600px, 100vw"
              className="object-cover"
            />
          </figure>
        </div>
      </Section>

      <Section tone="grey" aria-labelledby="identity-heading">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="order-2 flex items-center justify-center rounded-xl bg-navy-950 p-10 md:p-16 lg:order-1 lg:col-span-6">
            <Image
              src="/logo.png"
              alt="The BANFF Tyres & Wheels logo"
              width={1397}
              height={318}
              sizes="(min-width: 1024px) 480px, 80vw"
              className="h-auto w-full max-w-md"
            />
          </div>
          <div className="order-1 flex flex-col gap-6 lg:order-2 lg:col-span-6">
            <SectionHeading id="identity-heading" eyebrow="Identity" heading="One mark, from logo to sidewall." />
            <p className="text-base leading-relaxed text-grey-600 md:text-lg">
              The BANFF mark pairs a tyre tread with the BANFF &ldquo;B&rdquo;, finished in the brand&apos;s navy, green
              and bright blue. The same identity appears on BANFF vehicles and on the sidewall of BANFF tyres.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="white" aria-labelledby="details-heading">
        <SectionHeading
          id="details-heading"
          eyebrow="More about BANFF"
          heading="Company details"
          description={<span className="pending">[This section will be completed with verified company information.]</span>}
        />
        <div className="mt-12 grid gap-x-8 gap-y-10 md:grid-cols-3">
          {pendingTopics.map((topic) => (
            <FeatureBlock key={topic.title} title={topic.title} description={topic.description} />
          ))}
        </div>
      </Section>

      <CTASection
        eyebrow="Get in touch"
        title="Want to know more about BANFF?"
        description="Send us a general or product enquiry."
        cta={{ label: "Contact BANFF", href: "/contact" }}
        image={{ src: "/images/fleet-defender.jpg", alt: "" }}
      />
    </>
  );
}
