"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ProjectRecord } from "@/utils/projects-data";

interface ProjectCardProps {
  project: ProjectRecord;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.24, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      className="glass-surface glow-border group flex flex-col overflow-hidden rounded-2xl transition-shadow duration-300 hover:shadow-xl hover:shadow-primary/10"
    >
      <Link
        href={`/projects/${project.slug}`}
        className="relative aspect-16/10 w-full overflow-hidden border-b border-border/70 bg-background/70"
      >
        <Image
          src={project.imageUrl}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
          <span className="rounded-full border border-border/80 bg-background/80 px-3 py-1 font-mono text-[11px] font-medium text-brand-cyan backdrop-blur-md">
            {project.category}
          </span>
          <span className="rounded-full border border-border/80 bg-background/80 px-2.5 py-1 font-mono text-[10px] text-muted-foreground backdrop-blur-md">
            {project.year}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <p className="font-mono text-[11px] text-muted-foreground">
            {project.client}
          </p>
          <h3 className="mt-1.5 text-lg font-semibold text-foreground transition-colors group-hover:text-brand-cyan">
            <Link href={`/projects/${project.slug}`}>{project.title}</Link>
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
              <span>Read case study</span>
              <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
