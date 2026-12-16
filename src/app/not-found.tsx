import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Button from "@/components/Button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <PageHero
      compact
      eyebrow="404"
      title="We couldn’t find that page."
      description="The page may have moved, or the link may be incorrect."
    >
      <div className="mt-4 flex flex-wrap gap-3">
        <Button href="/" arrow>
          Back to home
        </Button>
        <Button href="/tyres" variant="secondary">
          Explore tyres
        </Button>
      </div>
    </PageHero>
  );
}
