"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw, Search, X } from "lucide-react";
import { ProductCard } from "@/components/products/ProductCard";
import { Container } from "@/components/shared/Container";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  PRODUCT_CATEGORIES,
  PRODUCTS_LIST,
  type ProductCategory,
  type ProductRecord,
} from "@/utils/products-data";

interface ProductsExplorerProps {
  products?: ProductRecord[];
}

export function ProductsExplorer({
  products = PRODUCTS_LIST,
}: ProductsExplorerProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<ProductCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      return (
        product.name.toLowerCase().includes(query) ||
        product.tagline.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.techStack.some((t) => t.toLowerCase().includes(query))
      );
    });
  }, [products, selectedCategory, searchQuery]);

  const resetFilters = () => {
    setSelectedCategory("All");
    setSearchQuery("");
  };

  return (
    <section
      id="products-showcase"
      className="section-padding border-t border-border/60 bg-card/20"
    >
      <Container>
        <div className="mx-auto max-w-2xl">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-4 size-4.5 -translate-y-1/2 text-muted-foreground" />
            <label htmlFor="products-search" className="sr-only">
              Search products
            </label>
            <input
              id="products-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products by name, feature, or stack..."
              className="h-12 w-full rounded-2xl border border-border/80 bg-card/75 pr-11 pl-11 text-sm text-foreground backdrop-blur-md placeholder:text-muted-foreground focus:border-brand-cyan/60 focus:outline-none"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear product search"
                className="absolute top-1/2 right-3 flex size-7 -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            ) : null}
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Product Categories"
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
        >
          {PRODUCT_CATEGORIES.map((category) => {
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
                    layoutId="products-category-pill"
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
              {filteredProducts.length}
            </span>{" "}
            of {products.length} products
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

        {filteredProducts.length > 0 ? (
          <motion.div layout className="mt-8 grid gap-8 lg:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="glass-surface mx-auto mt-12 max-w-md rounded-2xl p-8 text-center">
            <p className="text-base font-semibold text-foreground">
              No matching products found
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
