import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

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
