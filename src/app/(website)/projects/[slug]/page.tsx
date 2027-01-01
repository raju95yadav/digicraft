import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactCTA } from "@/components/home/ContactCTA";
import { ProjectDetailView } from "@/components/projects/ProjectDetailView";
import { getProjectDetailBySlug, getProjectsData } from "@/lib/data-service";
import { createPageMetadata } from "@/lib/seo";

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

async function ProjectDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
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
    <ProjectDetailView
      project={project}
      relatedProjects={relatedProjects}
    />
  );
}

export default function ProjectDetailPage({
  params,
}: PageProps<"/projects/[slug]">) {
  return (
    <>
      <Suspense
        fallback={
          <div className="py-24 text-center text-sm text-muted-foreground">
            Loading project case study...
          </div>
        }
      >
        <ProjectDetailContent params={params} />
      </Suspense>
      <ContactCTA />
    </>
  );
}
