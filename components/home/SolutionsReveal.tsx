"use client";

import { Children, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function SolutionsIntro({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className="grid items-start gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16"
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.5, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export function SolutionsGrid({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="mt-12 grid gap-5 lg:grid-cols-3">
      {Children.toArray(children).map((child, index) => (
        <motion.div
          key={index}
          className="min-w-0 [&>a]:h-full"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.5, delay: prefersReducedMotion ? 0 : 0.12, ease: "easeOut" }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
}
