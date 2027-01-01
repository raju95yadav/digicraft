"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import type { TeamMember } from "@/utils/about-data";

interface TeamSectionProps {
  members?: TeamMember[];
}

export function TeamSection({ members = [] }: TeamSectionProps) {
  return (
    <section className="section-padding border-t border-border/60">
      <Container>
        <SectionHeading
          eyebrow="Leadership & Craft"
          title="Meet the Team"
          description="The engineers, architects, and designers behind DigiCraft."
        />

        {members.length === 0 ? (
          <div className="glass-surface mx-auto mt-12 max-w-lg rounded-2xl p-8 text-center">
            <p className="text-sm font-medium text-foreground">
              No team profiles published yet.
            </p>
            <p className="mt-1.5 text-xs text-muted-foreground">
              Add team members in the Admin Dashboard to display them here.
            </p>
          </div>
        ) : (
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {members.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.07 }}
                whileHover={{ y: -4 }}
                className="glass-surface glow-border group flex flex-col items-center rounded-2xl p-6 text-center"
              >
                <div className="relative size-24 overflow-hidden rounded-full border-2 border-brand-cyan/30 bg-secondary transition-transform duration-300 group-hover:scale-105">
                  <Image
                    src={member.avatarUrl}
                    alt={member.name}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>

                <span className="mt-4 rounded-full border border-border bg-secondary/80 px-3 py-0.5 font-mono text-[11px] text-brand-cyan">
                  {member.specialty}
                </span>

                <h3 className="mt-3 text-lg font-semibold text-foreground">
                  {member.name}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-muted-foreground">
                  {member.role}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
