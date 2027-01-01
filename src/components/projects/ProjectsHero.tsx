"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, FolderKanban, Layers } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PROJECT_CATEGORIES } from "@/utils/projects-data";

interface ProjectsHeroProps {
  totalCount?: number;
}

export function ProjectsHero({ totalCount = 0 }: ProjectsHeroProps) {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 -z-10 opacity-50" />
      <div className="pointer-events-none absolute top-0 left-1/2 -z-10 h-96 w-192 -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />

      <Container>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/30 bg-secondary/80 px-3.5 py-1 font-mono text-xs font-medium text-brand-cyan">
            <FolderKanban className="size-3.5" />
            <span>Engineering Portfolio</span>
          </span>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Selected{" "}
            <span className="text-gradient">Projects &amp; Case Studies</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Explore our architectures across fintech, AI copilots, headless
            commerce, cloud infrastructure, and learning platforms.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#projects-portfolio"
              className={cn(
                buttonVariants({ size: "lg" }),
                "btn-premium group h-11 gap-2 rounded-xl px-6 text-sm font-semibold"
              )}
            >
              <span>Explore Portfolio</span>
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "glow-border h-11 gap-2 rounded-xl px-6 text-sm font-medium"
              )}
            >
              <Layers className="size-4 text-brand-cyan" />
              <span>Start a Similar Build</span>
            </Link>
          </div>

          <div className="mx-auto mt-12 grid max-w-xl grid-cols-3 gap-4">
            <div className="glass-surface rounded-2xl p-4">
              <p className="text-gradient font-mono text-2xl font-bold">
                {totalCount}
              </p>
              <p className="mt-1 font-mono text-[11px] text-muted-foreground uppercase">
                Case Studies
              </p>
            </div>
            <div className="glass-surface rounded-2xl p-4">
              <p className="text-gradient font-mono text-2xl font-bold">
                {PROJECT_CATEGORIES.length - 1}
              </p>
              <p className="mt-1 font-mono text-[11px] text-muted-foreground uppercase">
                Industries
              </p>
            </div>
            <div className="glass-surface rounded-2xl p-4">
              <p className="text-gradient font-mono text-2xl font-bold">
                100%
              </p>
              <p className="mt-1 font-mono text-[11px] text-muted-foreground uppercase">
                Custom Built
              </p>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
