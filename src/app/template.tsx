"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { EASE_SLEEK } from "@/lib/motion";

export default function Template({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: EASE_SLEEK }}
    >
      {children}
    </motion.div>
  );
}