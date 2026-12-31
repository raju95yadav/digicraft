import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

export default function ServicesPage() {
  return (
    <section className="section-padding">
      <Container className="space-y-12">
        <SectionHeading
          eyebrow="Services"
          title="End-to-End Technology Capabilities"
          description="From full-stack web platforms and AI systems to cloud infrastructure and design systems."
        />
        <div className="grid gap-6 md:grid-cols-2">
          <div id="web-engineering" className="glass-surface glow-border rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-foreground">Web &amp; App Engineering</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              High-performance Next.js platforms, APIs, and full-stack applications.
            </p>
          </div>
          <div id="ai-systems" className="glass-surface glow-border rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-foreground">AI &amp; Intelligent Systems</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Custom LLM workflows, RAG pipelines, and enterprise automation.
            </p>
          </div>
          <div id="cloud-devops" className="glass-surface glow-border rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-foreground">Cloud &amp; DevOps</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Resilient infrastructure, CI/CD pipelines, and edge deployments.
            </p>
          </div>
          <div id="design-systems" className="glass-surface glow-border rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-foreground">Product Design Systems</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Accessible UI kits, motion craft, and scalable brand systems.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
