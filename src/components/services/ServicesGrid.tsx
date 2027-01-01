"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ServiceCard } from "@/components/services/ServiceCard";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { cn } from "@/lib/utils";
import {
  SERVICE_CATEGORIES,
  type ServiceCategory,
  type ServiceDetail,
} from "@/utils/services-data";

interface ServicesGridProps {
  services?: ServiceDetail[];
}

export function ServicesGrid({ services = [] }: ServicesGridProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("All");

  const filteredServices =
    activeCategory === "All"
      ? services
      : services.filter((service) => service.category === activeCategory);

  return (
    <section
      id="all-services"
      className="section-padding border-t border-border/60 bg-card/20"
    >
      <Container>
        <SectionHeading
          eyebrow="Service Catalog"
          title="All Engineering & Digital Services"
          description="Filter by practice area or select any service to inspect deliverables, technologies, and timelines."
        />

        <div
          role="tablist"
          aria-label="Service Categories"
          className="mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-2 rounded-2xl border border-border/80 bg-card/60 p-1.5 backdrop-blur-md"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "relative rounded-xl px-4 py-2 text-xs font-medium transition-colors sm:text-sm",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="service-category-pill"
                    className="absolute inset-0 -z-10 rounded-xl border border-brand-cyan/30 bg-secondary"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  />
                ) : null}
                <span>{category}</span>
              </button>
            );
          })}
        </div>

        {filteredServices.length === 0 ? (
          <div className="glass-surface mx-auto mt-12 max-w-lg rounded-2xl p-8 text-center">
            <p className="text-sm font-medium text-foreground">
              No services found in this category.
            </p>
            <p className="mt-1.5 text-xs text-muted-foreground">
              Add services in the Admin Dashboard to populate this catalog.
            </p>
          </div>
        ) : (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service, index) => (
              <ServiceCard key={service.slug} service={service} index={index} />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
