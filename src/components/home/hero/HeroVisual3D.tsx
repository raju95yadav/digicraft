"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  Cloud,
  Code2,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { DigiCraftLogo } from "@/components/shared/DigiCraftLogo";

const FLOATING_TECH_LABELS = [
  {
    label: "Next.js 16",
    sub: "Edge SSR",
    icon: Zap,
    position: "top-4 left-2 sm:left-0",
    depth: 65,
    delay: 0,
    accent: "text-brand-cyan border-brand-cyan/35",
  },
  {
    label: "Applied AI",
    sub: "RAG & Agents",
    icon: Sparkles,
    position: "top-10 right-0 sm:-right-2",
    depth: 80,
    delay: 0.4,
    accent: "text-brand-indigo border-brand-indigo/35",
  },
  {
    label: "Edge Cloud",
    sub: "Global Mesh",
    icon: Cloud,
    position: "bottom-16 -left-2 sm:-left-4",
    depth: 55,
    delay: 0.8,
    accent: "text-brand-emerald border-brand-emerald/35",
  },
  {
    label: "TypeScript",
    sub: "End-to-End",
    icon: Code2,
    position: "bottom-8 right-0 sm:-right-2",
    depth: 72,
    delay: 1.1,
    accent: "text-primary border-primary/35",
  },
  {
    label: "Zero-Trust",
    sub: "SOC2 Ready",
    icon: ShieldCheck,
    position: "-top-2 left-1/2 -translate-x-1/2",
    depth: 50,
    delay: 0.6,
    accent: "text-brand-cyan border-brand-cyan/30",
  },
];

/**
 * Interactive 3D digital architecture core with pointer-reactive tilt,
 * orbiting rings, glassmorphic 3D cube facets, and floating technology labels.
 */
export function HeroVisual3D() {
  const stageRef = useRef<HTMLDivElement | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [14, -14]), {
    stiffness: 160,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-16, 16]), {
    stiffness: 160,
    damping: 20,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={stageRef}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto flex h-[360px] w-full max-w-[440px] items-center justify-center select-none sm:h-[420px] lg:h-[460px]"
      style={{ perspective: 1100 }}
    >
      {/* Ambient core glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-8 rounded-full bg-gradient-to-tr from-primary/25 via-brand-cyan/20 to-brand-indigo/25 blur-3xl"
      />

      {/* Interactive 3D tilt container */}
      <motion.div
        style={{ rotateX, rotateY }}
        className="preserve-3d relative flex h-full w-full items-center justify-center"
      >
        {/* Outer orbital ring 1 */}
        <div
          aria-hidden="true"
          className="preserve-3d pointer-events-none absolute h-72 w-72 rounded-full border border-brand-cyan/25 sm:h-80 sm:w-80"
          style={{
            transform: "rotateX(68deg) rotateY(-18deg) translateZ(-10px)",
          }}
        >
          <div
            className="h-full w-full rounded-full"
            style={{ animation: "hero-spin-slow 18s linear infinite" }}
          >
            <span className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-brand-cyan shadow-[0_0_16px_4px_rgba(56,189,248,0.65)]" />
            <span className="absolute -bottom-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-brand-indigo shadow-[0_0_12px_3px_rgba(129,140,248,0.6)]" />
          </div>
        </div>

        {/* Outer orbital ring 2 */}
        <div
          aria-hidden="true"
          className="preserve-3d pointer-events-none absolute h-60 w-60 rounded-full border border-dashed border-brand-indigo/35 sm:h-68 sm:w-68"
          style={{
            transform: "rotateX(58deg) rotateY(28deg) translateZ(10px)",
          }}
        >
          <div
            className="h-full w-full rounded-full"
            style={{ animation: "hero-spin-reverse 22s linear infinite" }}
          >
            <span className="absolute top-1/2 -right-1.5 size-2.5 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_14px_3px_rgba(99,102,241,0.7)]" />
          </div>
        </div>

        {/* Central 3D Crystalline Digital Core */}
        <motion.div
          animate={{ y: [-7, 7, -7] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          className="preserve-3d relative flex size-36 items-center justify-center sm:size-40"
          style={{ transform: "translateZ(24px)" }}
        >
          {/* Rotating 3D Cube Shell */}
          <motion.div
            animate={{ rotateY: [0, 360], rotateX: [18, 28, 18] }}
            transition={{
              rotateY: { duration: 20, repeat: Infinity, ease: "linear" },
              rotateX: { duration: 8, repeat: Infinity, ease: "easeInOut" },
            }}
            className="preserve-3d relative size-28 sm:size-32"
          >
            {/* Front */}
            <div
              className="absolute inset-0 rounded-2xl border border-brand-cyan/45 bg-gradient-to-br from-brand-cyan/15 via-card/60 to-brand-indigo/15 backdrop-blur-md shadow-[inset_0_0_24px_rgba(56,189,248,0.18)]"
              style={{ transform: "translateZ(56px)" }}
            />
            {/* Back */}
            <div
              className="absolute inset-0 rounded-2xl border border-brand-indigo/35 bg-gradient-to-br from-brand-indigo/15 via-card/50 to-primary/15 backdrop-blur-md"
              style={{ transform: "rotateY(180deg) translateZ(56px)" }}
            />
            {/* Right */}
            <div
              className="absolute inset-0 rounded-2xl border border-primary/40 bg-gradient-to-br from-primary/15 via-card/50 to-brand-cyan/15 backdrop-blur-md"
              style={{ transform: "rotateY(90deg) translateZ(56px)" }}
            />
            {/* Left */}
            <div
              className="absolute inset-0 rounded-2xl border border-brand-cyan/35 bg-gradient-to-br from-brand-cyan/10 via-card/50 to-brand-indigo/15 backdrop-blur-md"
              style={{ transform: "rotateY(-90deg) translateZ(56px)" }}
            />
            {/* Top */}
            <div
              className="absolute inset-0 rounded-2xl border border-brand-cyan/40 bg-brand-cyan/10 backdrop-blur-md"
              style={{ transform: "rotateX(90deg) translateZ(56px)" }}
            />
            {/* Bottom */}
            <div
              className="absolute inset-0 rounded-2xl border border-brand-indigo/30 bg-brand-indigo/10 backdrop-blur-md"
              style={{ transform: "rotateX(-90deg) translateZ(56px)" }}
            />
          </motion.div>

          {/* Inner glowing DigiCraft core */}
          <div
            className="absolute flex size-16 items-center justify-center rounded-2xl border border-fuchsia-500/45 bg-[#0b0518]/90 p-1.5 shadow-[0_0_36px_rgba(192,38,211,0.42)] backdrop-blur-xl"
            style={{ transform: "translateZ(68px)" }}
          >
            <DigiCraftLogo withBadge={false} className="size-11" />
            <span className="absolute -top-1 -right-1 flex size-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-emerald opacity-75" />
              <span className="relative inline-flex size-2.5 rounded-full bg-brand-emerald" />
            </span>
          </div>
        </motion.div>

        {/* Floating Technology Labels */}
        {FLOATING_TECH_LABELS.map((item) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.label}
              animate={{ y: [-5, 5, -5] }}
              transition={{
                duration: 4.5 + item.delay,
                delay: item.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ transform: `translateZ(${item.depth}px)` }}
              className={`glass-surface absolute ${item.position} flex items-center gap-2.5 rounded-xl px-3 py-2 shadow-xl shadow-black/30 transition-transform duration-300 hover:scale-105 ${item.accent}`}
            >
              <div className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-secondary/80">
                <Icon className="size-3.5" />
              </div>
              <div className="leading-tight">
                <div className="text-xs font-semibold text-foreground">
                  {item.label}
                </div>
                <div className="font-mono text-[10px] text-muted-foreground">
                  {item.sub}
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.div>
  );
}
