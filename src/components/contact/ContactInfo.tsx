import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/utils/constants";

export function ContactInfo() {
  return (
    <aside className="space-y-6">
      <div className="glass-surface glow-border rounded-3xl p-6 sm:p-8">
        <p className="font-mono text-xs font-semibold tracking-wider text-brand-cyan uppercase">
          Direct Channels
        </p>
        <h2 className="mt-2 text-xl font-bold text-foreground">
          Contact Information
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Prefer direct outreach? Reach our engineering and partnership desk
          through any of the channels below.
        </p>

        <div className="mt-6 space-y-4">
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="flex items-start gap-3.5 rounded-2xl border border-border/70 bg-background/50 p-4 transition-colors hover:border-brand-cyan/40"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-brand-cyan/30 bg-primary/15 text-brand-cyan">
              <Mail className="size-4.5" />
            </span>
            <div>
              <p className="font-mono text-[11px] text-muted-foreground uppercase">
                Email
              </p>
              <p className="text-sm font-semibold text-foreground">
                {SITE_CONFIG.email}
              </p>
            </div>
          </a>

          <a
            href={`tel:${SITE_CONFIG.phone.replace(/[^\d+]/g, "")}`}
            className="flex items-start gap-3.5 rounded-2xl border border-border/70 bg-background/50 p-4 transition-colors hover:border-brand-cyan/40"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-brand-cyan/30 bg-primary/15 text-brand-cyan">
              <Phone className="size-4.5" />
            </span>
            <div>
              <p className="font-mono text-[11px] text-muted-foreground uppercase">
                Phone
              </p>
              <p className="text-sm font-semibold text-foreground">
                {SITE_CONFIG.phone}
              </p>
            </div>
          </a>

          <div className="flex items-start gap-3.5 rounded-2xl border border-border/70 bg-background/50 p-4">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-brand-cyan/30 bg-primary/15 text-brand-cyan">
              <MapPin className="size-4.5" />
            </span>
            <div>
              <p className="font-mono text-[11px] text-muted-foreground uppercase">
                Locations
              </p>
              <p className="text-sm font-semibold text-foreground">
                {SITE_CONFIG.location}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-2xl border border-border/70 bg-background/50 p-4">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-brand-cyan/30 bg-primary/15 text-brand-cyan">
              <Clock className="size-4.5" />
            </span>
            <div>
              <p className="font-mono text-[11px] text-muted-foreground uppercase">
                Availability
              </p>
              <p className="text-sm font-semibold text-foreground">
                Mon – Fri, 9:00 AM – 6:30 PM
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-surface glow-border rounded-3xl p-6 sm:p-8">
        <p className="font-mono text-xs font-semibold tracking-wider text-brand-cyan uppercase">
          Connect Online
        </p>
        <h3 className="mt-2 text-lg font-bold text-foreground">
          Social Channels
        </h3>
        <div className="mt-4 grid grid-cols-3 gap-3">
          <a
            href={SITE_CONFIG.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl border border-border/80 bg-background/60 px-3 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-brand-cyan/40 hover:text-brand-cyan"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden="true">
              <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.96 10.96 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
            </svg>
            <span>GitHub</span>
          </a>
          <a
            href={SITE_CONFIG.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl border border-border/80 bg-background/60 px-3 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-brand-cyan/40 hover:text-brand-cyan"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden="true">
              <path d="M4.98 3.5a2.48 2.48 0 1 0 0 4.96 2.48 2.48 0 0 0 0-4.96ZM3 9h3.96v12H3V9Zm7.24 0h3.8v1.64h.05c.53-1 1.82-2.06 3.75-2.06 4.01 0 4.75 2.64 4.75 6.07V21h-3.96v-5.63c0-1.34-.02-3.07-1.87-3.07-1.87 0-2.16 1.46-2.16 2.97V21h-3.96V9Z" />
            </svg>
            <span>LinkedIn</span>
          </a>
          <a
            href={SITE_CONFIG.socials.x}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl border border-border/80 bg-background/60 px-3 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-brand-cyan/40 hover:text-brand-cyan"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden="true">
              <path d="M18.9 2H22l-6.77 7.74L23.2 22h-6.24l-4.88-6.39L6.5 22H3.4l7.24-8.28L.8 2h6.4l4.41 5.83L18.9 2Zm-1.1 18h1.73L6.27 3.9H4.42L17.8 20Z" />
            </svg>
            <span>X</span>
          </a>
        </div>
      </div>
    </aside>
  );
}
