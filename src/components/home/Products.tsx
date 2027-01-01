"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ProductRecord } from "@/utils/products-data";

interface ProductsProps {
  products: ProductRecord[];
}

export function Products({ products }: ProductsProps) {
  return (
    <section id="products" className="section-padding border-t border-border/60">
      <Container>
        <SectionHeading
          eyebrow="Product Suite"
          title="In-House Tools Engineered by DigiCraft"
          description="Alongside client platforms, we build focused developer and automation products designed for modern teams."
        />

        {products.length === 0 ? (
          <div className="glass-surface mx-auto mt-12 max-w-lg rounded-2xl p-8 text-center">
            <p className="text-sm font-medium text-foreground">
              No products published yet.
            </p>
            <p className="mt-1.5 text-xs text-muted-foreground">
              Add products in the Admin Dashboard to showcase them here.
            </p>
          </div>
        ) : (
          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {products.slice(0, 2).map((product, index) => (
              <motion.div
                key={product.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="glass-surface glow-border group flex flex-col overflow-hidden rounded-3xl"
              >
                <div className="relative aspect-16/10 w-full overflow-hidden border-b border-border/70 bg-background/60">
                  <Image
                    src={product.imageUrl}
                    alt={`${product.name} product preview`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-medium backdrop-blur-md",
                        product.status === "Live"
                          ? "border-brand-emerald/40 bg-brand-emerald/15 text-brand-emerald"
                          : "border-brand-cyan/40 bg-brand-cyan/15 text-brand-cyan"
                      )}
                    >
                      <Sparkles className="size-3" />
                      {product.status}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-2xl font-bold text-foreground">
                        {product.name}
                      </h3>
                      <span className="font-mono text-xs text-muted-foreground">
                        {product.category}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-brand-cyan">
                      {product.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {product.description}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {product.features.slice(0, 3).map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-sm text-foreground/90"
                        >
                          <CheckCircle2 className="size-4 shrink-0 text-brand-cyan" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex items-center gap-3">
                    <a
                      href={product.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        buttonVariants({ size: "default" }),
                        "btn-premium gap-1.5 rounded-xl px-5"
                      )}
                    >
                      <span>Explore {product.name}</span>
                      <ArrowUpRight className="size-4" />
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
              </motion.div>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
