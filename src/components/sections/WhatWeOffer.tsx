"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  FileText,
  Handshake,
  RotateCcw,
  RotateCw,
  Video,
} from "lucide-react";
import { EASE_SLEEK } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface SolutionItem {
  id: string;
  step: string;
  title: string;
  tag: string;
  shortLine: string;
  summary: string;
  points: string[];
  href: string;
}

const SOLUTIONS: SolutionItem[] = [
  {
    id: "arbitration",
    step: "01",
    title: "Arbitration",
    tag: "Legally Binding",
    shortLine: "Enforceable final awards by experts.",
    summary:
      "Independent experts hear both sides online and issue an enforceable final award.",
    points: [
      "Vetted domain-expert arbitrators",
      "100% digital filings & hearings",
      "Enforceable under the Arbitration Act",
    ],
    href: "#contact",
  },
  {
    id: "mediation",
    step: "02",
    title: "Mediation",
    tag: "Mutual Consent",
    shortLine: "Guided, private mutual settlements.",
    summary:
      "A neutral mediator guides both parties to a voluntary, private settlement.",
    points: [
      "Confidential, non-adversarial sessions",
      "Flexible online scheduling",
      "Legally recognized settlement terms",
    ],
    href: "#contact",
  },
  {
    id: "conciliation",
    step: "03",
    title: "Conciliation",
    tag: "Expert-Led",
    shortLine: "Structured resolution outside court.",
    summary:
      "A neutral conciliator proposes fair settlement terms to close disputes quickly.",
    points: [
      "Proactive settlement proposals",
      "Faster & lower cost than litigation",
      "Verified e-signed settlement record",
    ],
    href: "#contact",
  },
  {
    id: "negotiation",
    step: "04",
    title: "Negotiation",
    tag: "Direct Online",
    shortLine: "Direct offers with verified records.",
    summary:
      "Exchange structured offers and counter-offers in a secure, timestamped space.",
    points: [
      "Clear offer & counter-offer tracking",
      "Automated follow-up reminders",
      "Instant digital agreement closure",
    ],
    href: "#contact",
  },
];

function CardVisual({ id }: { id: string }) {
  if (id === "arbitration") {
    return (
      <div className="w-full max-w-[230px] translate-y-1.5 rounded-t-xl border border-white/85 bg-white p-3.5 shadow-md transition-transform duration-500 ease-out group-hover:translate-y-0">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C8922B]" />
            <div className="text-left">
              <p className="text-xs font-medium leading-tight text-[#111827]">
                Arbitral Award
              </p>
              <p className="mt-0.5 text-[10px] text-[#6B7280]">
                Final award passed
              </p>
            </div>
          </div>
          <span className="shrink-0 rounded-full bg-[#FDF8EE] px-2 py-0.5 text-[9px] font-medium text-[#B07D1E]">
            Signed
          </span>
        </div>
        <div className="mt-2.5 space-y-1.5 border-t border-[#F3F4F6] pt-2">
          <div className="h-1.5 w-3/4 rounded-full bg-[#F3F4F6]" />
          <div className="h-1.5 w-1/2 rounded-full bg-[#F3F4F6]" />
        </div>
      </div>
    );
  }

  if (id === "mediation") {
    return (
      <div className="w-full max-w-[230px] translate-y-1.5 rounded-t-xl border border-white/85 bg-white p-3.5 text-left shadow-md transition-transform duration-500 ease-out group-hover:translate-y-0">
        <p className="text-[10px] font-medium text-[#6B7280]">Next step</p>
        <div className="mt-1.5 space-y-1.5">
          <div className="flex items-center justify-between rounded-lg border border-[#E7E5E4] bg-[#FAF9F6] px-2.5 py-1.5">
            <span className="text-[11px] font-medium text-[#111827]">
              Talk to a Mediator
            </span>
            <Video className="h-3 w-3 shrink-0 text-[#C8922B]" />
          </div>
          <div className="flex items-center justify-between rounded-lg border border-[#E7E5E4] px-2.5 py-1.5">
            <span className="text-[10px] text-[#4B5563]">Review Terms</span>
            <ArrowRight className="h-3 w-3 shrink-0 text-[#9CA3AF]" />
          </div>
        </div>
      </div>
    );
  }

  if (id === "conciliation") {
    return (
      <div className="w-full max-w-[230px] translate-y-1.5 rounded-t-xl border border-white/85 bg-white p-3.5 text-left shadow-md transition-transform duration-500 ease-out group-hover:translate-y-0">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <FileText className="h-3.5 w-3.5 shrink-0 text-[#C8922B]" />
            <span className="text-xs font-medium text-[#111827]">
              Settlement Draft
            </span>
          </div>
          <span className="shrink-0 rounded-full bg-[#FDF8EE] px-2 py-0.5 text-[9px] font-medium text-[#B07D1E]">
            Agreed
          </span>
        </div>
        <p className="mt-1.5 text-[10px] leading-relaxed text-[#6B7280]">
          Terms accepted by both parties with verified e-sign.
        </p>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#F3F4F6]">
          <div className="h-full w-full rounded-full bg-[#C8922B]" />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[230px] translate-y-1.5 rounded-t-xl border border-white/85 bg-white p-3.5 text-left shadow-md transition-transform duration-500 ease-out group-hover:translate-y-0">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Handshake className="h-3.5 w-3.5 shrink-0 text-[#C8922B]" />
          <span className="text-xs font-medium text-[#111827]">
            Direct Offer
          </span>
        </div>
        <span className="shrink-0 text-[10px] font-medium text-[#B07D1E]">
          Accepted
        </span>
      </div>
      <div className="mt-2 flex items-center justify-between rounded-lg bg-[#FAF9F6] px-2.5 py-2 text-[10px]">
        <span className="text-[#6B7280]">Counter-offer #2</span>
        <span className="font-medium text-[#111827]">Closed</span>
      </div>
    </div>
  );
}

export function WhatWeOffer() {
  const [flippedId, setFlippedId] = useState<string | null>(null);

  const toggleFlip = (id: string) => {
    setFlippedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="solutions"
      className="bg-white px-5 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Big Centered Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE_SLEEK }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-[clamp(2.25rem,4.6vw,3.75rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#111827]">
            Our Solutions
          </h2>
          <span className="mx-auto mt-4 block h-[2px] w-12 rounded-full bg-[#C8922B]" />
          <p className="mt-4 text-sm leading-relaxed text-[#4B5563] sm:text-base">
            Four pathways to resolve disputes online. Tap any card to explore.
          </p>
        </motion.div>

        {/* Mobile: Horizontal Snap Scroll | Tablet: 2-Col | Desktop: 4-Col */}
        <div className="mt-10 sm:mt-14">
          <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-4">
            {SOLUTIONS.map((item, idx) => {
              const isFlipped = flippedId === item.id;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.06,
                    ease: EASE_SLEEK,
                  }}
                  style={{ perspective: 1200 }}
                  className="h-[315px] w-[78vw] max-w-[290px] shrink-0 snap-center sm:h-[325px] md:w-auto md:max-w-none"
                >
                  <motion.div
                    role="button"
                    tabIndex={0}
                    aria-pressed={isFlipped}
                    aria-label={`${item.title} — ${
                      isFlipped ? "show front" : "click to flip for details"
                    }`}
                    onClick={() => toggleFlip(item.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        toggleFlip(item.id);
                      }
                    }}
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={{ duration: 0.6, ease: EASE_SLEEK }}
                    style={{ transformStyle: "preserve-3d" }}
                    className="relative h-full w-full cursor-pointer touch-manipulation focus:outline-none"
                  >
                    {/* FRONT FACE */}
                    <div
                      style={{
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                      }}
                      className={cn(
                        "group absolute inset-0 flex flex-col overflow-hidden rounded-2xl border border-[#E7E5E4] bg-[#FAF9F6] transition-all duration-300 hover:border-[#C8922B]/60 hover:shadow-[0_16px_40px_-16px_rgba(17,24,39,0.1)]",
                        isFlipped ? "pointer-events-none" : "pointer-events-auto"
                      )}
                    >
                      {/* Compact Visual Area */}
                      <div className="relative flex h-38 shrink-0 items-end justify-center overflow-hidden bg-gradient-to-br from-[#F4EDE2] via-[#E6D4B8] to-[#C8922B]/55 px-4 pt-5 sm:h-40">
                        <span className="absolute left-3.5 top-3 rounded-full bg-white/75 px-2.5 py-0.5 text-[10px] font-medium tracking-wider text-[#111827] backdrop-blur-xs">
                          {item.step}
                        </span>
                        <CardVisual id={item.id} />
                      </div>

                      {/* Tightly Aligned Front Content */}
                      <div className="flex flex-1 flex-col justify-between p-4 text-left sm:p-5">
                        <div>
                          <span className="inline-block rounded-full bg-[#FDF8EE] px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-[#B07D1E]">
                            {item.tag}
                          </span>
                          <h3 className="mt-2 text-lg font-medium tracking-[-0.02em] text-[#111827] sm:text-xl">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-xs leading-snug text-[#4B5563]">
                            {item.shortLine}
                          </p>
                        </div>

                        <div className="flex items-center justify-between border-t border-[#E7E5E4]/80 pt-3 text-xs font-medium text-[#6B7280] transition-colors group-hover:text-[#B07D1E]">
                          <span>Tap to explore</span>
                          <RotateCw className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-45 group-hover:text-[#C8922B]" />
                        </div>
                      </div>
                    </div>

                    {/* BACK FACE */}
                    <div
                      style={{
                        transform: "rotateY(180deg)",
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                      }}
                      className={cn(
                        "absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-[#C8922B]/60 bg-white p-4 text-left shadow-[0_18px_40px_-16px_rgba(17,24,39,0.12)] sm:p-5",
                        isFlipped ? "pointer-events-auto" : "pointer-events-none"
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-[3px] bg-[#C8922B]"
                      />

                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#B07D1E]">
                            {item.step} &bull; {item.tag}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleFlip(item.id);
                            }}
                            aria-label={`Flip ${item.title} card back`}
                            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#E7E5E4] bg-[#FAF9F6] text-[#6B7280] transition-colors hover:border-[#C8922B] hover:text-[#111827] cursor-pointer"
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <h3 className="mt-2 text-lg font-medium tracking-[-0.02em] text-[#111827]">
                          {item.title}
                        </h3>

                        <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">
                          {item.summary}
                        </p>

                        <ul className="mt-3 space-y-1.5">
                          {item.points.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2 text-xs text-[#374151]"
                            >
                              <span className="mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-[#FDF8EE] text-[#C8922B]">
                                <Check className="h-2.5 w-2.5" />
                              </span>
                              <span className="leading-snug">{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-3">
                        <a
                          href={item.href}
                          onClick={(e) => e.stopPropagation()}
                          className="group/btn inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-full bg-[#C8922B] px-5 text-xs font-medium text-white transition-all duration-300 hover:bg-[#B07D1E] active:scale-[0.98]"
                        >
                          <span>Learn More</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          <p className="mt-2 text-center text-[11px] font-medium tracking-wide text-[#9CA3AF] md:hidden">
            Swipe &amp; tap any card to flip →
          </p>
        </div>

        {/* Bottom Centered CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.12, ease: EASE_SLEEK }}
          className="mt-10 flex justify-center sm:mt-14"
        >
          <a
            href="#contact"
            className="group inline-flex h-11 w-full max-w-[240px] items-center justify-center gap-2 rounded-full bg-[#C8922B] px-7 text-sm font-medium text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B07D1E] active:translate-y-0 active:scale-[0.98] sm:h-12 sm:w-auto sm:max-w-none touch-manipulation"
          >
            <span>Book a Consultation</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}