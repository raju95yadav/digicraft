"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Layers, Sparkles } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SERVICES_HERO_STATS } from "@/utils/services-data";

export function ServicesHero() {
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
            <Sparkles className="size-3.5" />
            <span>Full-Cycle Capabilities</span>
          </span>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Technology Services Engineered for{" "}
            <span className="text-gradient">Modern Scale</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            From web and mobile platforms to applied AI, cloud infrastructure,
            and SaaS systems—explore our 11 specialized engineering practices.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ size: "lg" }),
                "btn-premium group h-11 gap-2 rounded-xl px-6 text-sm font-semibold"
              )}
            >
              <span>Request a Proposal</span>
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <a
              href="#all-services"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "glow-border h-11 gap-2 rounded-xl px-6 text-sm font-medium"
              )}
            >
              <Layers className="size-4 text-brand-cyan" />
              <span>Browse All Services</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.14, ease: "easeOut" }}
          className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {SERVICES_HERO_STATS.map((stat) => (
            <div
              key={stat.label}
              className="glass-surface glow-border rounded-2xl p-5 text-center"
            >
              <p className="text-gradient font-mono text-2xl font-bold sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-foreground">
                {stat.label}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {stat.detail}
              </p>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
