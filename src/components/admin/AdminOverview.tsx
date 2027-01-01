"use client";

import { ArrowRight, Mail, MessageSquare } from "lucide-react";
import {
  ADMIN_MODULES,
  ADMIN_NAV_MODULES,
  getRecordId,
  type AdminModuleId,
  type AdminRecord,
  type AdminSectionId,
} from "@/components/admin/admin-config";

interface AdminOverviewProps {
  counts: Record<AdminModuleId, number>;
  recentMessages: AdminRecord[];
  loading: boolean;
  onNavigate: (section: AdminSectionId) => void;
}

export function AdminOverview({
  counts,
  recentMessages,
  loading,
  onNavigate,
}: AdminOverviewProps) {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-bold text-foreground">
          Dashboard Statistics
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Live collection counts across your DigiCraft database.
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ADMIN_NAV_MODULES.map((moduleId) => {
            const mod = ADMIN_MODULES[moduleId];
            return (
              <button
                key={moduleId}
                type="button"
                onClick={() => onNavigate(moduleId)}
                className="glass-surface glow-border group rounded-2xl p-5 text-left"
              >
                <p className="font-mono text-xs text-muted-foreground uppercase">
                  {mod.label}
                </p>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="text-gradient font-mono text-3xl font-bold">
                    {loading ? "–" : counts[moduleId]}
                  </span>
                  <ArrowRight className="size-4 text-muted-foreground transition-transform duration-200 group-hover:translate-x-1 group-hover:text-brand-cyan" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="glass-surface rounded-2xl p-6">
        <div className="flex items-center justify-between gap-4 border-b border-border/70 pb-4">
          <div className="flex items-center gap-2.5">
            <MessageSquare className="size-5 text-brand-cyan" />
            <h3 className="text-lg font-semibold text-foreground">
              Recent Contact Messages
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("messages")}
            className="text-xs font-medium text-brand-cyan hover:text-foreground"
          >
            View all messages
          </button>
        </div>

        {loading ? (
          <div className="mt-4 space-y-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-16 animate-pulse rounded-xl bg-secondary/70"
              />
            ))}
          </div>
        ) : recentMessages.length === 0 ? (
          <div className="py-10 text-center">
            <Mail className="mx-auto size-8 text-muted-foreground/50" />
            <p className="mt-3 text-sm font-medium text-foreground">
              No contact messages yet
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Inquiries submitted through /contact will appear here.
            </p>
          </div>
        ) : (
          <div className="mt-4 divide-y divide-border/70">
            {recentMessages.slice(0, 5).map((msg) => (
              <div
                key={getRecordId(msg)}
                className="flex flex-col justify-between gap-2 py-3.5 sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-foreground">
                    {String(msg.subject || "Inquiry")}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {String(msg.name || "")} &middot; {String(msg.email || "")}
                  </p>
                </div>
                <span className="w-fit rounded-full border border-border bg-secondary/80 px-2.5 py-0.5 font-mono text-[11px] text-brand-cyan">
                  {String(msg.status || "new")}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
