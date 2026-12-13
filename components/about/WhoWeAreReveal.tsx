"use client";

import { type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export function WhoWeAreReveal({
  children,
  className,
  variant = "slide-up",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  variant?: "heading" | "image" | "slide-up" | "slide-right";
  delay?: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  const horizontal = variant === "heading" || variant === "slide-right";

  return (
    <motion.div
      className={cn(className, horizontal && "[--reveal-x:0px] [--reveal-y:16px] lg:[--reveal-y:0px]", variant === "heading" && "lg:[--reveal-x:-24px]", variant === "slide-right" && "lg:[--reveal-x:24px]")}
      initial={prefersReducedMotion ? false : {
        x: horizontal ? "var(--reveal-x)" : 0,
        y: horizontal ? "var(--reveal-y)" : variant === "image" ? 0 : 16,
        scale: variant === "image" ? 0.97 : 1,
      }}
      whileInView={{ x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.55, delay: prefersReducedMotion ? 0 : delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
