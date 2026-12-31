"use client";

import { motion } from "framer-motion";
import { Code2, ShieldCheck, Users, Zap } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { WHY_CHOOSE_US, type WhyChooseItem } from "@/utils/services-data";

const WHY_ICONS: Record<WhyChooseItem["icon"], typeof Code2> = {
  code: Code2,
  zap: Zap,
  shield: ShieldCheck,
  users: Users,
};

export function WhyChooseUs() {
  return (
    <section className="section-padding border-t border-border/60 bg-card/20">
      <Container>
        <SectionHeading
          eyebrow="Why DigiCraft"
          title="Built for Teams That Care About Quality"
          description="We combine senior engineering discipline with transparent execution."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_US.map((item, index) => {
            const Icon = WHY_ICONS[item.icon];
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
                <h3 className="mt-4 text-base font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
