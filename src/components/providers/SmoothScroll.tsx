"use client";

import { ReactLenis } from "lenis/react";
import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { EASE_SLEEK } from "@/lib/motion";

interface SmoothScrollProps {
  children: ReactNode;
}

export function SmoothScroll({ children }: SmoothScrollProps) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.55, ease: EASE_SLEEK }}
    >
      <ReactLenis
        root
        options={{
          lerp: 0.085,
          duration: 1.1,
          smoothWheel: true,
          wheelMultiplier: 0.95,
        }}
      >
        {children}
      </ReactLenis>
    </MotionConfig>
  );
}