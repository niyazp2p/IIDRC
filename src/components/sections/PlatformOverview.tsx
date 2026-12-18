"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import { ArrowRight, Maximize2, X } from "lucide-react";
import { EASE_SLEEK } from "@/lib/motion";

const SPECS = [
  { label: "Resolution Modes", value: "Arbitration & Mediation" },
  { label: "Hearing Format", value: "100% Online" },
  { label: "Case Workflow", value: "End-to-End Digital" },
  { label: "Legal Status", value: "Binding & Enforceable" },
];

export function PlatformOverview() {
  const lenis = useLenis();
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (lightboxOpen) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.body.style.overflow = "";
    }
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
    };
  }, [lightboxOpen, lenis]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    if (lightboxOpen) window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen]);

  return (
    <>
      <section
        id="about"
        className="bg-[#FAF9F6] px-5 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          {/* Top Centered IIDRC Lockup */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: EASE_SLEEK }}
            className="mb-10 flex flex-col items-center sm:mb-16"
          >
            <span
              className="block h-6 w-28 bg-[#C8922B] sm:h-7 sm:w-32"
              style={{
                WebkitMaskImage: "url('/logo_white.png')",
                maskImage: "url('/logo_white.png')",
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
                WebkitMaskPosition: "center",
                maskPosition: "center",
                WebkitMaskSize: "contain",
                maskSize: "contain",
              }}
            />
            <span className="mt-3.5 h-[1.5px] w-12 rounded-full bg-[#C8922B]" />
          </motion.div>

          {/* Main 2-Column Split */}
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Copy + 2x2 Spec Grid + Hero-Matched Pill Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, ease: EASE_SLEEK }}
              className="mx-auto w-full max-w-xl text-center lg:col-span-6 lg:mx-0 lg:text-left"
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#B07D1E]">
                Platform Overview
              </p>

              <h2 className="mt-3 text-[clamp(1.75rem,3.4vw,2.85rem)] font-medium leading-[1.12] tracking-[-0.025em] text-[#111827]">
                Modern Dispute Resolution, Built for Clarity
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-[#4B5563] sm:mt-5 sm:text-[15px]">
                IIDRC brings arbitration, mediation, and conciliation into one
                structured digital workspace. Designed for businesses,
                institutions, and individuals who want transparent timelines,
                verified neutrals, and legally enforceable outcomes—without
                courtroom delays.
              </p>

              {/* 2x2 White Spec Grid */}
              <div className="mt-7 grid grid-cols-2 overflow-hidden rounded-2xl border border-[#E7E5E4] bg-white text-left sm:mt-8">
                {SPECS.map((spec, idx) => (
                  <div
                    key={spec.label}
                    className={`p-3.5 sm:p-5 ${
                      idx % 2 === 0 ? "border-r border-[#E7E5E4]" : ""
                    } ${idx < 2 ? "border-b border-[#E7E5E4]" : ""}`}
                  >
                    <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-[#6B7280]">
                      {spec.label}
                    </p>
                    <p className="mt-1 text-[13px] font-medium leading-snug text-[#111827] sm:text-[15px]">
                      {spec.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Hero-Matched Pill Buttons */}
              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row lg:justify-start">
                <a
                  href="#contact"
                  className="group inline-flex h-11 w-full max-w-[230px] items-center justify-center gap-2 rounded-full bg-[#C8922B] px-6 text-sm font-medium text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B07D1E] active:translate-y-0 active:scale-[0.98] sm:h-12 sm:w-auto sm:max-w-none sm:px-7 touch-manipulation"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>

                <a
                  href="#solutions"
                  className="inline-flex h-11 w-full max-w-[230px] items-center justify-center rounded-full border border-[#E7E5E4] bg-white px-6 text-sm font-medium text-[#111827] shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C8922B] hover:text-[#B07D1E] active:translate-y-0 active:scale-[0.98] sm:h-12 sm:w-auto sm:max-w-none sm:px-7 touch-manipulation"
                >
                  Explore Solutions
                </a>
              </div>
            </motion.div>

            {/* Right Column: Framed Dashboard Card */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: 0.08, ease: EASE_SLEEK }}
              className="lg:col-span-6"
            >
              <div className="rounded-2xl border border-[#E7E5E4] bg-white p-2 shadow-[0_20px_50px_-20px_rgba(17,24,39,0.12)] sm:p-3">
                <div
                  onClick={() => setLightboxOpen(true)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setLightboxOpen(true);
                    }
                  }}
                  aria-label="Open IIDRC ODR Dashboard in full view"
                  className="group relative aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-xl bg-[#FAF9F6] touch-manipulation"
                >
                  <Image
                    src="/banner2.png"
                    alt="IIDRC ODR Command Dashboard"
                    fill
                    quality={95}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />

                  <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#C8922B]/95 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-white shadow-md backdrop-blur-xs transition-all duration-200 group-hover:bg-[#B07D1E] sm:bottom-3 sm:right-3 sm:px-3.5 sm:text-[11px]">
                    <Maximize2 className="h-3 w-3" />
                    <span>View Full</span>
                  </span>
                </div>

                {/* Card Caption Footer */}
                <div className="mt-2.5 flex flex-col items-center justify-between gap-1 px-1 pb-0.5 text-center sm:mt-3 sm:flex-row sm:text-left">
                  <span className="text-xs font-medium text-[#111827] sm:text-sm">
                    IIDRC ODR Command Dashboard
                  </span>
                  <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#B07D1E] sm:text-[11px]">
                    Live Workspace &bull; Pan-India
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Image-Fitted Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: EASE_SLEEK }}
              onClick={() => setLightboxOpen(false)}
              className="fixed inset-0 bg-[#111827]/80 backdrop-blur-xs"
              aria-hidden="true"
            />

            {/* Modal Fitted to Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 6 }}
              transition={{ duration: 0.25, ease: EASE_SLEEK }}
              data-lenis-prevent
              role="dialog"
              aria-modal="true"
              aria-label="IIDRC ODR Dashboard Full View"
              className="relative z-10 w-fit max-w-[92vw] lg:max-w-4xl overflow-hidden rounded-2xl border border-[#E7E5E4]/25 bg-white shadow-2xl"
            >
              {/* Compact Header */}
              <div className="flex items-center justify-between gap-6 border-b border-[#E7E5E4] px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#C8922B]" />
                  <span className="text-xs font-medium text-[#111827] sm:text-sm">
                    IIDRC ODR Command Dashboard
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close full view"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E7E5E4] bg-[#FAF9F6] text-[#111827] transition-colors hover:border-[#C8922B] hover:text-[#B07D1E] active:scale-95 touch-manipulation cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Tight Image Wrapper */}
              <div className="bg-[#FAF9F6] p-2 sm:p-3">
                <Image
                  src="/banner2.png"
                  alt="IIDRC ODR Command Dashboard Full View"
                  width={1600}
                  height={1000}
                  quality={100}
                  className="block h-auto max-h-[75svh] w-auto max-w-full rounded-lg object-contain"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}