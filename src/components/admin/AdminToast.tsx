"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, X } from "lucide-react";

export interface ToastItem {
  id: string;
  type: "success" | "error";
  message: string;
}

interface AdminToastProps {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}

export function AdminToast({ toasts, onDismiss }: AdminToastProps) {
  return (
    <div className="fixed right-4 bottom-4 z-50 flex w-full max-w-sm flex-col gap-2">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            role={toast.type === "error" ? "alert" : "status"}
            className={
              toast.type === "success"
                ? "flex items-center justify-between gap-3 rounded-xl border border-brand-emerald/40 bg-card/95 p-3.5 text-xs text-brand-emerald shadow-xl backdrop-blur-xl"
                : "flex items-center justify-between gap-3 rounded-xl border border-destructive/40 bg-card/95 p-3.5 text-xs text-destructive shadow-xl backdrop-blur-xl"
            }
          >
            <div className="flex items-center gap-2">
              {toast.type === "success" ? (
                <CheckCircle2 className="size-4 shrink-0" />
              ) : (
                <AlertCircle className="size-4 shrink-0" />
              )}
              <span>{toast.message}</span>
            </div>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
              className="rounded p-0.5 opacity-70 transition-opacity hover:opacity-100"
            >
              <X className="size-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
