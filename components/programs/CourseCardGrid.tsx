"use client";

import { Children, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function CourseCardGrid({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {Children.toArray(children).map((child, index) => (
        <motion.div
          key={index}
          className="min-w-0 [&>article]:h-full"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.5, delay: prefersReducedMotion ? 0 : index * 0.15, ease: "easeOut" }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
}
