import type { Metadata } from "next";
import { ContactCTA } from "@/components/home/ContactCTA";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";
import { ProjectsHero } from "@/components/projects/ProjectsHero";
import { getProjectsData } from "@/lib/data-service";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore DigiCraft's engineering portfolio across fintech, AI & SaaS, e-commerce, cloud infrastructure, and edtech.",
};

export default async function ProjectsPage() {
  const projects = await getProjectsData();

  return (
    <>
      <ProjectsHero />
      <ProjectsExplorer projects={projects} />
      <ContactCTA />
    </>
  );
}
