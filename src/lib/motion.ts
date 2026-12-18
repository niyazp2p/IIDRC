import type { Transition, Variants } from "motion/react";

/**
 * Unified Swiss-sleek easing curve: fast start, smooth velvet deceleration.
 */
export const EASE_SLEEK = [0.22, 1, 0.36, 1] as const;

export const TRANSITION_BASE: Transition = {
  duration: 0.6,
  ease: EASE_SLEEK,
};

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.2,
} as const;

export const fadeUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 22,
  },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.58,
      delay,
      ease: EASE_SLEEK,
    },
  }),
};

export const maskRevealVariants: Variants = {
  hidden: {
    y: "105%",
    opacity: 0,
  },
  visible: (delay: number = 0) => ({
    y: "0%",
    opacity: 1,
    transition: {
      duration: 0.65,
      delay,
      ease: EASE_SLEEK,
    },
  }),
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.05,
    },
  },
};

export const scaleRevealVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.96,
  },
  visible: (delay: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      delay,
      ease: EASE_SLEEK,
    },
  }),
};