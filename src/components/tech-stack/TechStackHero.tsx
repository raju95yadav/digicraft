"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Cpu, Layers, Sparkles } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { TECH_STACK_CATEGORIES } from "@/utils/tech-stack-data";

interface TechStackHeroProps {
  techCount?: number;
}

export function TechStackHero({ techCount = 0 }: TechStackHeroProps) {
  const categoryCount = TECH_STACK_CATEGORIES.length - 1;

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
            <Cpu className="size-3.5" />
            <span>Technology Ecosystem</span>
          </span>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Our Engineering{" "}
            <span className="text-gradient">Tech Stack</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Every tool in our stack is chosen for developer velocity, type
            safety, security, and long-term production resilience.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#tech-explorer"
              className={cn(
                buttonVariants({ size: "lg" }),
                "btn-premium group h-11 gap-2 rounded-xl px-6 text-sm font-semibold"
              )}
            >
              <span>Explore Technologies</span>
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
              <span>Discuss Architecture</span>
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.14, ease: "easeOut" }}
          className="mx-auto mt-12 grid max-w-3xl gap-4 sm:grid-cols-3"
        >
          <div className="glass-surface glow-border rounded-2xl p-5 text-center">
            <p className="text-gradient font-mono text-3xl font-bold">
              {categoryCount}
            </p>
            <p className="mt-1 text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Specialized Categories
            </p>
          </div>
          <div className="glass-surface glow-border rounded-2xl p-5 text-center">
            <p className="text-gradient font-mono text-3xl font-bold">
              {techCount}
            </p>
            <p className="mt-1 text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Production Technologies
            </p>
          </div>
          <div className="glass-surface glow-border rounded-2xl p-5 text-center">
            <div className="flex items-center justify-center gap-1.5 text-brand-cyan">
              <Sparkles className="size-5" />
              <span className="font-mono text-2xl font-bold text-foreground">
                100%
              </span>
            </div>
            <p className="mt-1 text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Cloud &amp; Edge Ready
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
