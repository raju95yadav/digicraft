"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Cloud, Code2, Compass, Cpu, Palette, Target } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import {
  MISSION_VISION,
  SERVICES_OVERVIEW,
  type AboutServiceSummary,
  type MissionVisionItem,
} from "@/utils/about-data";

const MV_ICONS: Record<MissionVisionItem["icon"], typeof Target> = {
  target: Target,
  compass: Compass,
};

const SERVICE_ICONS: Record<AboutServiceSummary["icon"], typeof Code2> = {
  code: Code2,
  cpu: Cpu,
  cloud: Cloud,
  palette: Palette,
};

export function MissionVision() {
  return (
    <section className="section-padding border-t border-border/60 bg-card/20">
      <Container className="space-y-16">
        <div>
          <SectionHeading
            eyebrow="Purpose"
            title="Mission & Vision"
            description="What drives our engineering decisions and where we are heading."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {MISSION_VISION.map((item, index) => {
              const Icon = MV_ICONS[item.icon];
              return (
                <motion.div
                  key={item.type}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="glass-surface glow-border rounded-3xl p-8"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex size-11 items-center justify-center rounded-xl border border-brand-cyan/30 bg-primary/15 text-brand-cyan">
                      <Icon className="size-5" />
                    </span>
                    <span className="font-mono text-xs font-semibold tracking-wider text-brand-cyan uppercase">
                      Our {item.type}
                    </span>
                  </div>
                  <h3 className="mt-5 text-2xl font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="border-t border-border/60 pt-14">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs font-semibold tracking-wider text-brand-cyan uppercase">
                What We Do
              </span>
              <h3 className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">
                Core Services Overview
              </h3>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-cyan transition-colors hover:text-foreground"
            >
              <span>All services</span>
              <ArrowUpRight className="size-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES_OVERVIEW.map((service, index) => {
              const Icon = SERVICE_ICONS[service.icon];
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: index * 0.06 }}
                >
                  <Link
                    href={service.href}
                    className="glass-surface glow-border group flex h-full flex-col justify-between rounded-2xl p-5"
                  >
                    <div>
                      <span className="flex size-10 items-center justify-center rounded-xl border border-border bg-secondary/80 text-brand-cyan transition-colors group-hover:border-brand-cyan/40">
                        <Icon className="size-4.5" />
                      </span>
                      <h4 className="mt-4 text-base font-semibold text-foreground transition-colors group-hover:text-brand-cyan">
                        {service.title}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                        {service.description}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-brand-cyan">
                      <span>Learn more</span>
                      <ArrowUpRight className="size-3.5" />
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
