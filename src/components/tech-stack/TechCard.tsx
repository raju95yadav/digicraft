"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { TechStackItem } from "@/utils/tech-stack-data";

interface TechCardProps {
  tech: TechStackItem;
}

export function TechCard({ tech }: TechCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      whileHover={{ y: -3 }}
      className="glass-surface glow-border group flex flex-col justify-between rounded-2xl p-5 transition-shadow duration-300 hover:shadow-xl hover:shadow-primary/10"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-brand-cyan/30 bg-gradient-to-br from-primary/20 via-brand-indigo/15 to-brand-cyan/10 font-mono text-sm font-bold text-brand-cyan transition-colors group-hover:border-brand-cyan/60">
              {tech.shortCode}
            </span>
            <div>
              <h3 className="text-base font-semibold text-foreground transition-colors group-hover:text-brand-cyan">
                {tech.name}
              </h3>
              <span className="font-mono text-[11px] text-muted-foreground">
                {tech.category}
              </span>
            </div>
          </div>

          <span
            className={cn(
              "rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium",
              tech.level === "Core"
                ? "border-brand-cyan/40 bg-brand-cyan/10 text-brand-cyan"
                : tech.level === "Production"
                  ? "border-primary/40 bg-primary/10 text-primary"
                  : "border-border bg-secondary/80 text-muted-foreground"
            )}
          >
            {tech.level}
          </span>
        </div>

        <p className="mt-3.5 text-sm leading-relaxed text-muted-foreground">
          {tech.description}
        </p>
      </div>

      <div className="mt-5 border-t border-border/70 pt-3.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-mono text-muted-foreground">Proficiency</span>
          <span className="font-mono font-semibold text-foreground">
            {tech.proficiency}%
          </span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${tech.proficiency}%` }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="h-full rounded-full bg-gradient-to-r from-brand-cyan via-primary to-brand-indigo"
          />
        </div>
      </div>
    </motion.article>
  );
}
