"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Mail, Sparkles } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SITE_CONFIG } from "@/utils/constants";

export function ContactCTA() {
  return (
    <section className="section-padding border-t border-border/60">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="glass-surface relative overflow-hidden rounded-3xl p-8 sm:p-12 lg:p-16"
        >
          <div className="bg-grid-pattern pointer-events-none absolute inset-0 -z-10 opacity-40" />
          <div className="pointer-events-none absolute -top-24 -right-24 -z-10 h-72 w-72 rounded-full bg-brand-cyan/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 -z-10 h-72 w-72 rounded-full bg-brand-indigo/20 blur-3xl" />

          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-cyan/30 bg-secondary/80 px-3.5 py-1 font-mono text-xs text-brand-cyan">
              <Sparkles className="size-3.5" />
              <span>Ready to Build</span>
            </span>

            <h2 className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Let&apos;s Architect Your Next{" "}
              <span className="text-gradient">Digital Product</span>
            </h2>

            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Have a product roadmap, AI initiative, or platform modernization in
              mind? Share your goals and we will map out a clear technical plan.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "btn-premium group h-12 gap-2 rounded-xl px-7 text-sm font-semibold"
                )}
              >
                <span>Start a Conversation</span>
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "glow-border h-12 gap-2 rounded-xl bg-background/60 px-6 text-sm font-medium backdrop-blur-sm"
                )}
              >
                <Mail className="size-4 text-brand-cyan" />
                <span>{SITE_CONFIG.email}</span>
              </a>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
