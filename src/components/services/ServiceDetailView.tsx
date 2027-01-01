"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, DollarSign, Layers } from "lucide-react";
import { SERVICE_ICON_MAP, ServiceCard } from "@/components/services/ServiceCard";
import { Container } from "@/components/shared/Container";
import { ShareButtons } from "@/components/shared/ShareButtons";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ServiceDetail } from "@/utils/services-data";

interface ServiceDetailViewProps {
  service: ServiceDetail;
  relatedServices: ServiceDetail[];
}

export function ServiceDetailView({
  service,
  relatedServices,
}: ServiceDetailViewProps) {
  const Icon = SERVICE_ICON_MAP[service.icon];

  return (
    <>
      <section className="relative overflow-hidden py-16 sm:py-24">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 -z-10 opacity-45" />
        <div className="pointer-events-none absolute top-0 left-1/2 -z-10 h-88 w-176 -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />

        <Container>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-brand-cyan"
          >
            <ArrowLeft className="size-4" />
            <span>Back to all services</span>
          </Link>

          <div className="mt-8 grid items-start gap-10 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="lg:col-span-8"
            >
              <div className="flex items-center gap-3">
                <span className="flex size-12 items-center justify-center rounded-2xl border border-brand-cyan/30 bg-primary/15 text-brand-cyan">
                  <Icon className="size-6" />
                </span>
                <span className="rounded-full border border-border bg-secondary/80 px-3 py-1 font-mono text-xs text-brand-cyan">
                  {service.category}
                </span>
              </div>

              <h1 className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
                {service.title}
              </h1>

              <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
                {service.fullDescription}
              </p>

              <div className="mt-10 grid gap-6 sm:grid-cols-2">
                <div className="glass-surface rounded-2xl p-6">
                  <h2 className="text-base font-semibold text-foreground">
                    Key Deliverables
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-foreground/90"
                      >
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand-cyan" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="glass-surface rounded-2xl p-6">
                  <h2 className="text-base font-semibold text-foreground">
                    Common Use Cases
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {service.useCases.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-foreground/90"
                      >
                        <Layers className="mt-0.5 size-4 shrink-0 text-brand-indigo" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 glass-surface rounded-2xl p-6">
                <h2 className="text-base font-semibold text-foreground">
                  Technologies Used
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-border/80 bg-secondary/80 px-3 py-1.5 font-mono text-xs text-brand-cyan"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.aside
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
              className="glass-surface glow-border rounded-3xl p-6 sm:p-8 lg:sticky lg:top-24 lg:col-span-4"
            >
              <p className="font-mono text-xs font-semibold tracking-wider text-brand-cyan uppercase">
                Engagement Overview
              </p>

              <div className="mt-6 space-y-4 border-b border-border/70 pb-6">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-sm text-muted-foreground">
                    <DollarSign className="size-4 text-brand-cyan" />
                    <span>Starting at</span>
                  </span>
                  <span className="font-mono text-lg font-bold text-foreground">
                    {service.startingPrice}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="size-4 text-brand-cyan" />
                    <span>Typical Timeline</span>
                  </span>
                  <span className="font-mono text-sm font-semibold text-foreground">
                    {service.timeline}
                  </span>
                </div>
              </div>

              <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
                Pricing and timelines adjust based on scope, integrations, and
                dedicated sprint allocation.
              </p>

              <div className="mt-6 space-y-3">
                <Link
                  href="/contact"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "btn-premium group h-11 w-full gap-2 rounded-xl text-sm font-semibold"
                  )}
                >
                  <span>Start This Project</span>
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/projects"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "glow-border h-11 w-full rounded-xl text-sm font-medium"
                  )}
                >
                  View Related Work
                </Link>
              </div>

              <div className="mt-6 border-t border-border/70 pt-5">
                <ShareButtons
                  title={`${service.title} — DigiCraft Services`}
                  path={`/services/${service.slug}`}
                />
              </div>
            </motion.aside>
          </div>
        </Container>
      </section>

      {relatedServices.length > 0 ? (
        <section className="section-padding border-t border-border/60 bg-card/20">
          <Container>
            <h2 className="text-2xl font-bold text-foreground">
              Related Services
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedServices.map((rel, index) => (
                <ServiceCard key={rel.slug} service={rel} index={index} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}
    </>
  );
}
