"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  ChevronDown,
  Cpu,
  Layers,
  Rocket,
  Sparkles,
} from "lucide-react";
import { HeroBackground } from "@/components/home/hero/HeroBackground";
import { HeroVisual3D } from "@/components/home/hero/HeroVisual3D";
import { MagneticButton } from "@/components/home/hero/MagneticButton";
import { Container } from "@/components/shared/Container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const HEADLINE_WORDS: Array<{ text: string; highlight?: boolean }> = [
  { text: "We" },
  { text: "Craft" },
  { text: "Intelligent", highlight: true },
  { text: "Software", highlight: true },
  { text: "Built" },
  { text: "to" },
  { text: "Scale" },
];

const TRUST_INDICATORS = [
  {
    icon: Rocket,
    value: "120+",
    label: "Projects Delivered",
  },
  {
    icon: Cpu,
    value: "40+",
    label: "Technologies",
  },
  {
    icon: Award,
    value: "99.2%",
    label: "Client Satisfaction",
  },
];

export function Hero() {
  return (
    <section className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-center overflow-hidden pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-20 lg:pb-24">
      <HeroBackground />

      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Headline, Description, CTAs, Trust Indicators */}
          <div className="text-center lg:col-span-7 lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-cyan/30 bg-secondary/75 px-4 py-1.5 font-mono text-xs font-medium text-brand-cyan shadow-sm backdrop-blur-md"
            >
              <Sparkles className="size-3.5" />
              <span>Digital Product Engineering Studio</span>
              <span className="ml-1 inline-flex size-1.5 rounded-full bg-brand-emerald" />
            </motion.div>

            {/* Word-by-word animated headline */}
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl xl:text-6xl xl:leading-[1.08]">
              {HEADLINE_WORDS.map((word, index) => (
                <motion.span
                  key={`${word.text}-${index}`}
                  initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{
                    duration: 0.48,
                    delay: 0.08 + index * 0.065,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={cn(
                    "mr-[0.26em] inline-block last:mr-0",
                    word.highlight && "text-gradient-animated relative"
                  )}
                >
                  {word.text}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.52, ease: "easeOut" }}
              className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0"
            >
              DigiCraft partners with ambitious founders and engineering teams
              to architect high-velocity web platforms, AI-native products, and
              refined design systems engineered for long-term scale.
            </motion.p>

            {/* Magnetic CTAs with glowing borders */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.62, ease: "easeOut" }}
              className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
            >
              <MagneticButton glowColor="cyan">
                <Link
                  href="/contact"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "btn-premium group h-12 gap-2 rounded-[11px] px-7 text-sm font-semibold"
                  )}
                >
                  <span>Start a Project</span>
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </MagneticButton>

              <MagneticButton glowColor="indigo">
                <Link
                  href="/services"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "h-12 gap-2 rounded-[11px] border-transparent bg-card/75 px-7 text-sm font-medium backdrop-blur-md hover:bg-card/95"
                  )}
                >
                  <Layers className="size-4 text-brand-cyan" />
                  <span>Explore Services</span>
                </Link>
              </MagneticButton>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.74, ease: "easeOut" }}
              className="mt-12 grid grid-cols-3 gap-3 sm:gap-4"
            >
              {TRUST_INDICATORS.map(({ icon: Icon, value, label }) => (
                <div
                  key={label}
                  className="glass-surface glow-border rounded-xl px-3 py-3.5 text-left sm:px-4"
                >
                  <div className="flex items-center gap-2">
                    <Icon className="size-4 shrink-0 text-brand-cyan" />
                    <span className="text-lg font-bold tracking-tight text-foreground sm:text-xl">
                      {value}
                    </span>
                  </div>
                  <p className="mt-1 truncate text-[11px] font-medium text-muted-foreground sm:text-xs">
                    {label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Interactive 3D Digital Object + Floating Tech Labels */}
          <div className="lg:col-span-5">
            <HeroVisual3D />
          </div>
        </div>
      </Container>

      {/* Animated Scroll-Down Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.9, ease: "easeOut" }}
        className="mt-10 flex justify-center lg:mt-6"
      >
        <a
          href="#services"
          aria-label="Scroll to services section"
          className="group inline-flex flex-col items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-brand-cyan"
        >
          <span className="font-mono text-[11px] tracking-wider uppercase">
            Scroll to explore
          </span>
          <span className="flex h-8 w-5 items-start justify-center rounded-full border border-border/80 bg-card/50 p-1 backdrop-blur-sm transition-colors group-hover:border-brand-cyan/50">
            <motion.span
              animate={{ y: [0, 10, 0], opacity: [1, 0.35, 1] }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="h-1.5 w-1 rounded-full bg-brand-cyan"
            />
          </span>
          <motion.span
            animate={{ y: [0, 3, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="size-3.5 text-brand-cyan/75" />
          </motion.span>
        </a>
      </motion.div>
    </section>
  );
}
