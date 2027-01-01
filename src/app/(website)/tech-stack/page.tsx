import type { Metadata } from "next";
import { ContactCTA } from "@/components/home/ContactCTA";
import { TechStackExplorer } from "@/components/tech-stack/TechStackExplorer";
import { TechStackHero } from "@/components/tech-stack/TechStackHero";

export const metadata: Metadata = {
  title: "Tech Stack",
  description:
    "Explore DigiCraft's full technology ecosystem across Frontend, Mobile, Backend, Databases, Cloud, AI, Data Science, Design, Testing, Security, Messaging, CMS, Blockchain, Monitoring, and Collaboration.",
};

export default function TechStackPage() {
  return (
    <>
      <TechStackHero />
      <TechStackExplorer />
      <ContactCTA />
    </>
  );
}
