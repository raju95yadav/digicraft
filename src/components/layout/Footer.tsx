import Link from "next/link";
import { Cpu, Mail, MapPin, Phone } from "lucide-react";
import { NewsletterForm } from "@/components/layout/NewsletterForm";
import { Container } from "@/components/shared/Container";
import { SITE_CONFIG } from "@/utils/constants";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Projects", href: "/projects" },
  { label: "Clients", href: "/clients" },
  { label: "Contact", href: "/contact" },
];

const SERVICE_LINKS = [
  { label: "Web & SaaS Engineering", href: "/services#web-engineering" },
  { label: "AI & Intelligent Systems", href: "/services#ai-systems" },
  { label: "Cloud & DevOps", href: "/services#cloud-devops" },
  { label: "Product Design Systems", href: "/services#design-systems" },
  { label: "Tech Stack", href: "/tech-stack" },
];

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="border-t border-border/80 bg-card/35">
      <Container className="py-14 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Company Details */}
          <div className="space-y-5 lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-xl border border-brand-cyan/30 bg-primary/15 text-brand-cyan">
                <Cpu className="size-4.5" />
              </span>
              <span className="text-lg font-bold tracking-tight text-foreground">
                {SITE_CONFIG.name}
              </span>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              {SITE_CONFIG.description}
            </p>

            <div className="space-y-2 text-sm text-muted-foreground">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-center gap-2 transition-colors hover:text-foreground"
              >
                <Mail className="size-4 text-brand-cyan" />
                <span>{SITE_CONFIG.email}</span>
              </a>
              <a
                href={`tel:${SITE_CONFIG.phone.replace(/[^\d+]/g, "")}`}
                className="flex items-center gap-2 transition-colors hover:text-foreground"
              >
                <Phone className="size-4 text-brand-cyan" />
                <span>{SITE_CONFIG.phone}</span>
              </a>
              <p className="flex items-center gap-2">
                <MapPin className="size-4 text-brand-cyan" />
                <span>{SITE_CONFIG.location}</span>
              </p>
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={SITE_CONFIG.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="DigiCraft on GitHub"
                className="flex size-9 items-center justify-center rounded-lg border border-border/80 bg-background/60 text-muted-foreground transition-colors hover:border-brand-cyan/40 hover:text-foreground"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden="true">
                  <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.96 10.96 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                </svg>
              </a>
              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="DigiCraft on LinkedIn"
                className="flex size-9 items-center justify-center rounded-lg border border-border/80 bg-background/60 text-muted-foreground transition-colors hover:border-brand-cyan/40 hover:text-foreground"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden="true">
                  <path d="M4.98 3.5a2.48 2.48 0 1 0 0 4.96 2.48 2.48 0 0 0 0-4.96ZM3 9h3.96v12H3V9Zm7.24 0h3.8v1.64h.05c.53-1 1.82-2.06 3.75-2.06 4.01 0 4.75 2.64 4.75 6.07V21h-3.96v-5.63c0-1.34-.02-3.07-1.87-3.07-1.87 0-2.16 1.46-2.16 2.97V21h-3.96V9Z" />
                </svg>
              </a>
              <a
                href={SITE_CONFIG.socials.x}
                target="_blank"
                rel="noreferrer"
                aria-label="DigiCraft on X"
                className="flex size-9 items-center justify-center rounded-lg border border-border/80 bg-background/60 text-muted-foreground transition-colors hover:border-brand-cyan/40 hover:text-foreground"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden="true">
                  <path d="M18.9 2H22l-6.77 7.74L23.2 22h-6.24l-4.88-6.39L6.5 22H3.4l7.24-8.28L.8 2h6.4l4.41 5.83L18.9 2Zm-1.1 18h1.73L6.27 3.9H4.42L17.8 20Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4 lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-foreground uppercase">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-brand-cyan"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="space-y-4 lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-foreground uppercase">
              Services
            </h3>
            <ul className="space-y-2.5">
              {SERVICE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-brand-cyan"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="space-y-4 lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-foreground uppercase">
              Newsletter
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Stay updated on our engineering insights, case studies, and
              product launches.
            </p>
            <NewsletterForm />
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border/70 pt-8 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {SITE_CONFIG.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-foreground"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="transition-colors hover:text-foreground"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
