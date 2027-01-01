"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { Loader2, Upload, X } from "lucide-react";
import {
  getRecordId,
  type AdminModuleConfig,
  type AdminRecord,
} from "@/components/admin/admin-config";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface RecordFormModalProps {
  config: AdminModuleConfig;
  initialRecord: AdminRecord | null;
  onClose: () => void;
  onSaved: (message: string) => void;
  onError: (message: string) => void;
}

function buildInitialState(
  config: AdminModuleConfig,
  record: AdminRecord | null
): Record<string, string | boolean> {
  const state: Record<string, string | boolean> = {};

  for (const field of config.fields) {
    const raw = record?.[field.name];
    if (field.type === "boolean") {
      state[field.name] = Boolean(raw);
    } else if (field.type === "array") {
      state[field.name] = Array.isArray(raw) ? raw.map(String).join(", ") : "";
    } else if (field.type === "select") {
      state[field.name] =
        typeof raw === "string" && raw
          ? raw
          : field.options?.[0] || "";
    } else if (field.type === "number") {
      state[field.name] =
        raw !== undefined && raw !== null
          ? String(raw)
          : field.name === "rating"
            ? "5"
            : "0";
    } else {
      state[field.name] = typeof raw === "string" ? raw : "";
    }
  }

  return state;
}

export function RecordFormModal({
  config,
  initialRecord,
  onClose,
  onSaved,
  onError,
}: RecordFormModalProps) {
  const isEditing = Boolean(initialRecord);
  const [formState, setFormState] = useState<Record<string, string | boolean>>(
    () => buildInitialState(config, initialRecord)
  );
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [uploadingField, setUploadingField] = useState<string | null>(null);

  const handleUpload = async (
    fieldName: string,
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploadingField(fieldName);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", `digicraft/${config.id}`);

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
        onError(data?.error || "Image upload failed.");
        return;
      }

      setFormState((prev) => ({ ...prev, [fieldName]: data.data!.url }));
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[fieldName];
        return next;
      });
    } catch {
      onError("Network error while uploading image.");
    } finally {
      setUploadingField(null);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const errors: Record<string, string> = {};
    const payload: Record<string, unknown> = {};

    for (const field of config.fields) {
      const value = formState[field.name];
      if (field.type === "boolean") {
        payload[field.name] = Boolean(value);
        continue;
      }
      if (field.type === "number") {
        const num = Number(value);
        if (Number.isNaN(num)) {
          errors[field.name] = `${field.label} must be a valid number.`;
        } else {
          payload[field.name] = num;
        }
        continue;
      }
      if (field.type === "array") {
        const items = String(value || "")
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean);
        payload[field.name] = items;
        continue;
      }

      const str = String(value || "").trim();
      if (field.required && !str) {
        errors[field.name] = `${field.label} is required.`;
      } else if (field.minLength && str.length < field.minLength) {
        errors[field.name] = `${field.label} must be at least ${field.minLength} characters.`;
      } else if (str || field.required) {
        payload[field.name] = str;
      }
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    try {
      const targetUrl = isEditing && initialRecord
        ? `${config.endpoint}/${getRecordId(initialRecord)}`
        : config.endpoint;

      const response = await fetch(targetUrl, {
        method: isEditing ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json().catch(() => null)) as {
        success?: boolean;
        error?: string;
      } | null;

      if (!response.ok || !data?.success) {
        onError(data?.error || `Failed to save ${config.singularLabel.toLowerCase()}.`);
        return;
      }

      onSaved(
        `${config.singularLabel} ${isEditing ? "updated" : "created"} successfully.`
      );
    } catch {
      onError("Network error while saving record.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        className="glass-surface flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl"
      >
        <div className="flex items-center justify-between border-b border-border/70 px-6 py-4">
          <h2 className="text-lg font-bold text-foreground">
            {isEditing
              ? `Edit ${config.singularLabel}`
              : `Create ${config.singularLabel}`}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="overflow-y-auto p-6 space-y-4">
          {config.fields.map((field) => {
            const error = fieldErrors[field.name];

            if (field.type === "boolean") {
              return (
                <label
                  key={field.name}
                  className="flex items-center gap-2.5 text-sm font-medium text-foreground"
                >
                  <input
                    type="checkbox"
                    checked={Boolean(formState[field.name])}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        [field.name]: e.target.checked,
                      }))
                    }
                    className="size-4 rounded border-border accent-primary"
                  />
                  <span>{field.label}</span>
                </label>
              );
            }

            return (
              <div key={field.name}>
                <label
                  htmlFor={`field-${field.name}`}
                  className="mb-1.5 block text-xs font-medium text-foreground"
                >
                  {field.label}
                  {field.required ? (
                    <span className="ml-1 text-destructive">*</span>
                  ) : null}
                </label>

                {field.type === "textarea" ? (
                  <textarea
                    id={`field-${field.name}`}
                    rows={3}
                    value={String(formState[field.name] ?? "")}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        [field.name]: e.target.value,
                      }))
                    }
                    placeholder={field.placeholder}
                    className={cn(
                      "w-full rounded-xl border bg-background/70 px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none",
                      error
                        ? "border-destructive"
                        : "border-border focus:border-brand-cyan/60"
                    )}
                  />
                ) : field.type === "select" ? (
                  <select
                    id={`field-${field.name}`}
                    value={String(formState[field.name] ?? "")}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        [field.name]: e.target.value,
                      }))
                    }
                    className="h-10 w-full rounded-xl border border-border bg-background/70 px-3 text-sm text-foreground focus:border-brand-cyan/60 focus:outline-none"
                  >
                    {field.options?.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                ) : field.type === "image" ? (
                  <div className="flex gap-2">
                    <input
                      id={`field-${field.name}`}
                      type="text"
                      value={String(formState[field.name] ?? "")}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          [field.name]: e.target.value,
                        }))
                      }
                      placeholder={field.placeholder}
                      className={cn(
                        "h-10 flex-1 rounded-xl border bg-background/70 px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none",
                        error
                          ? "border-destructive"
                          : "border-border focus:border-brand-cyan/60"
                      )}
                    />
                    <label className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-brand-cyan/40 bg-primary/15 px-3 text-xs font-medium text-brand-cyan hover:bg-primary/25">
                      {uploadingField === field.name ? (
                        <Loader2 className="size-3.5 animate-spin" />
                      ) : (
                        <Upload className="size-3.5" />
                      )}
                      <span>Upload</span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/svg+xml"
                        onChange={(e) => void handleUpload(field.name, e)}
                        className="sr-only"
                      />
                    </label>
                  </div>
                ) : (
                  <input
                    id={`field-${field.name}`}
                    type={field.type === "number" ? "number" : "text"}
                    value={String(formState[field.name] ?? "")}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        [field.name]: e.target.value,
                      }))
                    }
                    placeholder={field.placeholder}
                    className={cn(
                      "h-10 w-full rounded-xl border bg-background/70 px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none",
                      error
                        ? "border-destructive"
                        : "border-border focus:border-brand-cyan/60"
                    )}
                  />
                )}

                {error ? (
                  <p role="alert" className="mt-1 text-xs text-destructive">
                    {error}
                  </p>
                ) : null}
              </div>
            );
          })}

          <div className="flex items-center justify-end gap-3 border-t border-border/70 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={submitting}
              className="rounded-xl"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={submitting}
              className="btn-premium gap-2 rounded-xl px-5"
            >
              {submitting ? <Loader2 className="size-4 animate-spin" /> : null}
              <span>{isEditing ? "Save Changes" : "Create"}</span>
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
