"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { COMPANY_TIMELINE } from "@/utils/about-data";

export function CompanyTimeline() {
  return (
    <section className="section-padding border-t border-border/60 bg-card/20">
      <Container>
        <SectionHeading
          eyebrow="Our Journey"
          title="Company Timeline"
          description="Key milestones as DigiCraft evolved from a specialized engineering collective into a full-cycle digital studio."
        />

        <div className="relative mx-auto mt-14 max-w-3xl">
          <div className="absolute top-0 bottom-0 left-4 w-px bg-gradient-to-b from-brand-cyan/60 via-primary/40 to-transparent sm:left-6" />

          <div className="space-y-8">
            {COMPANY_TIMELINE.map((entry, index) => (
              <motion.div
                key={entry.year}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="relative pl-12 sm:pl-16"
              >
                <span className="absolute top-6 left-2 flex size-4 items-center justify-center rounded-full border border-brand-cyan bg-background shadow-sm shadow-brand-cyan/40 sm:left-4">
                  <span className="size-1.5 rounded-full bg-brand-cyan" />
                </span>

                <div className="glass-surface glow-border rounded-2xl p-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-sm font-bold text-brand-cyan">
                      {entry.year}
                    </span>
                    <span className="rounded-full border border-border bg-secondary/80 px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                      {entry.badge}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-foreground">
                    {entry.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {entry.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
