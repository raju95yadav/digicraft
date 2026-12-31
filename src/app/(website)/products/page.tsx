import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

export default function ProductsPage() {
  return (
    <section className="section-padding">
      <Container className="space-y-12">
        <SectionHeading
          eyebrow="Products"
          title="Proprietary Digital Products"
          description="Tools and platforms engineered in-house by DigiCraft."
        />
        <div className="grid gap-6 md:grid-cols-3">
          <div id="digiflow" className="glass-surface glow-border rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-foreground">DigiFlow Studio</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Visual workflow orchestration for modern product teams.
            </p>
          </div>
          <div id="craftai" className="glass-surface glow-border rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-foreground">CraftAI Engine</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Enterprise AI gateway with observability and guardrails.
            </p>
          </div>
          <div id="cloudpulse" className="glass-surface glow-border rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-foreground">CloudPulse Monitor</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Real-time edge telemetry and latency diagnostics.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
