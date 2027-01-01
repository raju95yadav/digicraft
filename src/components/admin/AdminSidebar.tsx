"use client";

import Link from "next/link";
import {
  Briefcase,
  Cpu,
  ExternalLink,
  FileText,
  FolderKanban,
  Layers,
  LayoutDashboard,
  LogOut,
  Mail,
  MessageSquare,
  Package,
  Quote,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import { ADMIN_MODULES, ADMIN_NAV_MODULES, type AdminSectionId } from "@/components/admin/admin-config";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const MODULE_ICONS: Record<AdminSectionId, typeof LayoutDashboard> = {
  overview: LayoutDashboard,
  services: Briefcase,
  projects: FolderKanban,
  products: Package,
  technologies: Layers,
  testimonials: Quote,
  team: Users,
  messages: MessageSquare,
  subscribers: Mail,
  blog: FileText,
  users: ShieldCheck,
};

interface AdminSidebarProps {
  activeSection: AdminSectionId;
  onSelect: (section: AdminSectionId) => void;
  adminEmail: string;
  onLogout: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function AdminSidebar({
  activeSection,
  onSelect,
  adminEmail,
  onLogout,
  mobileOpen,
  onCloseMobile,
}: AdminSidebarProps) {
  const navItems: { id: AdminSectionId; label: string }[] = [
    { id: "overview", label: "Overview" },
    ...ADMIN_NAV_MODULES.map((id) => ({
      id,
      label: ADMIN_MODULES[id].label,
    })),
  ];

  const handleSelect = (id: AdminSectionId) => {
    onSelect(id);
    onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between p-4">
      <div>
        <div className="flex items-center justify-between gap-2 px-2 py-2">
          <div className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-xl border border-brand-cyan/30 bg-primary/15 text-brand-cyan">
              <Cpu className="size-4.5" />
            </span>
            <div className="leading-tight">
              <p className="text-sm font-bold text-foreground">DigiCraft</p>
              <p className="font-mono text-[10px] text-brand-cyan uppercase">
                Admin Panel
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className="rounded-lg p-1.5 text-muted-foreground hover:bg-secondary lg:hidden"
          >
            <X className="size-4" />
          </button>
        </div>

        <nav aria-label="Admin Navigation" className="mt-6 space-y-1">
          {navItems.map((item) => {
            const Icon = MODULE_ICONS[item.id];
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors",
                  isActive
                    ? "border border-brand-cyan/30 bg-secondary text-foreground"
                    : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                )}
              >
                <Icon
                  className={cn(
                    "size-4 shrink-0",
                    isActive ? "text-brand-cyan" : "text-muted-foreground"
                  )}
                />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="space-y-3 border-t border-border/70 pt-4">
        <div className="rounded-xl border border-border/70 bg-background/50 px-3 py-2.5">
          <p className="font-mono text-[10px] text-muted-foreground uppercase">
            Signed In
          </p>
          <p className="mt-0.5 truncate text-xs font-medium text-foreground">
            {adminEmail}
          </p>
        </div>

        <Link
          href="/"
          className="flex h-9 w-full items-center justify-between rounded-xl border border-border/80 bg-background/60 px-3 text-xs font-medium text-foreground transition-colors hover:border-brand-cyan/40"
        >
          <span>View Website</span>
          <ExternalLink className="size-3.5 text-brand-cyan" />
        </Link>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onLogout}
          className="h-9 w-full justify-between rounded-xl text-xs"
        >
          <span>Sign Out</span>
          <LogOut className="size-3.5" />
        </Button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden w-64 shrink-0 border-r border-border/80 bg-card/40 lg:block">
        <div className="sticky top-0 h-screen overflow-y-auto">
          {sidebarContent}
        </div>
      </aside>

      {mobileOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onCloseMobile}
          />
          <aside className="relative z-10 h-full w-72 border-r border-border/80 bg-background">
            {sidebarContent}
          </aside>
        </div>
      ) : null}
    </>
  );
}
