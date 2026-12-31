import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

export default function ClientsPage() {
  return (
    <section className="section-padding">
      <Container>
        <SectionHeading
          eyebrow="Clients"
          title="Trusted by Forward-Thinking Teams"
          description="Long-term engineering partnerships across fintech, SaaS, AI, and enterprise platforms."
        />
      </Container>
    </section>
  );
}
