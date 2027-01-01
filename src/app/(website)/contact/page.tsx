import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactInfo } from "@/components/contact/ContactInfo";
import { Container } from "@/components/shared/Container";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with DigiCraft to discuss your web, mobile, AI, cloud, or design system project.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <section className="section-padding border-t border-border/60 bg-card/20">
        <Container>
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
            <div className="lg:col-span-5">
              <ContactInfo />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
