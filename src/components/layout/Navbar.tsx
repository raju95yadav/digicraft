"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  Cloud,
  Code2,
  Cpu,
  Layers,
  Menu,
  Palette,
  ShieldCheck,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Container } from "@/components/shared/Container";
import { Button, buttonVariants } from "@/components/ui/button";
import { useScrollPosition } from "@/hooks/useScrollPosition";
import { cn } from "@/lib/utils";
import type { NavIconName } from "@/types";
import { NAV_LINKS, SITE_CONFIG } from "@/utils/constants";

const ICON_MAP: Record<NavIconName, typeof Code2> = {
  code: Code2,
  cpu: Cpu,
  cloud: Cloud,
  palette: Palette,
  sparkles: Sparkles,
  layers: Layers,
  shield: ShieldCheck,
  zap: Zap,
};

function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const pathname = usePathname();
  const { isScrolled } = useScrollPosition(16);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleOpenDropdown = (label: string) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setOpenDropdown(label);
  };

  const handleCloseDropdownDelayed = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }
    closeTimeoutRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 140);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        isScrolled
          ? "nav-glass"
          : "border-b border-border/40 bg-background/50 backdrop-blur-md"
      )}
    >
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2.5 text-foreground"
            onClick={() => {
              setMobileOpen(false);
              setOpenDropdown(null);
            }}
          >
            <motion.span
              whileHover={{ rotate: 8, scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 380, damping: 22 }}
              className="flex size-9 items-center justify-center rounded-xl border border-brand-cyan/30 bg-gradient-to-br from-primary/25 via-brand-indigo/20 to-brand-cyan/15 text-brand-cyan shadow-inner shadow-brand-cyan/10"
            >
              <Cpu className="size-4.5" />
            </motion.span>
            <div className="flex flex-col leading-none">
              <span className="text-base font-bold tracking-tight transition-colors group-hover:text-brand-cyan">
                {SITE_CONFIG.name}
              </span>
              <span className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
                Digital Studio
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            ref={navRef}
            aria-label="Primary Navigation"
            className="hidden items-center gap-0.5 lg:flex"
          >
            {NAV_LINKS.map((item) => {
              const active = isRouteActive(pathname, item.href);
              const hasDropdown = Boolean(item.children?.length);
              const isDropdownOpen = openDropdown === item.label;

              if (!hasDropdown) {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenDropdown(null)}
                    className={cn(
                      "group relative rounded-lg px-3 py-2 text-[13px] font-medium whitespace-nowrap transition-colors duration-200",
                      active
                        ? "text-foreground"
                        : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                    )}
                  >
                    <span>{item.label}</span>
                    {active ? (
                      <>
                        <motion.span
                          layoutId="navbar-active-bg"
                          className="absolute inset-0 -z-10 rounded-lg bg-secondary/80"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                        />
                        <motion.span
                          layoutId="navbar-active-line"
                          className="absolute right-2.5 bottom-1 left-2.5 h-0.5 rounded-full bg-gradient-to-r from-brand-cyan to-primary"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                        />
                      </>
                    ) : null}
                  </Link>
                );
              }

              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => handleOpenDropdown(item.label)}
                  onMouseLeave={handleCloseDropdownDelayed}
                >
                  <div className="flex items-center">
                    <Link
                      href={item.href}
                      onClick={() => setOpenDropdown(null)}
                      aria-expanded={isDropdownOpen}
                      className={cn(
                        "group relative flex items-center gap-1 rounded-lg px-3 py-2 text-[13px] font-medium whitespace-nowrap transition-colors duration-200",
                        active || isDropdownOpen
                          ? "text-foreground"
                          : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          "size-3.5 text-muted-foreground transition-transform duration-200",
                          isDropdownOpen && "rotate-180 text-brand-cyan"
                        )}
                      />
                      {active ? (
                        <>
                          <motion.span
                            layoutId="navbar-active-bg"
                            className="absolute inset-0 -z-10 rounded-lg bg-secondary/80"
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 30,
                            }}
                          />
                          <motion.span
                            layoutId="navbar-active-line"
                            className="absolute right-2.5 bottom-1 left-2.5 h-0.5 rounded-full bg-gradient-to-r from-brand-cyan to-primary"
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 30,
                            }}
                          />
                        </>
                      ) : null}
                    </Link>
                  </div>

                  {/* Dropdown Panel */}
                  <AnimatePresence>
                    {isDropdownOpen && item.children ? (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.18, ease: "easeOut" }}
                        onMouseEnter={() => handleOpenDropdown(item.label)}
                        onMouseLeave={handleCloseDropdownDelayed}
                        className="glass-surface absolute top-full left-0 mt-2 w-80 rounded-2xl p-2"
                      >
                        <div className="space-y-1">
                          {item.children.map((sub) => {
                            const Icon = ICON_MAP[sub.icon];
                            return (
                              <Link
                                key={sub.href}
                                href={sub.href}
                                onClick={() => setOpenDropdown(null)}
                                className="group/item flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-secondary/80"
                              >
                                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border border-border/80 bg-background/80 text-brand-cyan transition-colors group-hover/item:border-brand-cyan/40 group-hover/item:bg-primary/15">
                                  <Icon className="size-4" />
                                </span>
                                <div className="min-w-0">
                                  <p className="text-sm font-medium text-foreground transition-colors group-hover/item:text-brand-cyan">
                                    {sub.label}
                                  </p>
                                  <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                                    {sub.description}
                                  </p>
                                </div>
                              </Link>
                            );
                          })}
                        </div>

                        <div className="mt-2 border-t border-border/70 pt-2">
                          <Link
                            href={item.href}
                            onClick={() => setOpenDropdown(null)}
                            className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-brand-cyan transition-colors hover:bg-secondary/60"
                          >
                            <span>Explore all {item.label.toLowerCase()}</span>
                            <ArrowUpRight className="size-3.5" />
                          </Link>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden shrink-0 items-center gap-3 lg:flex">
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ size: "default" }),
                "btn-premium group h-9 gap-1.5 rounded-xl px-4 text-[13px] font-semibold"
              )}
            >
              <span>Start a Project</span>
              <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Mobile Hamburger Toggle */}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="lg:hidden"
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
