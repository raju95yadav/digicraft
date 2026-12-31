import Link from "next/link";
import { ArrowUpRight, Cpu, Mail, MapPin } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { FOOTER_COLUMNS, SITE_CONFIG } from "@/utils/constants";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="border-t border-border/80 bg-card/40">
      <Container className="py-14 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-xl border border-primary/30 bg-primary/15 text-brand-cyan">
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
              <p className="flex items-center gap-2">
                <MapPin className="size-4 text-brand-cyan" />
                <span>{SITE_CONFIG.location}</span>
              </p>
            </div>

            <div className="pt-1">
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ variant: "outline", size: "default" }),
                  "gap-1.5 rounded-lg"
                )}
              >
                <span>Schedule a Discovery Call</span>
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title} className="space-y-4">
                <h3 className="font-mono text-xs font-semibold tracking-wider text-foreground uppercase">
                  {column.title}
                </h3>
                <ul className="space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border/70 pt-8 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {SITE_CONFIG.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a
              href={SITE_CONFIG.socials.github}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-foreground"
            >
              GitHub
            </a>
            <a
              href={SITE_CONFIG.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-foreground"
            >
              LinkedIn
            </a>
            <a
              href={SITE_CONFIG.socials.x}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-foreground"
            >
              X
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
