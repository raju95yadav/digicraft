"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface FormValues {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your full name (at least 2 characters).";
  }
  if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (values.phone.trim().length < 7) {
    errors.phone = "Please enter a valid phone number.";
  }
  if (values.subject.trim().length < 3) {
    errors.subject = "Please enter a subject (at least 3 characters).";
  }
  if (values.message.trim().length < 10) {
    errors.message = "Please enter a message (at least 10 characters).";
  }

  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    const field = name as keyof FormValues;

    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (status === "error" || status === "success") {
      setStatus("idle");
      setFeedback("");
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("error");
      setFeedback("Please review the highlighted fields before submitting.");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: FormErrors;
      } | null;

      if (!response.ok || !data?.success) {
        if (data?.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setStatus("error");
        setFeedback(
          data?.error ||
            "Unable to submit your inquiry right now. Please try again later."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message || "Thank you! Your inquiry has been received."
      );
      setValues(INITIAL_VALUES);
      setErrors({});
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while sending your message. Please check your connection and try again."
      );
    }
  };

  const inputBaseClass =
    "w-full rounded-xl border bg-background/70 px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none transition-colors";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="glass-surface glow-border rounded-3xl p-6 sm:p-8"
    >
      <div className="mb-6">
        <h2 className="text-xl font-bold text-foreground sm:text-2xl">
          Send Us a Message
        </h2>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Fill out the form below and our team will get back to you.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-2 block text-xs font-medium text-foreground"
          >
            Full Name <span className="text-destructive">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            placeholder="Alex Morgan"
            className={cn(
              inputBaseClass,
              "h-11",
              errors.name
                ? "border-destructive focus:border-destructive"
                : "border-border focus:border-brand-cyan/60"
            )}
          />
          {errors.name ? (
            <p
              id="contact-name-error"
              role="alert"
              className="mt-1.5 text-xs text-destructive"
            >
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-2 block text-xs font-medium text-foreground"
          >
            Email Address <span className="text-destructive">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            placeholder="alex@company.com"
            className={cn(
              inputBaseClass,
              "h-11",
              errors.email
                ? "border-destructive focus:border-destructive"
                : "border-border focus:border-brand-cyan/60"
            )}
          />
          {errors.email ? (
            <p
              id="contact-email-error"
              role="alert"
              className="mt-1.5 text-xs text-destructive"
            >
              {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="mb-2 block text-xs font-medium text-foreground"
          >
            Phone Number <span className="text-destructive">*</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={values.phone}
            onChange={handleChange}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "contact-phone-error" : undefined}
            placeholder="+1 (555) 234-5678"
            className={cn(
              inputBaseClass,
              "h-11",
              errors.phone
                ? "border-destructive focus:border-destructive"
                : "border-border focus:border-brand-cyan/60"
            )}
          />
          {errors.phone ? (
            <p
              id="contact-phone-error"
              role="alert"
              className="mt-1.5 text-xs text-destructive"
            >
              {errors.phone}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="mb-2 block text-xs font-medium text-foreground"
          >
            Subject <span className="text-destructive">*</span>
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            required
            value={values.subject}
            onChange={handleChange}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={
              errors.subject ? "contact-subject-error" : undefined
            }
            placeholder="New SaaS Platform Build"
            className={cn(
              inputBaseClass,
              "h-11",
              errors.subject
                ? "border-destructive focus:border-destructive"
                : "border-border focus:border-brand-cyan/60"
            )}
          />
          {errors.subject ? (
            <p
              id="contact-subject-error"
              role="alert"
              className="mt-1.5 text-xs text-destructive"
            >
              {errors.subject}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-message"
          className="mb-2 block text-xs font-medium text-foreground"
        >
          Project Details <span className="text-destructive">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={values.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? "contact-message-error" : undefined
          }
          placeholder="Tell us about your goals, timeline, and key technical requirements..."
          className={cn(
            inputBaseClass,
            "py-3",
            errors.message
              ? "border-destructive focus:border-destructive"
              : "border-border focus:border-brand-cyan/60"
          )}
        />
        {errors.message ? (
          <p
            id="contact-message-error"
            role="alert"
            className="mt-1.5 text-xs text-destructive"
          >
            {errors.message}
          </p>
        ) : null}
      </div>

      {status === "success" && feedback ? (
        <div
          role="status"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-brand-emerald/40 bg-brand-emerald/10 p-4 text-sm text-brand-emerald"
        >
          <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      ) : null}

      {status === "error" && feedback ? (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      ) : null}

      <div className="mt-6">
        <Button
          type="submit"
          size="lg"
          disabled={status === "submitting"}
          className="btn-premium h-12 w-full gap-2 rounded-xl text-sm font-semibold sm:w-auto sm:px-8"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              <span>Sending Inquiry...</span>
            </>
          ) : (
            <>
              <Send className="size-4" />
              <span>Send Message</span>
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
