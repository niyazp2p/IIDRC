"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Plus } from "lucide-react";
import { EASE_SLEEK } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface FaqItem {
  number: string;
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    number: "01",
    question: "Are decisions and settlements made on IIDRC legally valid in India?",
    answer:
      "Yes. Arbitral awards and mediated or conciliated settlements conducted under applicable Indian frameworks carry statutory recognition and enforceability.",
  },
  {
    number: "02",
    question: "Will I ever need to visit a court or physical office?",
    answer:
      "No. Case filings, document exchange, notices, hearings, and e-signatures are designed to run end-to-end online from any device.",
  },
  {
    number: "03",
    question: "How long does it usually take to resolve a dispute?",
    answer:
      "Timelines vary by complexity and party response times, though direct negotiations and mediations often close in weeks rather than years of litigation.",
  },
  {
    number: "04",
    question: "What if the other party refuses to respond or participate?",
    answer:
      "IIDRC logs verified notice attempts and reminders. Where an arbitration clause or mandate applies, proceedings can continue according to rules and notice records.",
  },
  {
    number: "05",
    question: "Are my business documents and discussions kept private?",
    answer:
      "Yes. Submissions and session rooms are restricted to authorized parties, case managers, and neutrals, with confidential mediation and structured audit trails.",
  },
  {
    number: "06",
    question: "What kinds of disputes can be settled through IIDRC?",
    answer:
      "Commercial contracts, vendor and MSME invoices, lending and NBFC recovery matters, e-commerce claims, and partnership disagreements suited for ODR.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="bg-[#FAF9F6] px-5 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-4xl">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE_SLEEK }}
          className="text-center"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#B07D1E]">
            FAQs
          </p>
          <h2 className="mt-3 text-[clamp(2rem,4.4vw,3.35rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#111827]">
            Common questions, clear answers.
          </h2>
          <span className="mx-auto mt-4 block h-[2px] w-12 rounded-full bg-[#C8922B]" />
        </motion.div>

        {/* Accordion List */}
        <div className="mt-10 divide-y divide-[#E7E5E4] overflow-hidden rounded-2xl border border-[#E7E5E4] bg-white sm:mt-14 sm:rounded-3xl">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${item.number}`;

            return (
              <div key={item.number} className="transition-colors hover:bg-[#FAF9F6]/60">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-7 sm:py-6 touch-manipulation cursor-pointer"
                >
                  <div className="flex items-baseline gap-3.5 sm:gap-5">
                    <span className="w-6 shrink-0 text-xs font-medium tabular-nums tracking-wider text-[#B07D1E]">
                      {item.number}
                    </span>
                    <span className="text-[15px] font-medium leading-snug text-[#111827] sm:text-lg">
                      {item.question}
                    </span>
                  </div>

                  <span
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E7E5E4] bg-[#FAF9F6] text-[#111827] transition-all duration-300",
                      isOpen && "border-[#C8922B] bg-[#C8922B] text-white"
                    )}
                  >
                    <Plus
                      className={cn(
                        "h-4 w-4 transition-transform duration-300",
                        isOpen && "rotate-45"
                      )}
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: EASE_SLEEK }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-6 pl-14 pr-6 text-sm leading-relaxed text-[#4B5563] sm:px-7 sm:pb-7 sm:pl-[4.75rem] sm:text-[15px]">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Bottom Follow-Up Bar */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.08, ease: EASE_SLEEK }}
          className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#E7E5E4] bg-white px-6 py-6 text-center sm:flex-row sm:px-8 sm:text-left"
        >
          <p className="text-sm font-medium text-[#111827] sm:text-[15px]">
            Still have a question about your specific situation?
          </p>

          <a
            href="#contact"
            className="group inline-flex h-11 w-full max-w-[220px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#C8922B] px-6 text-sm font-medium text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B07D1E] active:translate-y-0 active:scale-[0.98] sm:h-12 sm:w-auto sm:max-w-none touch-manipulation"
          >
            <span>Ask Our Team</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}