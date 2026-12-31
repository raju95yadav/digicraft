import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

export default function ProjectsPage() {
  return (
    <section className="section-padding">
      <Container>
        <SectionHeading
          eyebrow="Projects"
          title="Selected Case Studies"
          description="Explore how we help high-growth startups and enterprises launch mission-critical software."
        />
      </Container>
    </section>
  );
}
