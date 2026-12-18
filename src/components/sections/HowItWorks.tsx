"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileText,
  Send,
  UserCheck,
  Video,
} from "lucide-react";
import { EASE_SLEEK } from "@/lib/motion";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    number: "01",
    title: "Share Your Dispute",
    shortTitle: "File Claim",
    description:
      "Submit your claim details and supporting documents online in minutes—no physical paperwork or court visits required.",
    highlight: "Takes under 5 minutes",
    icon: FileText,
  },
  {
    number: "02",
    title: "We Notify the Other Side",
    shortTitle: "Notify Party",
    description:
      "IIDRC sends verified digital notices via email, SMS, and WhatsApp with complete delivery tracking and audit logs.",
    highlight: "Verified digital delivery",
    icon: Send,
  },
  {
    number: "03",
    title: "Meet Your Neutral Expert",
    shortTitle: "Assign Neutral",
    description:
      "An independent, domain-vetted arbitrator or mediator is assigned to manage your case fairly and transparently.",
    highlight: "100% independent panel",
    icon: UserCheck,
  },
  {
    number: "04",
    title: "Join Your Online Session",
    shortTitle: "Online Hearing",
    description:
      "Present your case or negotiate terms directly in a secure virtual room—scheduled at a time that works for both sides.",
    highlight: "Join from any device",
    icon: Video,
  },
  {
    number: "05",
    title: "Sign & Close With Confidence",
    shortTitle: "Final Resolution",
    description:
      "Receive an e-signed settlement agreement or legally enforceable arbitral award—stored safely in your digital vault.",
    highlight: "Legally binding outcome",
    icon: CheckCircle2,
  },
];

export function HowItWorks() {
  const [activeIndex, setActiveIndex] = useState(0);
  const mobileTimelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: mobileScrollProgress } = useScroll({
    target: mobileTimelineRef,
    offset: ["start 75%", "end 70%"],
  });
  const mobileLineScaleY = useTransform(mobileScrollProgress, [0, 1], [0, 1]);

  const current = STEPS[activeIndex];
  const progressPercent = (activeIndex / (STEPS.length - 1)) * 100;

  return (
    <section
      id="process"
      className="bg-white px-5 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE_SLEEK }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-[clamp(2rem,4.4vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#111827]">
            From Filing to Resolution in Five Clear Steps
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
            No confusing court dates or stacks of paperwork—just a guided,
            step-by-step path from start to finish.
          </p>
        </motion.div>

        {/* MOBILE (< md): Vertical Scroll-Animated Timeline */}
        <div ref={mobileTimelineRef} className="relative mt-10 md:hidden">
          {/* Base Vertical Track */}
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-[23px] top-6 w-[1.5px] bg-[#E7E5E4]"
          />

          {/* Scroll-Linked Gold Progress Fill */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: mobileLineScaleY, transformOrigin: "top" }}
            className="absolute bottom-6 left-[23px] top-6 w-[1.5px] bg-[#C8922B]"
          />

          <div className="relative space-y-4">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isSelected = idx === activeIndex;

              return (
                <motion.button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.04,
                    ease: EASE_SLEEK,
                  }}
                  className="group flex w-full items-start gap-4 text-left touch-manipulation cursor-pointer"
                >
                  {/* Node */}
                  <div className="relative z-10 shrink-0">
                    <div
                      className={cn(
                        "flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-300",
                        isSelected
                          ? "border-[#C8922B] bg-[#111827] text-[#C8922B] ring-4 ring-[#C8922B]/15"
                          : "border-[#D6D3D1] bg-white text-[#111827]"
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <span
                      className={cn(
                        "absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full text-[9px] font-semibold tabular-nums",
                        isSelected
                          ? "bg-[#C8922B] text-white"
                          : "bg-[#111827] text-white"
                      )}
                    >
                      {step.number}
                    </span>
                  </div>

                  {/* Step Card */}
                  <div
                    className={cn(
                      "flex-1 rounded-2xl border p-4 transition-all duration-300",
                      isSelected
                        ? "border-[#C8922B]/60 bg-[#FAF9F6] shadow-[0_10px_28px_-14px_rgba(17,24,39,0.16)]"
                        : "border-[#E7E5E4] bg-white"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#B07D1E]">
                        Step {step.number}
                      </span>
                      <span className="text-[10px] font-medium text-[#6B7280]">
                        {step.highlight}
                      </span>
                    </div>
                    <h3 className="mt-1 text-base font-medium tracking-[-0.015em] text-[#111827]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">
                      {step.description}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* DESKTOP / TABLET (md+): Interactive 5-Step Horizontal Stepper */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE_SLEEK }}
          className="mt-14 hidden md:block lg:mt-16"
        >
          <div className="relative mx-auto max-w-5xl">
            {/* Base Connecting Track */}
            <div
              aria-hidden="true"
              className="absolute left-[10%] right-[10%] top-[30px] h-[1.5px] bg-[#E7E5E4]"
            />

            {/* Animated Gold Progress Track */}
            <div
              aria-hidden="true"
              className="absolute left-[10%] right-[10%] top-[30px] h-[1.5px] overflow-hidden"
            >
              <motion.div
                className="h-full bg-[#C8922B]"
                initial={false}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.45, ease: EASE_SLEEK }}
              />
            </div>

            {/* 5 Step Nodes */}
            <div
              role="tablist"
              aria-label="Dispute resolution steps"
              className="relative grid grid-cols-5 gap-4"
            >
              {STEPS.map((step, idx) => {
                const Icon = step.icon;
                const isActive = idx === activeIndex;
                const isCompleted = idx < activeIndex;

                return (
                  <button
                    key={step.number}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className="group flex flex-col items-center text-center focus:outline-none touch-manipulation cursor-pointer"
                  >
                    <div className="relative">
                      <div
                        className={cn(
                          "flex h-[60px] w-[60px] items-center justify-center rounded-full border transition-all duration-300",
                          isActive
                            ? "border-[#C8922B] bg-[#111827] text-[#C8922B] shadow-[0_10px_25px_-8px_rgba(17,24,39,0.35)] ring-4 ring-[#C8922B]/15"
                            : isCompleted
                              ? "border-[#C8922B]/60 bg-[#FDF8EE] text-[#B07D1E]"
                              : "border-[#D6D3D1] bg-white text-[#111827] group-hover:border-[#C8922B]/60"
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </div>

                      <span
                        className={cn(
                          "absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-semibold tabular-nums transition-colors duration-300",
                          isActive || isCompleted
                            ? "bg-[#C8922B] text-white"
                            : "bg-[#111827] text-white"
                        )}
                      >
                        {step.number}
                      </span>
                    </div>

                    <span
                      className={cn(
                        "mt-3.5 max-w-[160px] text-xs font-medium leading-snug transition-colors duration-200 lg:text-[13px]",
                        isActive
                          ? "text-[#111827]"
                          : "text-[#6B7280] group-hover:text-[#111827]"
                      )}
                    >
                      {step.title}
                    </span>

                    <span
                      aria-hidden="true"
                      className={cn(
                        "mt-2 h-1.5 w-1.5 rounded-full bg-[#C8922B] transition-all duration-300",
                        isActive ? "scale-100 opacity-100" : "scale-0 opacity-0"
                      )}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Step Detail Card */}
          <div className="mx-auto mt-8 max-w-3xl">
            <div className="overflow-hidden rounded-3xl border border-[#E7E5E4] bg-[#FAF9F6] p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.number}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: EASE_SLEEK }}
                  className="flex items-center justify-between gap-6 text-left"
                >
                  <div className="max-w-lg">
                    <div className="inline-flex items-center gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B07D1E]">
                        Step {current.number} of 05
                      </span>
                      <span className="text-[#D6D3D1]">&bull;</span>
                      <span className="text-[11px] font-medium text-[#6B7280]">
                        {current.highlight}
                      </span>
                    </div>

                    <h3 className="mt-2 text-2xl font-medium tracking-[-0.02em] text-[#111827]">
                      {current.title}
                    </h3>

                    <p className="mt-2 text-[15px] leading-relaxed text-[#4B5563]">
                      {current.description}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((prev) => Math.max(0, prev - 1))
                      }
                      disabled={activeIndex === 0}
                      aria-label="Previous step"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E7E5E4] bg-white text-[#111827] transition-all duration-200 hover:border-[#C8922B] hover:text-[#B07D1E] disabled:cursor-not-allowed disabled:opacity-35 touch-manipulation cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex((prev) =>
                          Math.min(STEPS.length - 1, prev + 1)
                        )
                      }
                      disabled={activeIndex === STEPS.length - 1}
                      aria-label="Next step"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E7E5E4] bg-white text-[#111827] transition-all duration-200 hover:border-[#C8922B] hover:text-[#B07D1E] disabled:cursor-not-allowed disabled:opacity-35 touch-manipulation cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* Bottom Centered CTA */}
        <div className="mt-9 flex justify-center sm:mt-11">
          <a
            href="#contact"
            className="group inline-flex h-11 w-full max-w-[230px] items-center justify-center gap-2 rounded-full bg-[#C8922B] px-7 text-sm font-medium text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B07D1E] active:translate-y-0 active:scale-[0.98] sm:h-12 sm:w-auto sm:max-w-none touch-manipulation"
          >
            <span>Start a Case</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}