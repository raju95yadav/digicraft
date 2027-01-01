"use client";

import { useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import {
  getRecordId,
  type AdminModuleConfig,
  type AdminRecord,
} from "@/components/admin/admin-config";
import { Button } from "@/components/ui/button";

const PAGE_SIZE = 6;

interface AdminModuleViewProps {
  config: AdminModuleConfig;
  records: AdminRecord[];
  loading: boolean;
  onCreate: () => void;
  onEdit: (record: AdminRecord) => void;
  onDelete: (record: AdminRecord) => void;
  onStatusChange?: (id: string, status: "new" | "reviewed" | "replied") => void;
}

export function AdminModuleView({
  config,
  records,
  loading,
  onCreate,
  onEdit,
  onDelete,
  onStatusChange,
}: AdminModuleViewProps) {
  const [search, setSearch] = useState("");
  const [filterValue, setFilterValue] = useState("All");
  const [page, setPage] = useState(1);

  const filteredRecords = useMemo(() => {
    const query = search.trim().toLowerCase();

    return records.filter((item) => {
      if (config.filterKey && filterValue !== "All") {
        const val = String(item[config.filterKey] ?? "");
        if (val !== filterValue) return false;
      }

      if (!query) return true;

      return Object.values(item).some((val) =>
        String(val ?? "")
          .toLowerCase()
          .includes(query)
      );
    });
  }, [records, config.filterKey, filterValue, search]);

  const totalPages = Math.max(1, Math.ceil(filteredRecords.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedRecords = filteredRecords.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold text-foreground">{config.label}</h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {filteredRecords.length} record{filteredRecords.length === 1 ? "" : "s"}
          </p>
        </div>

        {config.canCreate ? (
          <Button
            type="button"
            onClick={onCreate}
            className="btn-premium gap-1.5 rounded-xl px-4 text-xs font-semibold"
          >
            <Plus className="size-4" />
            <span>Add {config.singularLabel}</span>
          </Button>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder={`Search ${config.label.toLowerCase()}...`}
            className="h-10 w-full rounded-xl border border-border/80 bg-card/70 pr-9 pl-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand-cyan/60 focus:outline-none"
          />
          {search ? (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setPage(1);
              }}
              aria-label="Clear search"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-muted-foreground hover:text-foreground"
            >
              <X className="size-3.5" />
            </button>
          ) : null}
        </div>

        {config.filterOptions ? (
          <select
            aria-label={`Filter ${config.label}`}
            value={filterValue}
            onChange={(e) => {
              setFilterValue(e.target.value);
              setPage(1);
            }}
            className="h-10 rounded-xl border border-border/80 bg-card/70 px-3 text-sm text-foreground focus:border-brand-cyan/60 focus:outline-none"
          >
            {config.filterOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt === "All" ? "All Categories" : opt}
              </option>
            ))}
          </select>
        ) : null}
      </div>

      <div className="glass-surface overflow-hidden rounded-2xl">
        {loading ? (
          <div className="space-y-3 p-5">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-16 animate-pulse rounded-xl bg-secondary/70"
              />
            ))}
          </div>
        ) : paginatedRecords.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-sm font-semibold text-foreground">
              No {config.label.toLowerCase()} found
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {search || filterValue !== "All"
                ? "Try clearing your search or filter."
                : "Create your first entry to populate this collection."}
            </p>
            {config.canCreate && !search && filterValue === "All" ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={onCreate}
                className="mt-4 gap-1.5 rounded-xl"
              >
                <Plus className="size-4" />
                <span>Add {config.singularLabel}</span>
              </Button>
            ) : null}
          </div>
        ) : (
          <div className="divide-y divide-border/70">
            {paginatedRecords.map((item) => {
              const id = getRecordId(item);
              const title = String(
                item.title ||
                  item.name ||
                  item.author ||
                  item.subject ||
                  item.email ||
                  id
              );
              const subtitle = String(
                item.category ||
                  item.company ||
                  item.role ||
                  item.email ||
                  item.status ||
                  ""
              );
              const preview = String(
                item.shortDescription ||
                  item.summary ||
                  item.description ||
                  item.quote ||
                  item.bio ||
                  item.message ||
                  ""
              );

              return (
                <div
                  key={id}
                  className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground">
                      {title}
                    </p>
                    {subtitle ? (
                      <p className="truncate font-mono text-xs text-brand-cyan">
                        {subtitle}
                      </p>
                    ) : null}
                    {preview ? (
                      <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">
                        {preview}
                      </p>
                    ) : null}
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    {config.id === "messages" && onStatusChange ? (
                      <select
                        aria-label="Message status"
                        value={String(item.status || "new")}
                        onChange={(e) =>
                          onStatusChange(
                            id,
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

                    {config.canEdit ? (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Edit ${title}`}
                        onClick={() => onEdit(item)}
                        className="text-muted-foreground hover:text-brand-cyan"
                      >
                        <Pencil className="size-4" />
                      </Button>
                    ) : null}

                    {config.canDelete ? (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Delete ${title}`}
                        onClick={() => onDelete(item)}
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

      {totalPages > 1 ? (
        <div className="flex items-center justify-between pt-2">
          <p className="font-mono text-xs text-muted-foreground">
            Page {safePage} of {totalPages}
          </p>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="gap-1 rounded-xl"
            >
              <ChevronLeft className="size-4" />
              <span>Previous</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="gap-1 rounded-xl"
            >
              <span>Next</span>
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
