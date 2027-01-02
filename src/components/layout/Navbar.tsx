"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Container } from "@/components/shared/Container";
import { DigiCraftLogo } from "@/components/shared/DigiCraftLogo";
import { Button } from "@/components/ui/button";
import { useScrollPosition } from "@/hooks/useScrollPosition";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types";
import { NAV_LINKS, OTHERS_LINKS, SITE_CONFIG } from "@/utils/constants";

function isItemActive(pathname: string, item: NavItem): boolean {
  if (item.children?.length) {
    return item.children.some(
      (child) =>
        pathname === child.href || pathname.startsWith(`${child.href}/`)
    );
  }
  if (item.href === "/") return pathname === "/";
  if (item.label === "Pricing") return false;
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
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
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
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

  const toggleDropdown = (label: string) => {
    setOpenDropdown((prev) => (prev === label ? null : label));
  };

  const isOthersOpen = openDropdown === "Others";

  return (
    <header
      ref={headerRef}
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        isScrolled
          ? "nav-glass"
          : "border-b border-border/40 bg-background/50 backdrop-blur-md"
      )}
    >
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Left: Logo + Others dropdown */}
          <div className="flex items-center gap-3.5">
            <Link
              href="/"
              className="group flex shrink-0 items-center gap-2.5 text-foreground"
              onClick={() => {
                setMobileOpen(false);
                setOpenDropdown(null);
              }}
            >
              <motion.span
                whileHover={{ rotate: 4, scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 380, damping: 22 }}
                className="inline-flex"
              >
                <DigiCraftLogo size="md" />
              </motion.span>
              <div className="flex flex-col leading-none">
                <span className="text-base font-bold tracking-tight transition-colors group-hover:text-fuchsia-400">
                  {SITE_CONFIG.name}
                </span>
              </div>
            </Link>

            <div
              className="relative hidden md:block"
              onMouseEnter={() => handleOpenDropdown("Others")}
              onMouseLeave={handleCloseDropdownDelayed}
            >
              <button
                type="button"
                title="DigiCraft ecosystem"
                aria-expanded={isOthersOpen}
                onClick={() => toggleDropdown("Others")}
                className="flex items-center justify-center gap-1 rounded-full border border-white/15 bg-white/8 px-3 py-1 text-xs font-medium text-foreground/90 backdrop-blur-sm transition-all hover:border-white/25 hover:bg-white/15"
              >
                <span>Others</span>
                <ChevronDown
                  className={cn(
                    "size-3.5 transition-transform duration-200",
                    isOthersOpen && "rotate-180"
                  )}
                />
              </button>

              <AnimatePresence>
                {isOthersOpen ? (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.98 }}
                    transition={{ duration: 0.16, ease: "easeOut" }}
                    onMouseEnter={() => handleOpenDropdown("Others")}
                    onMouseLeave={handleCloseDropdownDelayed}
                    className="absolute left-0 z-50 mt-2 w-44 rounded-xl border border-white/15 bg-[#0a0812]/95 p-1.5 shadow-xl backdrop-blur-xl"
                  >
                    <ul className="space-y-0.5">
                      {OTHERS_LINKS.map((ext) => (
                        <li key={ext.href}>
                          <a
                            href={ext.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setOpenDropdown(null)}
                            className="flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium text-gray-300 transition-colors hover:bg-white/10 hover:text-white"
                          >
                            <span>{ext.label}</span>
                            <ArrowUpRight className="size-3 text-muted-foreground" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </div>

          {/* Right: Main Nav + Let's Talk CTA */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-5 lg:flex xl:gap-7"
          >
            {NAV_LINKS.map((item) => {
              const active = isItemActive(pathname, item);
              const hasDropdown = Boolean(item.children?.length);
              const isDropdownOpen = openDropdown === item.label;

              if (!hasDropdown) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setOpenDropdown(null)}
                    className={cn(
                      "text-sm font-medium whitespace-nowrap transition-colors duration-200",
                      active
                        ? "text-purple-400"
                        : "text-gray-300 hover:text-white"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => handleOpenDropdown(item.label)}
                  onMouseLeave={handleCloseDropdownDelayed}
                >
                  <button
                    type="button"
                    aria-expanded={isDropdownOpen}
                    onClick={() => toggleDropdown(item.label)}
                    className={cn(
                      "flex items-center gap-1 text-sm font-medium whitespace-nowrap transition-colors duration-200",
                      active || isDropdownOpen
                        ? "text-purple-400"
                        : "text-gray-300 hover:text-white"
                    )}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={cn(
                        "size-3.5 transition-transform duration-200",
                        isDropdownOpen && "rotate-180"
                      )}
                    />
                  </button>

                  <AnimatePresence>
                    {isDropdownOpen && item.children ? (
                      <motion.div
                        initial={{ opacity: 0, y: 6, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 4, scale: 0.98 }}
                        transition={{ duration: 0.16, ease: "easeOut" }}
                        onMouseEnter={() => handleOpenDropdown(item.label)}
                        onMouseLeave={handleCloseDropdownDelayed}
                        className="absolute top-full left-0 z-50 mt-2.5 min-w-[11.5rem] rounded-xl border border-white/15 bg-[#0a0812]/95 p-1.5 shadow-xl backdrop-blur-xl"
                      >
                        <div className="space-y-0.5">
                          {item.children.map((sub) => {
                            const subActive =
                              pathname === sub.href ||
                              pathname.startsWith(`${sub.href}/`);
                            return (
                              <Link
                                key={sub.href}
                                href={sub.href}
                                onClick={() => setOpenDropdown(null)}
                                className={cn(
                                  "block rounded-lg px-3.5 py-2 text-sm font-medium transition-colors hover:bg-white/10 hover:text-white",
                                  subActive ? "text-purple-400" : "text-gray-300"
                                )}
                              >
                                {sub.label}
                              </Link>
                            );
                          })}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}

            <Link
              href="/contact"
              onClick={() => setOpenDropdown(null)}
              className="rounded-full bg-gradient-to-r from-purple-600 to-pink-600 px-5 py-2 text-sm font-semibold text-white transition-all hover:shadow-lg hover:shadow-purple-500/25"
            >
              Let&apos;s Talk
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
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
