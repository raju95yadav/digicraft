"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Heart, Layers, ShieldCheck, Sparkles, Users, Zap } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { COMPANY_GOALS, CORE_VALUES, type ValueItem } from "@/utils/about-data";

const VALUE_ICONS: Record<ValueItem["icon"], typeof ShieldCheck> = {
  shield: ShieldCheck,
  zap: Zap,
  layers: Layers,
  heart: Heart,
  sparkles: Sparkles,
  users: Users,
};

export function GoalsValues() {
  return (
    <section className="section-padding border-t border-border/60">
      <Container className="space-y-16">
        <div className="glass-surface rounded-3xl p-8 sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center rounded-full border border-border bg-secondary/70 px-3 py-1 font-mono text-xs font-medium tracking-wider text-brand-cyan uppercase">
                Strategic Focus
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground">
                Company Goals
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Every engagement and internal product milestone aligns with four
                measurable engineering commitments.
              </p>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-7">
              {COMPANY_GOALS.map((goal, index) => (
                <motion.div
                  key={goal}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: index * 0.06 }}
                  className="flex items-start gap-3 rounded-2xl border border-border/80 bg-background/50 p-4"
                >
                  <CheckCircle2 className="mt-0.5 size-4.5 shrink-0 text-brand-cyan" />
                  <p className="text-sm leading-relaxed text-foreground/90">
                    {goal}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <SectionHeading
            eyebrow="Core Values"
            title="Principles That Guide Every Build"
            description="The engineering and design standards our team practices daily."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((value, index) => {
              const Icon = VALUE_ICONS[value.icon];
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.38, delay: index * 0.05 }}
                  whileHover={{ y: -3 }}
                  className="glass-surface glow-border rounded-2xl p-6"
                >
                  <span className="flex size-10 items-center justify-center rounded-xl border border-brand-cyan/25 bg-primary/15 text-brand-cyan">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-foreground">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
