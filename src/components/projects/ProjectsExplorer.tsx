"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw, Search, X } from "lucide-react";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Container } from "@/components/shared/Container";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  PROJECT_CATEGORIES,
  PROJECTS_LIST,
  type ProjectCategory,
  type ProjectRecord,
} from "@/utils/projects-data";

interface ProjectsExplorerProps {
  projects?: ProjectRecord[];
}

export function ProjectsExplorer({
  projects = PROJECTS_LIST,
}: ProjectsExplorerProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      return (
        project.title.toLowerCase().includes(query) ||
        project.category.toLowerCase().includes(query) ||
        project.summary.toLowerCase().includes(query) ||
        project.techStack.some((t) => t.toLowerCase().includes(query))
      );
    });
  }, [projects, selectedCategory, searchQuery]);

  const resetFilters = () => {
    setSelectedCategory("All");
    setSearchQuery("");
  };

  return (
    <section
      id="projects-portfolio"
      className="section-padding border-t border-border/60 bg-card/20"
    >
      <Container>
        <div className="mx-auto max-w-2xl">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-4 size-4.5 -translate-y-1/2 text-muted-foreground" />
            <label htmlFor="projects-search" className="sr-only">
              Search projects
            </label>
            <input
              id="projects-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects by title, industry, or technology..."
              className="h-12 w-full rounded-2xl border border-border/80 bg-card/75 pr-11 pl-11 text-sm text-foreground backdrop-blur-md placeholder:text-muted-foreground focus:border-brand-cyan/60 focus:outline-none"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear project search"
                className="absolute top-1/2 right-3 flex size-7 -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            ) : null}
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Project Categories"
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = category === selectedCategory;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "relative rounded-xl border px-4 py-2 text-xs font-medium transition-colors sm:text-sm",
                  isActive
                    ? "border-brand-cyan/40 text-foreground"
                    : "border-border/70 bg-card/50 text-muted-foreground hover:border-border hover:text-foreground"
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="projects-category-pill"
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
              {filteredProjects.length}
            </span>{" "}
            of {projects.length} projects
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

        {filteredProjects.length > 0 ? (
          <motion.div
            layout
            className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="glass-surface mx-auto mt-12 max-w-md rounded-2xl p-8 text-center">
            <p className="text-base font-semibold text-foreground">
              No matching projects found
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Try a different keyword or reset the category filter.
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
