"use client";

import { useRef, useState, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  glowColor?: "cyan" | "indigo";
}

/**
 * Magnetic hover wrapper with a glowing animated border aura.
 * Pulls slightly toward the cursor within its bounds and resets smoothly.
 */
export function MagneticButton({
  children,
  className,
  strength = 0.26,
  glowColor = "cyan",
}: MagneticButtonProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hovered, setHovered] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 260, damping: 18, mass: 0.5 });
  const springY = useSpring(rawY, { stiffness: 260, damping: 18, mass: 0.5 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    rawX.set(offsetX * strength);
    rawY.set(offsetY * strength);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={containerRef}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={cn("group/magnetic relative inline-flex rounded-xl p-[1px]", className)}
    >
      {/* Glowing animated border aura */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 rounded-xl opacity-60 transition-opacity duration-300 group-hover/magnetic:opacity-100",
          glowColor === "cyan"
            ? "bg-gradient-to-r from-brand-cyan/60 via-primary/70 to-brand-indigo/60"
            : "bg-gradient-to-r from-brand-indigo/50 via-brand-cyan/60 to-primary/50"
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -inset-1 rounded-2xl blur-md transition-opacity duration-300",
          hovered ? "opacity-55" : "opacity-0",
          glowColor === "cyan"
            ? "bg-gradient-to-r from-brand-cyan/50 via-primary/40 to-brand-indigo/50"
            : "bg-gradient-to-r from-brand-indigo/40 via-brand-cyan/40 to-primary/40"
        )}
      />
      <div className="relative z-10 inline-flex rounded-[11px]">{children}</div>
    </motion.div>
  );
}
