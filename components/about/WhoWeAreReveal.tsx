"use client";

import { type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export function WhoWeAreReveal({
  children,
  className,
  variant = "slide-up",
}: {
  children: ReactNode;
  className?: string;
  variant?: "heading" | "image" | "slide-up";
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className={cn(className, variant === "heading" && "[--reveal-x:0px] [--reveal-y:16px] lg:[--reveal-x:-24px] lg:[--reveal-y:0px]")}
      initial={prefersReducedMotion ? false : {
        x: variant === "heading" ? "var(--reveal-x)" : 0,
        y: variant === "heading" ? "var(--reveal-y)" : variant === "image" ? 0 : 16,
        scale: variant === "image" ? 0.97 : 1,
      }}
      whileInView={{ x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.55, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
