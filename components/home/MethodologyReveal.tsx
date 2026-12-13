"use client";

import { type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function MethodologyReveal({ children, image = false }: { children: ReactNode; image?: boolean }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className={image ? "[--reveal-x:0px] [--reveal-y:16px] lg:[--reveal-x:-20px] lg:[--reveal-y:0px]" : "[--reveal-x:0px] [--reveal-y:16px]"}
      initial={prefersReducedMotion ? false : { opacity: 0, x: "var(--reveal-x)", y: "var(--reveal-y)" }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.5, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export function MethodologyStep({ children, index }: { children: ReactNode; index: number }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.li
      className="flex gap-3"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.5, delay: prefersReducedMotion ? 0 : index * 0.15, ease: "easeOut" }}
    >
      {children}
    </motion.li>
  );
}
