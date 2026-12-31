"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowUpRight, Cpu, Menu, X } from "lucide-react";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Container } from "@/components/shared/Container";
import { Button, buttonVariants } from "@/components/ui/button";
import { useScrollPosition } from "@/hooks/useScrollPosition";
import { cn } from "@/lib/utils";
import { NAV_LINKS, SITE_CONFIG } from "@/utils/constants";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { isScrolled } = useScrollPosition(16);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        isScrolled
          ? "border-b border-border/80 bg-background/80 backdrop-blur-xl shadow-lg shadow-black/10"
          : "border-b border-transparent bg-background/40 backdrop-blur-md"
      )}
    >
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          <Link
            href="/"
            className="group flex items-center gap-2.5 text-foreground"
            onClick={() => setMobileOpen(false)}
          >
            <motion.span
              whileHover={{ rotate: 8, scale: 1.04 }}
              transition={{ type: "spring", stiffness: 350, damping: 20 }}
              className="flex size-9 items-center justify-center rounded-xl border border-primary/30 bg-primary/15 text-brand-cyan shadow-inner"
            >
              <Cpu className="size-4.5" />
            </motion.span>
            <div className="flex flex-col leading-none">
              <span className="text-base font-bold tracking-tight">
                {SITE_CONFIG.name}
              </span>
              <span className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
                Digital Studio
              </span>
            </div>
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {item.label}
                  {isActive ? (
                    <motion.span
                      layoutId="navbar-active-pill"
                      className="absolute inset-0 -z-10 rounded-lg bg-secondary/90"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ size: "default" }),
                "gap-1.5 rounded-lg bg-primary px-4 font-medium text-primary-foreground shadow-sm shadow-primary/25 hover:bg-primary/90"
              )}
            >
              <span>Start a Project</span>
              <ArrowUpRight className="size-4" />
            </Link>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </Container>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        links={NAV_LINKS}
        pathname={pathname}
      />
    </header>
  );
}
