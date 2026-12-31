"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;

    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });

      if (!response.ok) {
        throw new Error("Subscription request failed.");
      }

      setStatus("success");
      setFeedback("Subscribed! We'll share engineering updates soon.");
      setEmail("");
    } catch {
      setStatus("error");
      setFeedback("Unable to subscribe right now. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2.5">
      <div className="flex gap-2">
        <label htmlFor="footer-newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="footer-newsletter-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          className="h-10 min-w-0 flex-1 rounded-xl border border-border bg-background/70 px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand-cyan/60 focus:outline-none"
        />
        <Button
          type="submit"
          size="icon"
          disabled={status === "submitting"}
          aria-label="Subscribe to newsletter"
          className="btn-premium size-10 shrink-0 rounded-xl"
        >
          {status === "submitting" ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <ArrowRight className="size-4" />
          )}
        </Button>
      </div>

      {feedback ? (
        <p
          className={
            status === "success"
              ? "flex items-center gap-1.5 text-xs text-brand-emerald"
              : "text-xs text-destructive"
          }
        >
          {status === "success" ? <CheckCircle2 className="size-3.5 shrink-0" /> : null}
          <span>{feedback}</span>
        </p>
      ) : (
        <p className="text-xs text-muted-foreground">
          Monthly engineering notes &amp; product releases. No spam.
        </p>
      )}
    </form>
  );
}
