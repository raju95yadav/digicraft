"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Layers, Sparkles } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const SETUP_CHECKS = [
  "Next.js App Router + TypeScript",
  "Tailwind CSS v4 Design System",
  "shadcn/ui + Lucide React + Framer Motion",
  "Modular Architecture & API Scaffolds",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 -z-10 opacity-60" />
      <div className="pointer-events-none absolute top-0 left-1/2 -z-10 h-96 w-192 -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />

      <Container>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/70 px-3.5 py-1.5 font-mono text-xs text-brand-cyan">
            <Sparkles className="size-3.5" />
            <span>Project Architecture Initialized</span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            Engineering{" "}
            <span className="text-gradient">Digital Products</span>{" "}
            with Precision
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            DigiCraft foundation is configured and ready. Reusable layout
            primitives, design tokens, routing groups, models, and API
            scaffolds are in place.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/services"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-11 gap-2 rounded-xl px-6 text-sm font-medium"
              )}
            >
              <span>Explore Capabilities</span>
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-11 gap-2 rounded-xl px-6 text-sm font-medium"
              )}
            >
              <Layers className="size-4 text-brand-cyan" />
              <span>Start a Project</span>
            </Link>
          </div>

          <div className="mt-12 grid gap-3 text-left sm:grid-cols-2">
            {SETUP_CHECKS.map((item) => (
              <div
                key={item}
                className="glass-surface flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm text-foreground/90"
              >
                <CheckCircle2 className="size-4 shrink-0 text-brand-cyan" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
