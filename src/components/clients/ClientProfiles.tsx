"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, MapPin } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { CLIENT_PROFILES } from "@/utils/clients-data";

export function ClientProfiles() {
  return (
    <section className="section-padding border-t border-border/60">
      <Container>
        <SectionHeading
          eyebrow="Client Profiles"
          title="Featured Partnership Snapshots"
          description="Overview of sample client engagements, technical scope, and key delivery outcomes."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {CLIENT_PROFILES.map((profile, index) => (
            <motion.article
              key={profile.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="glass-surface glow-border flex flex-col justify-between rounded-2xl p-6 sm:p-7"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="relative size-12 shrink-0 overflow-hidden rounded-full border border-brand-cyan/30 bg-secondary">
                      <Image
                        src={profile.avatarUrl}
                        alt={profile.company}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">
                        {profile.company}
                      </h3>
                      <p className="text-xs font-medium text-brand-cyan">
                        {profile.industry}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-border bg-secondary/70 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
                    <MapPin className="size-3 text-brand-cyan" />
                    {profile.location}
                  </span>
                </div>

                <p className="mt-4 font-mono text-xs text-muted-foreground">
                  Scope: <span className="text-foreground">{profile.engagement}</span>
                </p>

                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {profile.summary}
                </p>
              </div>

              <div className="mt-5 flex items-start gap-2 rounded-xl border border-border/70 bg-background/50 p-3.5 text-xs text-foreground/90">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand-cyan" />
                <span>{profile.outcome}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
