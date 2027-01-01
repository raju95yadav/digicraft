"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Quote, Star } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ClientReviewItem } from "@/utils/clients-data";

interface TestimonialsProps {
  testimonials: ClientReviewItem[];
}

export function Testimonials({ testimonials }: TestimonialsProps) {
  return (
    <section
      id="testimonials"
      className="section-padding border-t border-border/60"
    >
      <Container>
        <SectionHeading
          eyebrow="Client Voices"
          title="Built on Long-Term Engineering Trust"
          description="Feedback from product and engineering leaders partnering with DigiCraft."
        />

        {testimonials.length === 0 ? (
          <div className="glass-surface mx-auto mt-12 max-w-lg rounded-2xl p-8 text-center">
            <p className="text-sm font-medium text-foreground">
              No testimonials published yet.
            </p>
            <p className="mt-1.5 text-xs text-muted-foreground">
              Add client testimonials in the Admin Dashboard to display them here.
            </p>
          </div>
        ) : (
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.slice(0, 3).map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="glass-surface glow-border flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-brand-cyan">
                      {Array.from({ length: item.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="size-4 fill-brand-cyan text-brand-cyan"
                        />
                      ))}
                    </div>
                    <Quote className="size-5 text-muted-foreground/50" />
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-foreground/90">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-border/70 pt-4">
                  <div className="relative size-10 shrink-0 overflow-hidden rounded-full border border-border bg-secondary">
                    <Image
                      src={item.avatarUrl}
                      alt={item.author}
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground">
                      {item.author}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {item.role} &middot; {item.company}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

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
