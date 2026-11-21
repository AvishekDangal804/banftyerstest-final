import type { Metadata } from "next";
import Container from "@/components/Container";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact | BANFF Tyres",
  description: "Get in touch with BANFF Tyres.",
};

export default function ContactPage() {
  return (
    <>
      <section className="flex min-h-[35vh] items-center bg-navy-900 pt-32">
        <Container>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-green">
            Contact
          </span>
          <h1 className="mt-4 font-heading text-4xl font-bold text-white md:text-5xl">
            Get in touch
          </h1>
        </Container>
      </section>

      <section className="py-section-mobile md:py-section-tablet lg:py-section">
        <Container>
          <div className="grid gap-16 md:grid-cols-2">
            <div className="flex flex-col gap-4">
              <h2 className="font-heading text-xl font-bold text-ink">
                Contact details
              </h2>
              <p className="text-sm text-grey-600">
                [Phone, email and address pending — to be confirmed with verified
                BANFF business details.]
              </p>
            </div>
            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  );
}
