import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

export default function ContactPage() {
  return (
    <section className="section-padding">
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="Start a Project with DigiCraft"
          description="Tell us about your product vision, timeline, and engineering goals."
        />
      </Container>
    </section>
  );
}
