"use client";

import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { EASE_SLEEK } from "@/lib/motion";

const SECTORS = [
  {
    index: "01",
    title: "Banking & NBFCs",
    description:
      "High-volume recovery, automated Section 21 notices, and enforceable digital awards at scale.",
    tags: ["Bulk Filing", "Automated Notices", "Digital Awards"],
    href: "#contact",
  },
  {
    index: "02",
    title: "Enterprises & MSMEs",
    description:
      "Resolve vendor, contract, and delayed payment disputes privately without halting operations.",
    tags: ["Dedicated Desk", "Private Mediation", "Fixed Timelines"],
    href: "#contact",
  },
  {
    index: "03",
    title: "E-Commerce & Platforms",
    description:
      "Embed fast, compliant consumer and seller dispute resolution directly into your workflow.",
    tags: ["API & Webhooks", "Online Negotiation", "Audit-Ready"],
    href: "#contact",
  },
];

export function ForBusinesses() {
  return (
    <section
      id="business"
      className="bg-[#FAF9F6] px-5 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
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
          <h2 className="text-[clamp(2.25rem,4.6vw,3.75rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#111827]">
            Who We Serve
          </h2>
          <span className="mx-auto mt-4 block h-[2px] w-12 rounded-full bg-[#C8922B]" />
          <p className="mt-4 text-sm leading-relaxed text-[#4B5563] sm:text-base">
            Structured online dispute resolution built for teams managing
            recurring claims and compliance.
          </p>
        </motion.div>

        {/* Mobile: Centered Rows | Desktop: Strict 12-Col Alignment */}
        <div className="mt-10 divide-y divide-[#E7E5E4] overflow-hidden rounded-2xl border border-[#E7E5E4] bg-white sm:mt-14 sm:rounded-3xl">
          {SECTORS.map((sector, idx) => (
            <motion.a
              key={sector.title}
              href={sector.href}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: EASE_SLEEK,
              }}
              className="group flex flex-col items-center gap-3.5 px-6 py-8 text-center transition-colors duration-300 hover:bg-[#FAF9F6] lg:grid lg:grid-cols-12 lg:items-center lg:gap-8 lg:px-9 lg:py-8 lg:text-left touch-manipulation"
            >
              {/* Index + Title */}
              <div className="flex flex-col items-center gap-1.5 lg:col-span-4 lg:flex-row lg:items-center lg:gap-4">
                <span className="text-xs font-medium tabular-nums tracking-wider text-[#B07D1E] lg:w-6 lg:shrink-0">
                  {sector.index}
                </span>
                <h3 className="text-xl font-medium tracking-[-0.02em] text-[#111827] transition-colors duration-200 group-hover:text-[#B07D1E] lg:text-[22px]">
                  {sector.title}
                </h3>
              </div>

              {/* Description + Tags */}
              <div className="flex flex-col items-center lg:col-span-7 lg:items-start">
                <p className="max-w-md text-sm leading-relaxed text-[#4B5563] lg:max-w-xl lg:text-[15px]">
                  {sector.description}
                </p>
                <div className="mt-3.5 flex flex-wrap justify-center gap-2 lg:justify-start">
                  {sector.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#E7E5E4] bg-[#FAF9F6] px-3 py-1 text-[11px] font-medium text-[#4B5563] transition-colors duration-200 group-hover:border-[#C8922B]/35 group-hover:bg-white group-hover:text-[#111827]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Desktop Right Arrow */}
              <div className="hidden lg:col-span-1 lg:flex lg:justify-end">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E7E5E4] bg-white text-[#111827] transition-all duration-300 group-hover:border-[#C8922B] group-hover:bg-[#C8922B] group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Integrated CTA Bar */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.1, ease: EASE_SLEEK }}
          className="mt-6 flex flex-col items-center justify-between gap-5 rounded-2xl bg-[#111827] px-6 py-8 text-center sm:rounded-3xl sm:px-10 sm:py-8 lg:flex-row lg:text-left"
        >
          <div className="max-w-xl">
            <p className="text-lg font-medium tracking-[-0.02em] text-white sm:text-xl">
              Handling recurring disputes at scale?
            </p>
            <p className="mt-1.5 text-sm text-white/70">
              Get a tailored ODR workflow, ODR access, and dedicated case
              support for your organization.
            </p>
          </div>

          <a
            href="#contact"
            className="group inline-flex h-11 w-full max-w-[230px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#C8922B] px-7 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B07D1E] active:translate-y-0 active:scale-[0.98] sm:h-12 sm:w-auto sm:max-w-none touch-manipulation"
          >
            <span>Book a Demo</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}