"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, Cpu, Loader2, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AdminLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setError("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = (await response.json().catch(() => null)) as {
        success?: boolean;
        error?: string;
      } | null;

      if (!response.ok || !data?.success) {
        setStatus("error");
        setError(data?.error || "Authentication failed.");
        return;
      }

      router.push("/admin/dashboard");
      router.refresh();
    } catch {
      setStatus("error");
      setError("Network error while signing in.");
    }
  };

  return (
    <div className="glass-surface glow-border w-full max-w-md rounded-3xl p-8">
      <div className="flex flex-col items-center text-center">
        <span className="flex size-12 items-center justify-center rounded-2xl border border-brand-cyan/30 bg-primary/15 text-brand-cyan">
          <Cpu className="size-6" />
        </span>
        <h1 className="mt-4 text-2xl font-bold text-foreground">
          DigiCraft Admin
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Sign in to manage services, projects, products, and inquiries.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-7 space-y-4">
        <div>
          <label
            htmlFor="admin-email"
            className="mb-1.5 block text-xs font-medium text-foreground"
          >
            Admin Email
          </label>
          <input
            id="admin-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@digicraft.one"
            className="h-11 w-full rounded-xl border border-border bg-background/70 px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand-cyan/60 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="admin-password"
            className="mb-1.5 block text-xs font-medium text-foreground"
          >
            Password
          </label>
          <input
            id="admin-password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••••••"
            className="h-11 w-full rounded-xl border border-border bg-background/70 px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand-cyan/60 focus:outline-none"
          />
        </div>

        {status === "error" && error ? (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-xs text-destructive"
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0" />
            <span>{error}</span>
          </div>
        ) : null}

        <Button
          type="submit"
          size="lg"
          disabled={status === "loading"}
          className="btn-premium h-11 w-full gap-2 rounded-xl text-sm font-semibold"
        >
          {status === "loading" ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              <span>Signing In...</span>
            </>
          ) : (
            <>
              <Lock className="size-4" />
              <span>Sign In</span>
            </>
          )}
        </Button>
      </form>
    </div>
  );
}
