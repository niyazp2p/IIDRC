"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import {
  fadeUpVariants,
  maskRevealVariants,
  scaleRevealVariants,
  VIEWPORT_CONFIG,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: "fade-up" | "scale" | "mask";
}

export function Reveal({
  children,
  className,
  delay = 0,
  variant = "fade-up",
}: RevealProps) {
  if (variant === "mask") {
    return (
      <div className={cn("overflow-hidden", className)}>
        <motion.div
          custom={delay}
          variants={maskRevealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
        >
          {children}
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div
      custom={delay}
      variants={variant === "scale" ? scaleRevealVariants : fadeUpVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      className={className}
    >
      {children}
    </motion.div>
  );
}