"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { CLIENT_REVIEWS, type ClientReviewItem } from "@/utils/clients-data";

interface ClientReviewsProps {
  reviews?: ClientReviewItem[];
}

export function ClientReviews({ reviews = CLIENT_REVIEWS }: ClientReviewsProps) {
  return (
    <section className="section-padding border-t border-border/60 bg-card/20">
      <Container>
        <SectionHeading
          eyebrow="Testimonials"
          title="Client Review Cards"
          description="Sample testimonial cards structured for easy replacement with verified client reviews."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, index) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.38, delay: index * 0.05 }}
              whileHover={{ y: -3 }}
              className="glass-surface glow-border flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="size-4 fill-brand-cyan text-brand-cyan"
                      />
                    ))}
                  </div>
                  <span className="rounded-full border border-border bg-secondary/80 px-2.5 py-0.5 font-mono text-[10px] text-brand-cyan">
                    {review.projectType}
                  </span>
                </div>

                <div className="mt-4 flex items-start gap-2">
                  <Quote className="mt-0.5 size-4 shrink-0 text-muted-foreground/50" />
                  <p className="text-sm leading-relaxed text-foreground/90">
                    {review.quote}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-border/70 pt-4">
                <div className="relative size-10 shrink-0 overflow-hidden rounded-full border border-border bg-secondary">
                  <Image
                    src={review.avatarUrl}
                    alt={review.author}
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-foreground">
                    {review.author}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {review.role} &middot; {review.company}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
