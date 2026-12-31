import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

export default function TechStackPage() {
  return (
    <section className="section-padding">
      <Container>
        <SectionHeading
          eyebrow="Tech Stack"
          title="Modern Cloud, Web & AI Architecture"
          description="Built on proven, high-velocity technologies including Next.js, TypeScript, Tailwind CSS, Node.js, and cloud-native infrastructure."
        />
      </Container>
    </section>
  );
}
