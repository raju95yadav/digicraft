import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function Products() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          eyebrow="Products"
          title="Proprietary Digital Products"
          description="Section scaffold ready for product suite."
        />
      </Container>
    </section>
  );
}
