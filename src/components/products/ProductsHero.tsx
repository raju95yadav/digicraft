"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Layers, Sparkles } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PRODUCTS_LIST } from "@/utils/products-data";

export function ProductsHero() {
  const liveCount = PRODUCTS_LIST.filter((p) => p.status === "Live").length;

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
            <span>DigiCraft Product Lab</span>
          </span>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Proprietary{" "}
            <span className="text-gradient">Digital Products</span>{" "}
            for Modern Teams
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Alongside client engineering, we build focused software tools—from
            Pixel and Excela to edge observability and UI kits.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#products-showcase"
              className={cn(
                buttonVariants({ size: "lg" }),
                "btn-premium group h-11 gap-2 rounded-xl px-6 text-sm font-semibold"
              )}
            >
              <span>Browse Products</span>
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
              <span>Request Product Demo</span>
            </Link>
          </div>

          <div className="mx-auto mt-12 grid max-w-xl grid-cols-3 gap-4">
            <div className="glass-surface rounded-2xl p-4">
              <p className="text-gradient font-mono text-2xl font-bold">
                {PRODUCTS_LIST.length}
              </p>
              <p className="mt-1 font-mono text-[11px] text-muted-foreground uppercase">
                Products
              </p>
            </div>
            <div className="glass-surface rounded-2xl p-4">
              <p className="text-gradient font-mono text-2xl font-bold">
                {liveCount}
              </p>
              <p className="mt-1 font-mono text-[11px] text-muted-foreground uppercase">
                Live Releases
              </p>
            </div>
            <div className="glass-surface rounded-2xl p-4">
              <p className="text-gradient font-mono text-2xl font-bold">
                API
              </p>
              <p className="mt-1 font-mono text-[11px] text-muted-foreground uppercase">
                First-Class
              </p>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
