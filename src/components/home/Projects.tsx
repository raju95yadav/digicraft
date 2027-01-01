"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ProjectRecord } from "@/utils/projects-data";

interface ProjectsProps {
  projects: ProjectRecord[];
}

export function Projects({ projects }: ProjectsProps) {
  return (
    <section
      id="projects"
      className="section-padding border-t border-border/60 bg-card/20"
    >
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            eyebrow="Selected Work"
            title="Recent Projects & Case Studies"
            description="Architectures showcasing our web, AI, and commerce engineering work."
          />
          <Link
            href="/projects"
            className={cn(
              buttonVariants({ variant: "outline", size: "default" }),
              "glow-border shrink-0 gap-2 rounded-xl"
            )}
          >
            <span>View All Projects</span>
            <ArrowRight className="size-4 text-brand-cyan" />
          </Link>
        </div>

        {projects.length === 0 ? (
          <div className="glass-surface mx-auto mt-12 max-w-lg rounded-2xl p-8 text-center">
            <p className="text-sm font-medium text-foreground">
              No projects published yet.
            </p>
            <p className="mt-1.5 text-xs text-muted-foreground">
              Add projects in the Admin Dashboard to showcase your portfolio.
            </p>
          </div>
        ) : (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((project, index) => (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                whileHover={{ y: -4 }}
                className="glass-surface glow-border group flex flex-col overflow-hidden rounded-2xl"
              >
                <div className="relative aspect-16/10 w-full overflow-hidden border-b border-border/70 bg-background/70">
                  <Image
                    src={project.imageUrl}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full border border-border/80 bg-background/80 px-3 py-1 font-mono text-[11px] font-medium text-brand-cyan backdrop-blur-md">
                    {project.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="font-mono text-[11px] text-muted-foreground">
                      {project.client}
                    </p>
                    <h3 className="mt-1.5 text-lg font-semibold text-foreground transition-colors group-hover:text-brand-cyan">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-border/80 bg-secondary/70 px-2.5 py-0.5 font-mono text-[11px] text-foreground/85"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="border-t border-border/70 pt-3">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-cyan transition-colors hover:text-foreground"
                      >
                        <span>View case study</span>
                        <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
