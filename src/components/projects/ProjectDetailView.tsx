"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Container } from "@/components/shared/Container";
import { ShareButtons } from "@/components/shared/ShareButtons";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ProjectRecord } from "@/utils/projects-data";

interface ProjectDetailViewProps {
  project: ProjectRecord;
  relatedProjects: ProjectRecord[];
}

export function ProjectDetailView({
  project,
  relatedProjects,
}: ProjectDetailViewProps) {
  return (
    <>
      <section className="relative overflow-hidden py-16 sm:py-24">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 -z-10 opacity-45" />
        <div className="pointer-events-none absolute top-0 left-1/2 -z-10 h-88 w-176 -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />

        <Container>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-brand-cyan"
          >
            <ArrowLeft className="size-4" />
            <span>Back to portfolio</span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="mt-8"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-brand-cyan/30 bg-secondary/80 px-3 py-1 font-mono text-xs text-brand-cyan">
                {project.category}
              </span>
              <span className="font-mono text-xs text-muted-foreground">
                {project.client} &middot; {project.year}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              {project.title}
            </h1>

            <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {project.summary}
            </p>

            <div className="relative mt-10 aspect-16/9 w-full overflow-hidden rounded-3xl border border-border/80 bg-card/60">
              <Image
                src={project.imageUrl}
                alt={project.title}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1216px"
                className="object-cover"
              />
            </div>

            <div className="mt-12 grid items-start gap-8 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-8">
                <div className="glass-surface rounded-2xl p-6 sm:p-8">
                  <h2 className="text-lg font-semibold text-foreground">
                    The Challenge
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {project.challenge}
                  </p>
                </div>

                <div className="glass-surface rounded-2xl p-6 sm:p-8">
                  <h2 className="text-lg font-semibold text-foreground">
                    Architecture &amp; Solution
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {project.solution}
                  </p>
                </div>

                <div className="glass-surface rounded-2xl p-6 sm:p-8">
                  <h2 className="text-lg font-semibold text-foreground">
                    Key Outcomes
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {project.impact.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-foreground/90"
                      >
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand-cyan" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <aside className="glass-surface glow-border rounded-3xl p-6 sm:p-8 lg:sticky lg:top-24 lg:col-span-4">
                <p className="font-mono text-xs font-semibold tracking-wider text-brand-cyan uppercase">
                  Technology Stack
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-border/80 bg-secondary/80 px-3 py-1 font-mono text-xs text-foreground/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-8 space-y-3 border-t border-border/70 pt-6">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "btn-premium h-11 w-full gap-2 rounded-xl text-sm font-semibold"
                    )}
                  >
                    <span>Visit Live Overview</span>
                    <ExternalLink className="size-4" />
                  </a>
                  <Link
                    href="/contact"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "lg" }),
                      "glow-border group h-11 w-full gap-2 rounded-xl text-sm font-medium"
                    )}
                  >
                    <span>Build Something Similar</span>
                    <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>

                <div className="mt-6 border-t border-border/70 pt-5">
                  <ShareButtons
                    title={`${project.title} — DigiCraft Case Study`}
                    path={`/projects/${project.slug}`}
                  />
                </div>
              </aside>
            </div>
          </motion.div>
        </Container>
      </section>

      {relatedProjects.length > 0 ? (
        <section className="section-padding border-t border-border/60 bg-card/20">
          <Container>
            <h2 className="text-2xl font-bold text-foreground">
              More Case Studies
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.map((rel) => (
                <ProjectCard key={rel.slug} project={rel} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}
    </>
  );
}
