"use client";

import { type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function TeamProfileReveal({ children, index }: { children: ReactNode; index: number }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      className="grid min-w-0 gap-5 py-8 text-brand-charcoal sm:py-10 lg:grid-cols-[6rem_minmax(0,1fr)_minmax(0,1.4fr)_7rem] lg:items-start lg:gap-6"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.5, delay: prefersReducedMotion ? 0 : index * 0.12, ease: "easeOut" }}
    >
      {children}
    </motion.article>
  );
}
