import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function Services() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          eyebrow="Services"
          title="Full-Cycle Digital Engineering"
          description="Section scaffold ready for service offerings."
        />
      </Container>
    </section>
  );
}
