"use client";

import { motion } from "framer-motion";
import { Clock, MessageSquare } from "lucide-react";
import { Container } from "@/components/shared/Container";

export function ContactHero() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24">
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 -z-10 opacity-50" />
      <div className="pointer-events-none absolute top-0 left-1/2 -z-10 h-88 w-176 -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />

      <Container>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-cyan/30 bg-secondary/80 px-3.5 py-1 font-mono text-xs font-medium text-brand-cyan">
            <MessageSquare className="size-3.5" />
            <span>Start a Conversation</span>
          </span>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Let&apos;s Build Something{" "}
            <span className="text-gradient">Remarkable</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Share your project scope, technical goals, or partnership inquiry.
            Our engineering team will review your note and respond promptly.
          </p>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/60 px-4 py-1.5 font-mono text-xs text-muted-foreground">
            <Clock className="size-3.5 text-brand-cyan" />
            <span>Typical response time: within 1 business day</span>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
