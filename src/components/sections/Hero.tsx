"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { EASE_SLEEK } from "@/lib/motion";

interface HeroProps {
  onOpenNotice: () => void;
}

export function Hero({ onOpenNotice }: HeroProps) {
  return (
    <section className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-ink lg:items-center">
      {/* Full-Bleed Banner */}
      <div className="absolute inset-0">
        <Image
          src="/banner.png"
          alt="IIDRC Online Dispute Resolution"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-[66%_center] sm:object-[60%_center] lg:object-center"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/35 to-ink/25 lg:bg-gradient-to-r lg:from-ink/70 lg:via-ink/30 lg:to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-ink/45 to-transparent"
        />
      </div>

      {/* Content Container */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-28 pb-[max(3.25rem,env(safe-area-inset-bottom))] sm:px-6 sm:pb-16 lg:px-8 lg:py-0">
        <div className="mx-auto max-w-xl text-center lg:mx-0 lg:text-left">
          <h1 className="text-[clamp(2.15rem,7.5vw,4.75rem)] font-medium leading-[1.06] tracking-[-0.03em] text-white">
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: "105%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.06, ease: EASE_SLEEK }}
                className="block"
              >
                Resolve disputes online.
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1.5">
              <motion.span
                initial={{ y: "105%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.14, ease: EASE_SLEEK }}
                className="block text-gold-soft"
              >
                Fast, fair, simple.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22, ease: EASE_SLEEK }}
            className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-white/90 sm:max-w-md sm:text-base lg:mx-0 lg:text-lg"
          >
            Settle cases from anywhere with trusted neutral experts.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease: EASE_SLEEK }}
            className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start"
          >
            <a
              href="#file-claim"
              className="group inline-flex h-11 w-full max-w-[230px] items-center justify-center gap-2 rounded-full bg-gold px-6 text-sm font-medium text-white shadow-soft transition-all duration-300 hover:bg-gold-hover active:scale-[0.98] sm:h-12 sm:w-auto sm:max-w-none sm:px-7 touch-manipulation"
            >
              <span>Start a Case</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <button
              type="button"
              onClick={onOpenNotice}
              className="inline-flex h-11 w-full max-w-[230px] items-center justify-center rounded-full bg-white px-6 text-sm font-medium text-ink shadow-soft transition-all duration-300 hover:bg-gold-soft active:scale-[0.98] sm:h-12 sm:w-auto sm:max-w-none sm:px-7 touch-manipulation cursor-pointer"
            >
              Got a Notice?
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}