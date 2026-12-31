import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

export default function AboutPage() {
  return (
    <section className="section-padding">
      <Container>
        <SectionHeading
          eyebrow="About DigiCraft"
          title="Engineering Digital Excellence"
          description="We partner with ambitious teams to architect, design, and ship resilient digital products."
        />
      </Container>
    </section>
  );
}
