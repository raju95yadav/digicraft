"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";
import { SITE_CONFIG } from "@/utils/constants";

interface ShareButtonsProps {
  title: string;
  path: string;
}

export function ShareButtons({ title, path }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);
  const shareUrl = `${SITE_CONFIG.url}${path}`;
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(title);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="font-mono text-[11px] text-muted-foreground uppercase">
        Share:
      </span>
      <a
        href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on X"
        className="inline-flex h-8 items-center rounded-lg border border-border/80 bg-background/60 px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:border-brand-cyan/40 hover:text-foreground"
      >
        X
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on LinkedIn"
        className="inline-flex h-8 items-center rounded-lg border border-border/80 bg-background/60 px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:border-brand-cyan/40 hover:text-foreground"
      >
        LinkedIn
      </a>
      <button
        type="button"
        onClick={() => void handleCopy()}
        aria-label="Copy link"
        className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border/80 bg-background/60 px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:border-brand-cyan/40 hover:text-foreground"
      >
        {copied ? (
          <>
            <Check className="size-3.5 text-brand-emerald" />
            <span className="text-brand-emerald">Copied</span>
          </>
        ) : (
          <>
            <Link2 className="size-3.5" />
            <span>Copy</span>
          </>
        )}
      </button>
    </div>
  );
}
