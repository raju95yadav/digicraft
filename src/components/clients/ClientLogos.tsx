"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { CLIENT_LOGOS } from "@/utils/clients-data";

export function ClientLogos() {
  return (
    <section className="section-padding border-t border-border/60 bg-card/20">
      <Container>
        <SectionHeading
          eyebrow="Partner Roster"
          title="Sample Client Logos"
          description="Editable placeholder brand badges ready to be swapped with live partner logos."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CLIENT_LOGOS.map((logo, index) => (
            <motion.div
              key={logo.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className="glass-surface glow-border flex items-center justify-between gap-4 rounded-2xl p-5"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-brand-cyan/30 bg-gradient-to-br from-primary/20 via-brand-indigo/15 to-brand-cyan/10 font-mono text-sm font-bold text-brand-cyan">
                  {logo.shortCode}
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {logo.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {logo.industry}
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-border bg-secondary/70 px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                Partner
              </span>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
