"use client";

import { Children, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function PortfolioGrid({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="mt-10 grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-6">
      {Children.toArray(children).map((child, index) => (
        <motion.div
          key={index}
          className="min-w-0 lg:col-span-2 last:hidden lg:last:block [&>a]:h-full"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 30, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.5, delay: prefersReducedMotion ? 0 : index * 0.05, ease: "easeOut" }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
}
