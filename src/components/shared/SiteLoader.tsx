"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function SiteLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    let minDelayDone = false;
    let pageLoaded = document.readyState === "complete";

    const tryHide = () => {
      if (minDelayDone && pageLoaded) {
        setVisible(false);
      }
    };

    const minTimer = window.setTimeout(() => {
      minDelayDone = true;
      tryHide();
    }, 1100);

    const handleLoad = () => {
      pageLoaded = true;
      tryHide();
    };

    if (!pageLoaded) {
      window.addEventListener("load", handleLoad);
    }

    const fallbackTimer = window.setTimeout(() => {
      setVisible(false);
    }, 3000);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(minTimer);
      window.clearTimeout(fallbackTimer);
      window.removeEventListener("load", handleLoad);
    };
  }, []);

  useEffect(() => {
    if (!visible) {
      document.body.style.overflow = "";
    }
  }, [visible]);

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
            initial={{ opacity: 0.4, scale: 0.98 }}
            animate={{
              opacity: [0.45, 1, 0.7, 1],
              color: ["#737373", "#FFFFFF", "#A3A3A3", "#FFFFFF"],
              scale: 1,
            }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="text-[clamp(3rem,13vw,11rem)] font-extrabold uppercase tracking-[-0.05em] text-white"
          >
            DIGICRAFT
          </motion.span>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
