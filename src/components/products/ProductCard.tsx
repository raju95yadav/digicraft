"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, ExternalLink, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ProductRecord } from "@/utils/products-data";

interface ProductCardProps {
  product: ProductRecord;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.article
      id={product.anchorId}
      layout
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      className="glass-surface glow-border group flex scroll-mt-24 flex-col overflow-hidden rounded-3xl transition-shadow duration-300 hover:shadow-xl hover:shadow-primary/10"
    >
      <div className="relative aspect-16/10 w-full overflow-hidden border-b border-border/70 bg-background/60">
        <Image
          src={product.imageUrl}
          alt={`${product.name} screenshot`}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute top-4 right-4 left-4 flex items-center justify-between gap-2">
          <span className="rounded-full border border-border/80 bg-background/80 px-3 py-1 font-mono text-[11px] font-medium text-foreground backdrop-blur-md">
            {product.category}
          </span>
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-medium backdrop-blur-md",
              product.status === "Live"
                ? "border-brand-emerald/40 bg-brand-emerald/15 text-brand-emerald"
                : product.status === "Beta"
                  ? "border-brand-cyan/40 bg-brand-cyan/15 text-brand-cyan"
                  : "border-border bg-secondary/80 text-muted-foreground"
            )}
          >
            <Sparkles className="size-3" />
            {product.status}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
        <div>
          <h3 className="text-2xl font-bold text-foreground transition-colors group-hover:text-brand-cyan">
            {product.name}
          </h3>
          <p className="mt-1 text-sm font-medium text-brand-cyan">
            {product.tagline}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          <ul className="mt-5 space-y-2">
            {product.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-sm text-foreground/90"
              >
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand-cyan" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {product.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-border/80 bg-secondary/70 px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-border/70 pt-5">
          <a
            href={product.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ size: "default" }),
              "btn-premium gap-1.5 rounded-xl px-5"
            )}
          >
            <span>Launch {product.name}</span>
            <ExternalLink className="size-4" />
          </a>
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ variant: "outline", size: "default" }),
              "glow-border rounded-xl px-4"
            )}
          >
            Request Demo
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
