import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Terms of Service",
  description: "Standard terms governing the use of DigiCraft websites and services.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <section className="section-padding">
      <Container>
        <SectionHeading
          eyebrow="Legal"
          title="Terms of Service"
          description="Standard terms governing the use of DigiCraft websites and services."
        />
      </Container>
    </section>
  );
}
