"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Award, CheckCircle2, Clock, TrendingUp } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ACHIEVEMENTS_SATISFACTION, type AchievementItem } from "@/utils/about-data";

const ACHIEVEMENT_ICONS: Record<AchievementItem["icon"], typeof Award> = {
  award: Award,
  check: CheckCircle2,
  trending: TrendingUp,
  clock: Clock,
};

export function ClientSatisfaction() {
  return (
    <section className="section-padding border-t border-border/60 bg-card/20">
      <Container>
        <SectionHeading
          eyebrow="Achievements & Trust"
          title="Client Satisfaction & Delivery Benchmarks"
          description="Measurable engineering outcomes and partnership standards across every engagement."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ACHIEVEMENTS_SATISFACTION.map((item, index) => {
            const Icon = ACHIEVEMENT_ICONS[item.icon];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.38, delay: index * 0.06 }}
                className="glass-surface glow-border rounded-2xl p-6"
              >
                <span className="flex size-10 items-center justify-center rounded-xl border border-brand-cyan/30 bg-primary/15 text-brand-cyan">
                  <Icon className="size-5" />
                </span>
                <p className="text-gradient mt-4 font-mono text-2xl font-bold">
                  {item.metric}
                </p>
                <h3 className="mt-1.5 text-base font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/clients"
            className={cn(
              buttonVariants({ variant: "outline", size: "default" }),
              "glow-border gap-2 rounded-xl"
            )}
          >
            <span>Explore Client Partnerships</span>
            <ArrowRight className="size-4 text-brand-cyan" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
