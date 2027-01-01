import type { Metadata } from "next";
import { ContactCTA } from "@/components/home/ContactCTA";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";
import { ProjectsHero } from "@/components/projects/ProjectsHero";
import { PROJECTS_LIST } from "@/utils/projects-data";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore DigiCraft's engineering portfolio across fintech, AI & SaaS, e-commerce, cloud infrastructure, and edtech.",
};

export default function ProjectsPage() {
  return (
    <>
      <ProjectsHero />
      <ProjectsExplorer projects={PROJECTS_LIST} />
      <ContactCTA />
    </>
  );
}
