"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/**
 * Full-screen Femur-style monochrome preloader displaying "DIGICRAFT"
 * on initial site load, then smoothly fading away to reveal the page.
 */
export function SiteLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const duration = prefersReducedMotion ? 250 : 1150;
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, duration);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="digicraft-site-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0A0A0A] select-none"
          aria-label="Loading DigiCraft"
          role="status"
        >
          <motion.span
            initial={{ opacity: 0.35, scale: 0.98 }}
            animate={{
              opacity: [0.4, 1, 0.65, 1],
              color: ["#737373", "#FFFFFF", "#A3A3A3", "#FFFFFF"],
              scale: 1,
            }}
            transition={{ duration: 0.95, ease: "easeInOut" }}
            className="text-[clamp(3rem,13vw,11rem)] font-extrabold uppercase tracking-[-0.05em] text-white"
          >
            DIGICRAFT
          </motion.span>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
