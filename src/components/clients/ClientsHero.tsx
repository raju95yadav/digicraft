"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Award, Users } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CLIENT_LOGOS, CLIENT_PROFILES, CLIENT_REVIEWS } from "@/utils/clients-data";

export function ClientsHero() {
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
            <Users className="size-3.5" />
            <span>Client Partnerships</span>
          </span>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Trusted by{" "}
            <span className="text-gradient">Ambitious Product Teams</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Explore sample client profiles, partner logos, and review cards
            structured with editable placeholder data ready for CMS or database
            integration.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ size: "lg" }),
                "btn-premium group h-11 gap-2 rounded-xl px-6 text-sm font-semibold"
              )}
            >
              <span>Become a Partner</span>
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/projects"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "glow-border h-11 gap-2 rounded-xl px-6 text-sm font-medium"
              )}
            >
              <Award className="size-4 text-brand-cyan" />
              <span>View Case Studies</span>
            </Link>
          </div>

          <div className="mx-auto mt-12 grid max-w-xl grid-cols-3 gap-4">
            <div className="glass-surface rounded-2xl p-4">
              <p className="text-gradient font-mono text-2xl font-bold">
                {CLIENT_LOGOS.length}
              </p>
              <p className="mt-1 font-mono text-[11px] text-muted-foreground uppercase">
                Sample Partners
              </p>
            </div>
            <div className="glass-surface rounded-2xl p-4">
              <p className="text-gradient font-mono text-2xl font-bold">
                {CLIENT_PROFILES.length}
              </p>
              <p className="mt-1 font-mono text-[11px] text-muted-foreground uppercase">
                Client Profiles
              </p>
            </div>
            <div className="glass-surface rounded-2xl p-4">
              <p className="text-gradient font-mono text-2xl font-bold">
                {CLIENT_REVIEWS.length}
              </p>
              <p className="mt-1 font-mono text-[11px] text-muted-foreground uppercase">
                Review Cards
              </p>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
