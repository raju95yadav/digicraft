"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types";
import { OTHERS_LINKS } from "@/utils/constants";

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
  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="overflow-hidden border-b border-border/80 bg-[#0a0812]/95 backdrop-blur-xl lg:hidden"
        >
          <nav
            aria-label="Mobile Navigation"
            className="flex max-h-[calc(100vh-4rem)] flex-col gap-1 overflow-y-auto px-4 py-5"
          >
            {links.map((item) => {
              const hasChildren = Boolean(item.children?.length);

              if (!hasChildren) {
                const isActive =
                  item.label !== "Pricing" && isRouteActive(pathname, item.href);
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={onClose}
                    className={cn(
                      "rounded-lg px-2 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "text-purple-400"
                        : "text-gray-300 hover:text-white"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <div key={item.label} className="py-1.5">
                  <p className="px-2 py-1 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                    {item.label}
                  </p>
                  <div className="space-y-0.5 pl-3">
                    {item.children?.map((sub) => {
                      const subActive = isRouteActive(pathname, sub.href);
                      return (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={onClose}
                          className={cn(
                            "block rounded-lg px-2 py-2 text-sm font-medium transition-colors",
                            subActive
                              ? "text-purple-400"
                              : "text-gray-300 hover:text-white"
                          )}
                        >
                          {sub.label}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            <div className="mt-2 border-t border-white/10 pt-3">
              <p className="px-2 py-1 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                Others
              </p>
              <div className="space-y-0.5 pl-3">
                {OTHERS_LINKS.map((ext) => (
                  <a
                    key={ext.href}
                    href={ext.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onClose}
                    className="flex items-center justify-between rounded-lg px-2 py-2 text-sm font-medium text-gray-300 transition-colors hover:text-white"
                  >
                    <span>{ext.label}</span>
                    <ArrowUpRight className="size-3.5 text-muted-foreground" />
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <Link
                href="/contact"
                onClick={onClose}
                className="flex w-full items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-pink-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:shadow-lg hover:shadow-purple-500/25"
              >
                Let&apos;s Talk
              </Link>
            </div>
          </nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
