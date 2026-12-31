"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Cloud,
  Code2,
  Cpu,
  Palette,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { HOME_SERVICES, type HomeServiceCard } from "@/utils/home-data";

const SERVICE_ICONS: Record<HomeServiceCard["icon"], typeof Code2> = {
  code: Code2,
  cpu: Cpu,
  cloud: Cloud,
  palette: Palette,
  smartphone: Smartphone,
  shield: ShieldCheck,
};

export function Services() {
  return (
    <section id="services" className="section-padding border-t border-border/60">
      <Container>
        <SectionHeading
          eyebrow="Capabilities"
          title="Engineering Services Built for Velocity"
          description="Transparent engagement models designed to take your product from architecture to production without technical debt."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {HOME_SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                whileHover={{ y: -4 }}
                className="glass-surface glow-border group flex flex-col justify-between rounded-2xl p-6 transition-shadow duration-300 hover:shadow-xl hover:shadow-primary/10"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex size-11 items-center justify-center rounded-xl border border-brand-cyan/25 bg-primary/15 text-brand-cyan transition-colors group-hover:bg-brand-cyan/20">
                      <Icon className="size-5" />
                    </span>
                    <div className="text-right">
                      <span className="block font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
                        Starting at
                      </span>
                      <span className="font-mono text-sm font-semibold text-foreground">
                        {service.startingPrice}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold text-foreground transition-colors group-hover:text-brand-cyan">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {service.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-border/80 bg-secondary/70 px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-border/70 pt-4">
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-cyan transition-colors hover:text-foreground"
                  >
                    <span>Explore capability</span>
                    <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
