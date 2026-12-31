import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function Projects() {
  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          eyebrow="Projects"
          title="Selected Case Studies"
          description="Section scaffold ready for featured client projects."
        />
      </Container>
    </section>
  );
}
