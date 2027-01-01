import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description: "How DigiCraft collects, processes, and safeguards information.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <section className="section-padding">
      <Container>
        <SectionHeading
          eyebrow="Legal"
          title="Privacy Policy"
          description="How DigiCraft collects, processes, and safeguards information."
        />
      </Container>
    </section>
  );
}
