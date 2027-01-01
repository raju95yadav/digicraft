import { ContactCTA } from "@/components/home/ContactCTA";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";
import { ProjectsHero } from "@/components/projects/ProjectsHero";
import { getProjectsData } from "@/lib/data-service";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Projects",
  description:
    "Explore DigiCraft's engineering portfolio across fintech, AI & SaaS, e-commerce, cloud infrastructure, and edtech.",
  path: "/projects",
});

export default async function ProjectsPage() {
  const projects = await getProjectsData();

  return (
    <>
      <ProjectsHero totalCount={projects.length} />
      <ProjectsExplorer projects={projects} />
      <ContactCTA />
    </>
  );
}
