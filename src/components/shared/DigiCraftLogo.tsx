import { useId } from "react";
import { cn } from "@/lib/utils";

interface DigiCraftLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  withBadge?: boolean;
}

const SIZE_CLASSES = {
  sm: "size-8",
  md: "size-9",
  lg: "size-12",
} as const;

/**
 * Custom DigiCraft "DC" monogram with interlocking D & C letterforms
 * and a glowing central pulse waveform, matching the brand mark.
 */
export function DigiCraftLogo({
  className,
  size = "md",
  withBadge = true,
}: DigiCraftLogoProps) {
  const uid = useId().replace(/:/g, "");
  const gradId = `dc-grad-${uid}`;
  const pulseGradId = `dc-pulse-${uid}`;
  const glowId = `dc-glow-${uid}`;

  const svg = (
    <svg
      viewBox="0 0 120 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-full w-full", !withBadge && SIZE_CLASSES[size], className)}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="12" y1="16" x2="108" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7C3AED" />
          <stop offset="48%" stopColor="#C026D3" />
          <stop offset="100%" stopColor="#FB3796" />
        </linearGradient>

        <linearGradient id={pulseGradId} x1="4" y1="40" x2="116" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7C3AED" stopOpacity="0" />
          <stop offset="15%" stopColor="#8B5CF6" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#E879F9" stopOpacity="1" />
          <stop offset="85%" stopColor="#FB3796" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#FB3796" stopOpacity="0" />
        </linearGradient>

        <filter id={glowId} x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="2.4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Left "D" — upper & lower halves split slightly by the pulse */}
      <path
        d="M22 37V17H40C51.5 17 59 24.5 59 37"
        stroke={`url(#${gradId})`}
        strokeWidth="7.5"
        strokeLinecap="square"
      />
      <path
        d="M22 43V63H40C51.5 63 59 55.5 59 43"
        stroke={`url(#${gradId})`}
        strokeWidth="7.5"
        strokeLinecap="square"
      />

      {/* Right interlocking "C" — open on the left-top, looping under D */}
      <path
        d="M68 17H82C93.5 17 101 24.5 101 37"
        stroke={`url(#${gradId})`}
        strokeWidth="7.5"
        strokeLinecap="square"
      />
      <path
        d="M57 43C57 55.5 64.5 63 76 63H82C93.5 63 101 55.5 101 43"
        stroke={`url(#${gradId})`}
        strokeWidth="7.5"
        strokeLinecap="square"
      />

      {/* Glowing central pulse / heartbeat waveform */}
      <g filter={`url(#${glowId})`}>
        <path
          d="M5 40H26L33 33L41 47L47 40H65L72 33L80 47L86 40H115"
          stroke={`url(#${pulseGradId})`}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );

  if (!withBadge) {
    return svg;
  }

  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-fuchsia-500/35 bg-[#0b0518] p-1 shadow-[0_0_20px_rgba(192,38,211,0.22)]",
        SIZE_CLASSES[size],
        className
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-radial from-fuchsia-600/20 via-transparent to-transparent"
      />
      {svg}
    </span>
  );
}
