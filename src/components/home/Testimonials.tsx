import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function Testimonials() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          eyebrow="Testimonials"
          title="Trusted by Engineering Teams"
          description="Section scaffold ready for client testimonials."
        />
      </Container>
    </section>
  );
}
