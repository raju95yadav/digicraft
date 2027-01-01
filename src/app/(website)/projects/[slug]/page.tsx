import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactCTA } from "@/components/home/ContactCTA";
import { ProjectDetailView } from "@/components/projects/ProjectDetailView";
import { getProjectDetailBySlug, getProjectsData } from "@/lib/data-service";
import { createPageMetadata } from "@/lib/seo";
import { PROJECTS_LIST } from "@/utils/projects-data";

export function generateStaticParams() {
  return PROJECTS_LIST.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectDetailBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return createPageMetadata({
    title: project.title,
    description: project.summary,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectDetailPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const [project, allProjects] = await Promise.all([
    getProjectDetailBySlug(slug),
    getProjectsData(),
  ]);

  if (!project) {
    notFound();
  }

  const relatedProjects = allProjects
    .filter((item) => item.slug !== project.slug)
    .slice(0, 3);

  return (
    <>
      <ProjectDetailView
        project={project}
        relatedProjects={relatedProjects}
      />
      <ContactCTA />
    </>
  );
}
