"use client";

import { Children, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function MethodCards({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="mt-10 grid gap-5 md:grid-cols-2">
      {Children.toArray(children).map((child, index) => (
        <motion.div
          key={index}
          className="min-w-0 [&>div]:h-full"
          initial={prefersReducedMotion ? false : { scale: 0.96 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.5, delay: prefersReducedMotion ? 0 : index * 0.12, ease: "easeOut" }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
}
