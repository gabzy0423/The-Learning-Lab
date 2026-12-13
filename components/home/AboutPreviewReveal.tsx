"use client";

import { type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function AboutPreviewReveal({ children, media = false }: { children: ReactNode; media?: boolean }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className={media ? "relative isolate h-full" : undefined}
      initial={prefersReducedMotion ? false : { opacity: 0, y: media ? 0 : 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.5,
        delay: prefersReducedMotion || !media ? 0 : 0.15,
        ease: "easeOut",
      }}
    >
      {children}
    </motion.div>
  );
}
