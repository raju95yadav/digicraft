"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ABOUT_INTRO, ABOUT_STATS } from "@/utils/about-data";

export function AboutHero() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 -z-10 opacity-50" />
      <div className="pointer-events-none absolute top-0 left-1/2 -z-10 h-96 w-192 -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />

      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/30 bg-secondary/80 px-3.5 py-1 font-mono text-xs font-medium text-brand-cyan">
              <Sparkles className="size-3.5" />
              <span>{ABOUT_INTRO.eyebrow}</span>
            </span>

            <h1 className="mt-5 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:leading-[1.1]">
              {ABOUT_INTRO.title}
            </h1>

            <p className="mt-5 text-lg leading-relaxed text-brand-cyan/90">
              {ABOUT_INTRO.subtitle}
            </p>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {ABOUT_INTRO.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {ABOUT_INTRO.highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 text-sm font-medium text-foreground/90"
                >
                  <CheckCircle2 className="size-4 shrink-0 text-brand-cyan" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "btn-premium group h-11 gap-2 rounded-xl px-6 text-sm font-semibold"
                )}
              >
                <span>Work With Us</span>
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/projects"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "glow-border h-11 rounded-xl px-6 text-sm font-medium"
                )}
              >
                View Case Studies
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: "easeOut" }}
            className="grid gap-4 sm:grid-cols-2 lg:col-span-5"
          >
            {ABOUT_STATS.map((stat) => (
              <div
                key={stat.label}
                className="glass-surface glow-border rounded-2xl p-6"
              >
                <p className="text-gradient font-mono text-3xl font-bold sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-semibold text-foreground">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {stat.detail}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
