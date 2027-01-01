"use client";

import { useCallback, useEffect, useState, type ChangeEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Loader2,
  LogOut,
  RefreshCw,
  Trash2,
  Upload,
} from "lucide-react";
import { Container } from "@/components/shared/Container";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type AdminTab =
  | "messages"
  | "subscribers"
  | "services"
  | "projects"
  | "products"
  | "testimonials"
  | "team";

interface AdminRecord {
  _id: string;
  [key: string]: unknown;
}

interface AdminDashboardClientProps {
  adminEmail: string;
  dbConfigured: boolean;
}

const TABS: { id: AdminTab; label: string; endpoint: string }[] = [
  { id: "messages", label: "Messages", endpoint: "/api/contact" },
  { id: "subscribers", label: "Subscribers", endpoint: "/api/newsletter" },
  { id: "services", label: "Services", endpoint: "/api/services" },
  { id: "projects", label: "Projects", endpoint: "/api/projects" },
  { id: "products", label: "Products", endpoint: "/api/products" },
  { id: "testimonials", label: "Testimonials", endpoint: "/api/testimonials" },
  { id: "team", label: "Team", endpoint: "/api/team" },
];

export function AdminDashboardClient({
  adminEmail,
  dbConfigured,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>("messages");
  const [records, setRecords] = useState<AdminRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [uploadResult, setUploadResult] = useState("");
  const [uploading, setUploading] = useState(false);

  const currentTabConfig =
    TABS.find((t) => t.id === activeTab) ?? TABS[0];

  const loadRecords = useCallback(async () => {
    if (!dbConfigured) {
      setRecords([]);
      return;
    }

    setLoading(true);
    setError("");
    try {
      const response = await fetch(currentTabConfig.endpoint, {
        cache: "no-store",
      });
      const json = (await response.json().catch(() => null)) as {
        success?: boolean;
        data?: AdminRecord[];
        error?: string;
      } | null;

      if (!response.ok || !json?.success) {
        setError(json?.error || "Failed to load records.");
        setRecords([]);
        return;
      }

      setRecords(json.data ?? []);
    } catch {
      setError("Network error while loading records.");
      setRecords([]);
    } finally {
      setLoading(false);
    }
  }, [currentTabConfig.endpoint, dbConfigured]);

  useEffect(() => {
    if (!dbConfigured) return;

    let cancelled = false;
    fetch(currentTabConfig.endpoint, { cache: "no-store" })
      .then((res) => res.json().catch(() => null).then((json) => ({ ok: res.ok, json })))
      .then(({ ok, json }) => {
        if (cancelled) return;
        const payload = json as {
          success?: boolean;
          data?: AdminRecord[];
          error?: string;
        } | null;
        if (!ok || !payload?.success) {
          setError(payload?.error || "Failed to load records.");
          setRecords([]);
          return;
        }
        setError("");
        setRecords(payload.data ?? []);
      })
      .catch(() => {
        if (cancelled) return;
        setError("Network error while loading records.");
        setRecords([]);
      });

    return () => {
      cancelled = true;
    };
  }, [currentTabConfig.endpoint, dbConfigured]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const handleDelete = async (id: string) => {
    const response = await fetch(`${currentTabConfig.endpoint}/${id}`, {
      method: "DELETE",
    });
    if (response.ok) {
      setRecords((prev) => prev.filter((item) => item._id !== id));
    }
  };

  const handleMessageStatus = async (
    id: string,
    status: "new" | "reviewed" | "replied"
  ) => {
    const response = await fetch(`/api/contact/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (response.ok) {
      setRecords((prev) =>
        prev.map((item) => (item._id === id ? { ...item, status } : item))
      );
    }
  };

  const handleImageUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setUploadResult("");
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", "digicraft");

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = (await response.json().catch(() => null)) as {
        success?: boolean;
        data?: { url: string };
        error?: string;
      } | null;

      if (!response.ok || !data?.success || !data.data?.url) {
        setError(data?.error || "Image upload failed.");
        return;
      }

      setUploadResult(data.data.url);
    } catch {
      setError("Network error during upload.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen py-10">
      <Container className="space-y-8">
        <header className="glass-surface flex flex-col justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-xs text-brand-cyan uppercase">
              Protected Admin Console
            </p>
            <h1 className="mt-1 text-2xl font-bold text-foreground">
              DigiCraft Dashboard
            </h1>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Signed in as {adminEmail}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-border bg-background/60 px-4 text-xs font-medium text-foreground transition-colors hover:border-brand-cyan/40"
            >
              <span>View Website</span>
              <ExternalLink className="size-3.5" />
            </Link>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleLogout}
              className="h-9 gap-1.5 rounded-xl"
            >
              <LogOut className="size-3.5" />
              <span>Sign Out</span>
            </Button>
          </div>
        </header>

        {!dbConfigured ? (
          <div className="flex items-start gap-3 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-5 text-sm text-amber-200">
            <AlertCircle className="mt-0.5 size-5 shrink-0" />
            <div>
              <p className="font-semibold">Firebase Not Configured</p>
              <p className="mt-1 text-xs opacity-90">
                Set <code>NEXT_PUBLIC_FIREBASE_*</code> variables in{" "}
                <code>.env.local</code> to enable Cloud Firestore reads and
                writes. Public website pages safely fall back to static data
                until connected.
              </p>
            </div>
          </div>
        ) : null}

        <div className="glass-surface flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-foreground">
              Cloudinary Image Upload
            </p>
            <p className="text-xs text-muted-foreground">
              Upload assets directly to Cloudinary for projects, products, or
              team profiles.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-xl border border-brand-cyan/40 bg-primary/15 px-4 text-xs font-medium text-brand-cyan transition-colors hover:bg-primary/25">
              {uploading ? (
                <Loader2 className="size-3.5 animate-spin" />
              ) : (
                <Upload className="size-3.5" />
              )}
              <span>{uploading ? "Uploading..." : "Upload Image"}</span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp,image/svg+xml"
                onChange={handleImageUpload}
                className="sr-only"
              />
            </label>
            {uploadResult ? (
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-brand-emerald">
                <CheckCircle2 className="size-3.5" />
                <span className="max-w-xs truncate">{uploadResult}</span>
              </span>
            ) : null}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Admin Collections"
            className="flex flex-wrap gap-2"
          >
            {TABS.map((tab) => {
              const active = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors",
                    active
                      ? "border-brand-cyan/40 bg-secondary text-foreground"
                      : "border-border/70 bg-card/50 text-muted-foreground hover:text-foreground"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => void loadRecords()}
            disabled={loading}
            className="gap-1.5 rounded-xl"
          >
            <RefreshCw className={cn("size-3.5", loading && "animate-spin")} />
            <span>Refresh</span>
          </Button>
        </div>

        {error ? (
          <div
            role="alert"
            className="flex items-center gap-2 rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive"
          >
            <AlertCircle className="size-4 shrink-0" />
            <span>{error}</span>
          </div>
        ) : null}

        <div className="glass-surface overflow-hidden rounded-2xl">
          {loading ? (
            <div className="flex items-center justify-center gap-2 p-12 text-sm text-muted-foreground">
              <Loader2 className="size-4 animate-spin text-brand-cyan" />
              <span>Loading {currentTabConfig.label.toLowerCase()}...</span>
            </div>
          ) : records.length === 0 ? (
            <div className="p-12 text-center text-sm text-muted-foreground">
              No {currentTabConfig.label.toLowerCase()} records found in Firestore.
            </div>
          ) : (
            <div className="divide-y divide-border/70">
              {records.map((item) => {
                const title = String(
                  item.title ||
                    item.name ||
                    item.author ||
                    item.email ||
                    item.subject ||
                    item._id
                );
                const subtitle = String(
                  item.category ||
                    item.email ||
                    item.company ||
                    item.role ||
                    item.status ||
                    ""
                );

                return (
                  <div
                    key={item._id}
                    className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {title}
                      </p>
                      {subtitle ? (
                        <p className="truncate font-mono text-xs text-muted-foreground">
                          {subtitle}
                        </p>
                      ) : null}
                      {typeof item.message === "string" ? (
                        <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                          {item.message}
                        </p>
                      ) : null}
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      {activeTab === "messages" ? (
                        <select
                          aria-label="Message status"
                          value={String(item.status || "new")}
                          onChange={(e) =>
                            void handleMessageStatus(
                              item._id,
                              e.target.value as "new" | "reviewed" | "replied"
                            )
                          }
                          className="h-8 rounded-lg border border-border bg-background px-2 text-xs text-foreground"
                        >
                          <option value="new">new</option>
                          <option value="reviewed">reviewed</option>
                          <option value="replied">replied</option>
                        </select>
                      ) : null}

                      {activeTab !== "subscribers" ? (
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-sm"
                          aria-label="Delete record"
                          onClick={() => void handleDelete(item._id)}
                          className="text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </Container>
    </div>
  );
}
