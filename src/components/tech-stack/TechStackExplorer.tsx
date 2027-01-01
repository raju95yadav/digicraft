"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw, Search, X } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { TechCard } from "@/components/tech-stack/TechCard";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  TECH_STACK_CATEGORIES,
  TECH_STACK_ITEMS,
  type TechCategoryFilter,
} from "@/utils/tech-stack-data";

interface TechStackExplorerProps {
  technologies?: typeof TECH_STACK_ITEMS;
}

export function TechStackExplorer({
  technologies = TECH_STACK_ITEMS,
}: TechStackExplorerProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<TechCategoryFilter>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return technologies.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      return (
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.level.toLowerCase().includes(query)
      );
    });
  }, [technologies, selectedCategory, searchQuery]);

  const resetFilters = () => {
    setSelectedCategory("All");
    setSearchQuery("");
  };

  return (
    <section
      id="tech-explorer"
      className="section-padding border-t border-border/60 bg-card/20"
    >
      <Container>
        <div className="mx-auto max-w-2xl">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-4 size-4.5 -translate-y-1/2 text-muted-foreground" />
            <label htmlFor="tech-stack-search" className="sr-only">
              Search technologies
            </label>
            <input
              id="tech-stack-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search technologies (e.g. Next.js, PostgreSQL, Docker, AI)..."
              className="h-12 w-full rounded-2xl border border-border/80 bg-card/75 pr-11 pl-11 text-sm text-foreground backdrop-blur-md placeholder:text-muted-foreground focus:border-brand-cyan/60 focus:outline-none"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-3 flex size-7 -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            ) : null}
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Technology Categories"
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
        >
          {TECH_STACK_CATEGORIES.map((category) => {
            const isActive = category === selectedCategory;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "relative rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors sm:text-[13px]",
                  isActive
                    ? "border-brand-cyan/40 text-foreground"
                    : "border-border/70 bg-card/50 text-muted-foreground hover:border-border hover:text-foreground"
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="tech-explorer-category-pill"
                    className="absolute inset-0 -z-10 rounded-xl bg-secondary"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                ) : null}
                <span>{category}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-4">
          <p className="font-mono text-xs text-muted-foreground">
            Showing{" "}
            <span className="font-semibold text-foreground">
              {filteredItems.length}
            </span>{" "}
            of {technologies.length} technologies
          </p>

          {(selectedCategory !== "All" || searchQuery) && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-brand-cyan transition-colors hover:text-foreground"
            >
              <RotateCcw className="size-3.5" />
              <span>Reset filters</span>
            </button>
          )}
        </div>

        {filteredItems.length > 0 ? (
          <motion.div
            layout
            className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((tech) => (
                <TechCard key={tech.id} tech={tech} />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="glass-surface mx-auto mt-12 max-w-md rounded-2xl p-8 text-center">
            <p className="text-base font-semibold text-foreground">
              No matching technologies found
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Try a different keyword or clear the active category filter.
            </p>
            <Button
              type="button"
              variant="outline"
              onClick={resetFilters}
              className="mt-5 gap-2 rounded-xl"
            >
              <RotateCcw className="size-4" />
              <span>Reset Filters</span>
            </Button>
          </div>
        )}
      </Container>
    </section>
  );
}
