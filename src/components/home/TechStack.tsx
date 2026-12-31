"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { TECH_CATEGORIES } from "@/utils/home-data";

export function TechStack() {
  const [activeId, setActiveId] = useState(TECH_CATEGORIES[0].id);
  const activeCategory =
    TECH_CATEGORIES.find((cat) => cat.id === activeId) ?? TECH_CATEGORIES[0];

  return (
    <section
      id="tech-stack"
      className="section-padding border-t border-border/60 bg-card/20"
    >
      <Container>
        <SectionHeading
          eyebrow="Technology Stack"
          title="Modern Foundations for Durable Software"
          description="Select a layer of our stack to explore the battle-tested frameworks and cloud infrastructure powering our builds."
        />

        {/* Category Selector Tabs */}
        <div
          role="tablist"
          aria-label="Technology Stack Categories"
          className="mx-auto mt-12 flex max-w-3xl flex-wrap items-center justify-center gap-2 rounded-2xl border border-border/80 bg-card/60 p-1.5 backdrop-blur-md"
        >
          {TECH_CATEGORIES.map((category) => {
            const isActive = category.id === activeId;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(category.id)}
                className={cn(
                  "relative rounded-xl px-4 py-2 text-xs font-medium transition-colors sm:text-sm",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="techstack-active-tab"
                    className="absolute inset-0 -z-10 rounded-xl border border-brand-cyan/30 bg-secondary"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  />
                ) : null}
                <span>{category.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Category Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="mt-10"
          >
            <p className="mb-6 text-center text-sm text-muted-foreground">
              {activeCategory.description}
            </p>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {activeCategory.items.map((tech) => (
                <div
                  key={tech.name}
                  className="glass-surface glow-border flex items-center justify-between gap-4 rounded-2xl p-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-brand-cyan/25 bg-primary/10 text-brand-cyan">
                      <Check className="size-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {tech.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {tech.role}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-border bg-secondary/80 px-2.5 py-0.5 font-mono text-[11px] text-brand-cyan">
                    {tech.badge}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 text-center">
          <Link
            href="/tech-stack"
            className={cn(
              buttonVariants({ variant: "outline", size: "default" }),
              "glow-border gap-2 rounded-xl"
            )}
          >
            <span>View Full Architecture Guide</span>
            <ArrowRight className="size-4 text-brand-cyan" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
