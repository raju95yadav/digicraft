"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  Cloud,
  Globe,
  Palette,
  Smartphone,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { DigiCraftLogo } from "@/components/shared/DigiCraftLogo";

const FLOATING_SERVICES = [
  {
    label: "Web Development",
    icon: Globe,
    position: "top-2 left-0 sm:-left-3",
    depth: 65,
    delay: 0,
    accent: "text-white border-white/20",
  },
  {
    label: "App Development",
    icon: Smartphone,
    position: "top-4 right-0 sm:-right-3",
    depth: 78,
    delay: 0.35,
    accent: "text-white border-white/20",
  },
  {
    label: "UI/UX Design",
    icon: Palette,
    position: "top-1/2 -left-2 -translate-y-1/2 sm:-left-6",
    depth: 58,
    delay: 0.7,
    accent: "text-white border-white/20",
  },
  {
    label: "Cloud Computing Services",
    icon: Cloud,
    position: "top-1/2 -right-2 -translate-y-1/2 sm:-right-6",
    depth: 72,
    delay: 0.5,
    accent: "text-white border-white/20",
  },
  {
    label: "AI/ML",
    icon: Sparkles,
    position: "bottom-6 left-2 sm:left-0",
    depth: 62,
    delay: 0.9,
    accent: "text-white border-white/20",
  },
  {
    label: "Digital Marketing & SEO",
    icon: TrendingUp,
    position: "bottom-4 right-0 sm:-right-2",
    depth: 70,
    delay: 1.15,
    accent: "text-white border-white/20",
  },
];

/**
 * Interactive 3D digital architecture core with pointer-reactive tilt,
 * orbiting rings, glassmorphic 3D cube facets, and floating service labels.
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
        className="pointer-events-none absolute inset-8 rounded-full bg-gradient-to-tr from-white/10 via-neutral-400/8 to-white/10 blur-3xl"
      />

      {/* Interactive 3D tilt container */}
      <motion.div
        style={{ rotateX, rotateY }}
        className="preserve-3d relative flex h-full w-full items-center justify-center"
      >
        {/* Outer orbital ring 1 */}
        <div
          aria-hidden="true"
          className="preserve-3d pointer-events-none absolute h-72 w-72 rounded-full border border-white/20 sm:h-80 sm:w-80"
          style={{
            transform: "rotateX(68deg) rotateY(-18deg) translateZ(-10px)",
          }}
        >
          <div
            className="h-full w-full rounded-full"
            style={{ animation: "hero-spin-slow 18s linear infinite" }}
          >
            <span className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-white shadow-[0_0_14px_3px_rgba(255,255,255,0.45)]" />
            <span className="absolute -bottom-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-neutral-400 shadow-[0_0_10px_2px_rgba(255,255,255,0.3)]" />
          </div>
        </div>

        {/* Outer orbital ring 2 */}
        <div
          aria-hidden="true"
          className="preserve-3d pointer-events-none absolute h-60 w-60 rounded-full border border-dashed border-white/25 sm:h-68 sm:w-68"
          style={{
            transform: "rotateX(58deg) rotateY(28deg) translateZ(10px)",
          }}
        >
          <div
            className="h-full w-full rounded-full"
            style={{ animation: "hero-spin-reverse 22s linear infinite" }}
          >
            <span className="absolute top-1/2 -right-1.5 size-2.5 -translate-y-1/2 rounded-full bg-white shadow-[0_0_12px_2px_rgba(255,255,255,0.45)]" />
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
              className="absolute inset-0 rounded-2xl border border-white/30 bg-gradient-to-br from-white/10 via-neutral-900/60 to-white/5 backdrop-blur-md shadow-[inset_0_0_24px_rgba(255,255,255,0.1)]"
              style={{ transform: "translateZ(56px)" }}
            />
            {/* Back */}
            <div
              className="absolute inset-0 rounded-2xl border border-white/20 bg-gradient-to-br from-white/5 via-neutral-900/50 to-white/5 backdrop-blur-md"
              style={{ transform: "rotateY(180deg) translateZ(56px)" }}
            />
            {/* Right */}
            <div
              className="absolute inset-0 rounded-2xl border border-white/25 bg-gradient-to-br from-white/10 via-neutral-900/50 to-white/5 backdrop-blur-md"
              style={{ transform: "rotateY(90deg) translateZ(56px)" }}
            />
            {/* Left */}
            <div
              className="absolute inset-0 rounded-2xl border border-white/20 bg-gradient-to-br from-white/5 via-neutral-900/50 to-white/5 backdrop-blur-md"
              style={{ transform: "rotateY(-90deg) translateZ(56px)" }}
            />
            {/* Top */}
            <div
              className="absolute inset-0 rounded-2xl border border-white/25 bg-white/8 backdrop-blur-md"
              style={{ transform: "rotateX(90deg) translateZ(56px)" }}
            />
            {/* Bottom */}
            <div
              className="absolute inset-0 rounded-2xl border border-white/15 bg-white/5 backdrop-blur-md"
              style={{ transform: "rotateX(-90deg) translateZ(56px)" }}
            />
          </motion.div>

          {/* Inner glowing DigiCraft core */}
          <div
            className="absolute flex size-16 items-center justify-center rounded-2xl border border-white/35 bg-[#0a0a0a]/95 p-1.5 shadow-[0_0_32px_rgba(255,255,255,0.18)] backdrop-blur-xl"
            style={{ transform: "translateZ(68px)" }}
          >
            <DigiCraftLogo withBadge={false} className="size-11" />
            <span className="absolute -top-1 -right-1 flex size-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
              <span className="relative inline-flex size-2.5 rounded-full bg-white" />
            </span>
          </div>
        </motion.div>

        {/* Floating Service Labels */}
        {FLOATING_SERVICES.map((item) => {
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
              className={`glass-surface absolute ${item.position} flex items-center gap-2 rounded-xl px-3 py-2 shadow-xl shadow-black/30 transition-transform duration-300 hover:scale-105 ${item.accent}`}
            >
              <div className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-secondary/80">
                <Icon className="size-3.5" />
              </div>
              <span className="whitespace-nowrap text-xs font-semibold text-foreground">
                {item.label}
              </span>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.div>
  );
}
