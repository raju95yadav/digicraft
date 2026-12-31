"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Layers, ShieldCheck, Sparkles, Terminal, Zap } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const CAPABILITY_PILLS = [
  { icon: Zap, label: "Next.js & Edge Platforms" },
  { icon: Sparkles, label: "Applied AI Systems" },
  { icon: ShieldCheck, label: "Enterprise Security" },
  { icon: Terminal, label: "Cloud-Native DevOps" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32 lg:py-36">
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 -z-10 opacity-55" />
      <div className="pointer-events-none absolute top-0 left-1/2 -z-10 h-112 w-208 -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />
      <div className="pointer-events-none absolute right-0 bottom-0 -z-10 h-72 w-72 rounded-full bg-brand-cyan/10 blur-3xl" />

      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-cyan/25 bg-secondary/75 px-4 py-1.5 font-mono text-xs font-medium text-brand-cyan shadow-sm"
          >
            <Sparkles className="size-3.5" />
            <span>Digital Product Engineering Studio</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
            className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl lg:leading-[1.08]"
          >
            We Craft{" "}
            <span className="text-gradient">Intelligent Software</span>{" "}
            Built to Scale
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: "easeOut" }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg lg:text-xl"
          >
            DigiCraft partners with ambitious founders and engineering teams to
            architect high-velocity web platforms, AI-native products, and
            refined design systems.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: "easeOut" }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
          >
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ size: "lg" }),
                "btn-premium group h-12 gap-2 rounded-xl px-7 text-sm font-semibold"
              )}
            >
              <span>Start a Project</span>
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/services"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "glow-border h-12 gap-2 rounded-xl bg-card/60 px-7 text-sm font-medium backdrop-blur-sm"
              )}
            >
              <Layers className="size-4 text-brand-cyan" />
              <span>Explore Services</span>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.34, ease: "easeOut" }}
            className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {CAPABILITY_PILLS.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="glass-surface glow-border flex items-center justify-center gap-2 rounded-xl px-3 py-3 text-xs font-medium text-foreground/90 sm:text-sm"
              >
                <Icon className="size-4 shrink-0 text-brand-cyan" />
                <span className="truncate">{label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
