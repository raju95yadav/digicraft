"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  links: NavItem[];
  pathname: string;
}

function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function MobileMenu({
  isOpen,
  onClose,
  links,
  pathname,
}: MobileMenuProps) {
  const [expandedItem, setExpandedItem] = useState<string | null>(null);

  const toggleExpanded = (label: string) => {
    setExpandedItem((prev) => (prev === label ? null : label));
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="overflow-hidden border-b border-border/80 bg-background/95 backdrop-blur-xl lg:hidden"
        >
          <nav
            aria-label="Mobile Navigation"
            className="flex max-h-[calc(100vh-4rem)] flex-col gap-1 overflow-y-auto px-4 py-4"
          >
            {links.map((item) => {
              const isActive = isRouteActive(pathname, item.href);
              const hasChildren = Boolean(item.children?.length);
              const isExpanded = expandedItem === item.label;

              if (!hasChildren) {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                      isActive
                        ? "border border-brand-cyan/30 bg-secondary/90 text-foreground"
                        : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive ? (
                      <span className="size-1.5 rounded-full bg-brand-cyan" />
                    ) : null}
                  </Link>
                );
              }

              return (
                <div key={item.href} className="rounded-xl">
                  <div className="flex items-center justify-between gap-2">
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className={cn(
                        "flex-1 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-secondary/90 text-foreground"
                          : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                      )}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-label={`Toggle ${item.label} submenu`}
                      aria-expanded={isExpanded}
                      onClick={() => toggleExpanded(item.label)}
                      className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary/70 hover:text-foreground"
                    >
                      <ChevronDown
                        className={cn(
                          "size-4 transition-transform duration-200",
                          isExpanded && "rotate-180 text-brand-cyan"
                        )}
                      />
                    </button>
                  </div>

                  <AnimatePresence initial={false}>
                    {isExpanded && item.children ? (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.18, ease: "easeOut" }}
                        className="mt-1 ml-3 space-y-1 overflow-hidden border-l border-border/80 pl-3"
                      >
                        {item.children.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={onClose}
                            className="block rounded-lg px-3 py-2 text-xs text-muted-foreground transition-colors hover:bg-secondary/60 hover:text-foreground"
                          >
                            <span className="font-medium text-foreground/90">
                              {sub.label}
                            </span>
                            <span className="mt-0.5 block text-[11px] text-muted-foreground">
                              {sub.description}
                            </span>
                          </Link>
                        ))}
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}

            <div className="mt-3 border-t border-border/70 pt-3">
              <Link
                href="/contact"
                onClick={onClose}
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "btn-premium w-full justify-between rounded-xl px-4"
                )}
              >
                <span>Start a Project</span>
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
