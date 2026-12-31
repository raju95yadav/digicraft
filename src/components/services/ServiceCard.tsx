"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Cloud,
  Code2,
  Cpu,
  GitBranch,
  GraduationCap,
  Layers,
  Megaphone,
  Palette,
  ShoppingBag,
  Smartphone,
  Webhook,
} from "lucide-react";
import type { ServiceDetail, ServiceIconName } from "@/utils/services-data";

export const SERVICE_ICON_MAP: Record<ServiceIconName, typeof Code2> = {
  code: Code2,
  smartphone: Smartphone,
  cpu: Cpu,
  palette: Palette,
  "shopping-bag": ShoppingBag,
  cloud: Cloud,
  "git-branch": GitBranch,
  megaphone: Megaphone,
  layers: Layers,
  webhook: Webhook,
  "graduation-cap": GraduationCap,
};

interface ServiceCardProps {
  service: ServiceDetail;
  index?: number;
}

export function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  const Icon = SERVICE_ICON_MAP[service.icon];

  return (
    <motion.article
      id={service.anchorId}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.25) }}
      whileHover={{ y: -4 }}
      className="glass-surface glow-border group flex scroll-mt-24 flex-col justify-between rounded-2xl p-6 transition-shadow duration-300 hover:shadow-xl hover:shadow-primary/10"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <span className="flex size-11 items-center justify-center rounded-xl border border-brand-cyan/25 bg-primary/15 text-brand-cyan transition-colors group-hover:bg-brand-cyan/20">
            <Icon className="size-5" />
          </span>
          <div className="text-right">
            <span className="inline-block rounded-full border border-border bg-secondary/80 px-2.5 py-0.5 font-mono text-[10px] text-brand-cyan">
              {service.category}
            </span>
            <p className="mt-1.5 font-mono text-xs text-muted-foreground">
              From <span className="font-semibold text-foreground">{service.startingPrice}</span>
            </p>
          </div>
        </div>

        <h3 className="mt-5 text-lg font-semibold text-foreground transition-colors group-hover:text-brand-cyan">
          {service.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {service.shortDescription}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {service.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-border/80 bg-secondary/70 px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-border/70 pt-4">
        <span className="font-mono text-xs text-muted-foreground">
          {service.timeline}
        </span>
        <Link
          href={`/services/${service.slug}`}
          className="inline-flex items-center gap-1 text-sm font-medium text-brand-cyan transition-colors hover:text-foreground"
        >
          <span>View details</span>
          <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </motion.article>
  );
}
