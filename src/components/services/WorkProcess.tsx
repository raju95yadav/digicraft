"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { WORK_PROCESS_STEPS } from "@/utils/services-data";

export function WorkProcess() {
  return (
    <section className="section-padding border-t border-border/60">
      <Container>
        <SectionHeading
          eyebrow="How We Deliver"
          title="Four-Step Engineering Process"
          description="A structured, transparent workflow from initial discovery to production launch."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WORK_PROCESS_STEPS.map((item, index) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="glass-surface glow-border flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-gradient font-mono text-2xl font-bold">
                    {item.step}
                  </span>
                  <span className="h-px flex-1 bg-border/80 ml-4" />
                </div>

                <h3 className="mt-5 text-xl font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-2 border-t border-border/70 pt-4 text-xs font-medium text-brand-cyan">
                <CheckCircle2 className="size-4 shrink-0" />
                <span>{item.deliverable}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
