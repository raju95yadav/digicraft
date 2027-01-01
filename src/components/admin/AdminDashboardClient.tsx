"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, Menu, RefreshCw } from "lucide-react";
import {
  ADMIN_MODULES,
  ADMIN_NAV_MODULES,
  getRecordId,
  type AdminModuleId,
  type AdminRecord,
  type AdminSectionId,
} from "@/components/admin/admin-config";
import { AdminModuleView } from "@/components/admin/AdminModuleView";
import { AdminOverview } from "@/components/admin/AdminOverview";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminToast, type ToastItem } from "@/components/admin/AdminToast";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { RecordFormModal } from "@/components/admin/RecordFormModal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface AdminDashboardClientProps {
  adminEmail: string;
  dbConfigured: boolean;
}

const EMPTY_DATA: Record<AdminModuleId, AdminRecord[]> = {
  services: [],
  projects: [],
  products: [],
  technologies: [],
  testimonials: [],
  team: [],
  messages: [],
  subscribers: [],
  blog: [],
  users: [],
};

export function AdminDashboardClient({
  adminEmail,
  dbConfigured,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [activeSection, setActiveSection] = useState<AdminSectionId>("overview");
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [collections, setCollections] =
    useState<Record<AdminModuleId, AdminRecord[]>>(EMPTY_DATA);
  const [loading, setLoading] = useState(dbConfigured);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const [formModalState, setFormModalState] = useState<{
    open: boolean;
    moduleId: AdminModuleId;
    record: AdminRecord | null;
  } | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<{
    moduleId: AdminModuleId;
    record: AdminRecord;
  } | null>(null);
  const [deleting, setDeleting] = useState(false);

  const pushToast = useCallback((type: "success" | "error", message: string) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, type, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 4000);
  }, []);

  const fetchAllCollections = useCallback(async () => {
    if (!dbConfigured) return;

    const results = await Promise.all(
      ADMIN_NAV_MODULES.map(async (moduleId) => {
        try {
          const res = await fetch(ADMIN_MODULES[moduleId].endpoint, {
            cache: "no-store",
          });
          const json = (await res.json().catch(() => null)) as {
            success?: boolean;
            data?: AdminRecord[];
          } | null;
          return [
            moduleId,
            res.ok && json?.success ? json.data ?? [] : ([] as AdminRecord[]),
          ] as const;
        } catch {
          return [moduleId, [] as AdminRecord[]] as const;
        }
      })
    );

    const nextState = { ...EMPTY_DATA };
    for (const [key, items] of results) {
      nextState[key] = items;
    }
    setCollections(nextState);
    setLoading(false);
  }, [dbConfigured]);

  useEffect(() => {
    if (!dbConfigured) return;

    let cancelled = false;
    Promise.all(
      ADMIN_NAV_MODULES.map(async (moduleId) => {
        try {
          const res = await fetch(ADMIN_MODULES[moduleId].endpoint, {
            cache: "no-store",
          });
          const json = (await res.json().catch(() => null)) as {
            success?: boolean;
            data?: AdminRecord[];
          } | null;
          return [
            moduleId,
            res.ok && json?.success ? json.data ?? [] : ([] as AdminRecord[]),
          ] as const;
        } catch {
          return [moduleId, [] as AdminRecord[]] as const;
        }
      })
    ).then((results) => {
      if (cancelled) return;
      const nextState = { ...EMPTY_DATA };
      for (const [key, items] of results) {
        nextState[key] = items;
      }
      setCollections(nextState);
      setLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [dbConfigured]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const handleRefresh = () => {
    setLoading(true);
    void fetchAllCollections();
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    const { moduleId, record } = deleteTarget;
    const id = getRecordId(record);

    try {
      const response = await fetch(`${ADMIN_MODULES[moduleId].endpoint}/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        pushToast("error", "Failed to delete record.");
        return;
      }
      setCollections((prev) => ({
        ...prev,
        [moduleId]: prev[moduleId].filter((item) => getRecordId(item) !== id),
      }));
      pushToast("success", `${ADMIN_MODULES[moduleId].singularLabel} deleted.`);
      setDeleteTarget(null);
    } catch {
      pushToast("error", "Network error while deleting record.");
    } finally {
      setDeleting(false);
    }
  };

  const handleMessageStatus = async (
    id: string,
    status: "new" | "reviewed" | "replied"
  ) => {
    try {
      const response = await fetch(`/api/contact/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!response.ok) {
        pushToast("error", "Failed to update message status.");
        return;
      }
      setCollections((prev) => ({
        ...prev,
        messages: prev.messages.map((item) =>
          getRecordId(item) === id ? { ...item, status } : item
        ),
      }));
      pushToast("success", `Message marked as ${status}.`);
    } catch {
      pushToast("error", "Network error updating message status.");
    }
  };

  const counts: Record<AdminModuleId, number> = {
    services: collections.services.length,
    projects: collections.projects.length,
    products: collections.products.length,
    technologies: collections.technologies.length,
    testimonials: collections.testimonials.length,
    team: collections.team.length,
    messages: collections.messages.length,
    subscribers: collections.subscribers.length,
    blog: collections.blog.length,
    users: collections.users.length,
  };

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar
        activeSection={activeSection}
        onSelect={setActiveSection}
        adminEmail={adminEmail}
        onLogout={handleLogout}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-border/80 bg-background/80 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setMobileSidebarOpen(true)}
              aria-label="Open sidebar"
              className="lg:hidden"
            >
              <Menu className="size-5" />
            </Button>
            <div>
              <h1 className="text-base font-bold text-foreground sm:text-lg">
                {activeSection === "overview"
                  ? "Dashboard Overview"
                  : ADMIN_MODULES[activeSection].label}
              </h1>
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            disabled={loading}
            className="gap-1.5 rounded-xl"
          >
            <RefreshCw className={cn("size-3.5", loading && "animate-spin")} />
            <span>Sync</span>
          </Button>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {!dbConfigured ? (
            <div className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-amber-200">
              <AlertCircle className="mt-0.5 size-5 shrink-0" />
              <p className="text-xs">
                Firebase environment variables are not configured. Update{" "}
                <code>.env.local</code> to enable Cloud Firestore persistence.
              </p>
            </div>
          ) : null}

          {activeSection === "overview" ? (
            <AdminOverview
              counts={counts}
              recentMessages={collections.messages}
              loading={loading}
              onNavigate={setActiveSection}
            />
          ) : (
            <AdminModuleView
              key={activeSection}
              config={ADMIN_MODULES[activeSection]}
              records={collections[activeSection]}
              loading={loading}
              onCreate={() =>
                setFormModalState({
                  open: true,
                  moduleId: activeSection,
                  record: null,
                })
              }
              onEdit={(record) =>
                setFormModalState({
                  open: true,
                  moduleId: activeSection,
                  record,
                })
              }
              onDelete={(record) =>
                setDeleteTarget({ moduleId: activeSection, record })
              }
              onStatusChange={
                activeSection === "messages" ? handleMessageStatus : undefined
              }
            />
          )}
        </main>
      </div>

      {formModalState?.open ? (
        <RecordFormModal
          config={ADMIN_MODULES[formModalState.moduleId]}
          initialRecord={formModalState.record}
          onClose={() => setFormModalState(null)}
          onSaved={(msg) => {
            setFormModalState(null);
            pushToast("success", msg);
            void fetchAllCollections();
          }}
          onError={(msg) => pushToast("error", msg)}
        />
      ) : null}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={`Delete ${
          deleteTarget
            ? ADMIN_MODULES[deleteTarget.moduleId].singularLabel
            : "Record"
        }?`}
        description="This action permanently removes the record from your Firestore database and cannot be undone."
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => void handleDeleteConfirm()}
      />

      <AdminToast
        toasts={toasts}
        onDismiss={(id) =>
          setToasts((prev) => prev.filter((item) => item.id !== id))
        }
      />
    </div>
  );
}
