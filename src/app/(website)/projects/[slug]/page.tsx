import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactCTA } from "@/components/home/ContactCTA";
import { ProjectDetailView } from "@/components/projects/ProjectDetailView";
import { getProjectBySlug, PROJECTS_LIST } from "@/utils/projects-data";

export function generateStaticParams() {
  return PROJECTS_LIST.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = PROJECTS_LIST.filter(
    (item) => item.slug !== project.slug
  ).slice(0, 3);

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
