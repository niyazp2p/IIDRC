"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
} from "lucide-react";
import { EASE_SLEEK } from "@/lib/motion";

const DESK_ITEMS = [
  {
    label: "Address",
    value: "Noida & Delhi NCR, Uttar Pradesh, India",
    sub: "Institutional & Online Dispute Desk",
    href: undefined,
    icon: MapPin,
  },
  {
    label: "Mail",
    value: "contact@iidrc.in",
    sub: "Case filings, partnerships & general queries",
    href: "mailto:contact@iidrc.in",
    icon: Mail,
  },
  {
    label: "Call Desk",
    value: "+91 11 4000 0000",
    sub: "Mon – Sat, 9:30 AM – 6:30 PM IST",
    href: "tel:+911140000000",
    icon: Phone,
  },
];

interface FormState {
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  phone: "",
  topic: "Arbitration",
  message: "",
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.message || "Unable to send your message right now.");
      }

      setSubmitted(true);
      setForm(INITIAL_FORM);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-white px-5 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE_SLEEK }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-[clamp(2rem,4.4vw,3.45rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#111827]">
            Start a conversation with IIDRC.
          </h2>
          <span className="mx-auto mt-4 block h-[2px] w-12 rounded-full bg-[#C8922B]" />
          <p className="mt-4 text-sm leading-relaxed text-[#4B5563] sm:text-base">
            Reach out for case intake, institutional onboarding, or tailored ODR
            consultations.
          </p>
        </motion.div>

        {/* Equal-Height Split Layout */}
        <div className="mt-12 grid items-stretch gap-6 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          {/* Left: Address, Mail, Call Desk */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: EASE_SLEEK }}
            className="flex h-full flex-col justify-between rounded-3xl border border-[#E7E5E4] bg-[#FAF9F6] p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#B07D1E]">
                Direct Channels
              </p>
              <h3 className="mt-2 text-2xl font-medium tracking-[-0.02em] text-[#111827]">
                IIDRC Desk
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                Prefer speaking directly with a case coordinator or onboarding
                specialist? Use any channel below.
              </p>
            </div>

            <div className="mt-8 divide-y divide-[#E7E5E4] overflow-hidden rounded-2xl border border-[#E7E5E4] bg-white">
              {DESK_ITEMS.map((item) => {
                const Icon = item.icon;
                const content = (
                  <div className="flex items-start gap-4 p-4 sm:p-5">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FDF8EE] text-[#C8922B]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6B7280]">
                        {item.label}
                      </p>
                      <p className="mt-1 text-sm font-medium text-[#111827] sm:text-[15px]">
                        {item.value}
                      </p>
                      <p className="mt-0.5 text-xs text-[#6B7280]">
                        {item.sub}
                      </p>
                    </div>
                  </div>
                );

                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    className="block transition-colors duration-200 hover:bg-[#FAF9F6]"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={item.label}>{content}</div>
                );
              })}
            </div>
          </motion.div>

          {/* Right: Clean Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE_SLEEK }}
            className="flex h-full flex-col rounded-3xl border border-[#E7E5E4] bg-white p-6 shadow-[0_20px_50px_-24px_rgba(17,24,39,0.1)] sm:p-8 lg:col-span-7"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="submitted"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: EASE_SLEEK }}
                  className="flex flex-1 flex-col items-center justify-center py-10 text-center"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FDF8EE] text-[#C8922B]">
                    <CheckCircle2 className="h-7 w-7" />
                  </span>
                  <h3 className="mt-5 text-2xl font-medium tracking-[-0.02em] text-[#111827]">
                    Inquiry received
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#4B5563]">
                    Thank you for reaching out to IIDRC. Our case desk will
                    review your note and follow up shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-7 inline-flex h-11 items-center gap-2 rounded-full border border-[#E7E5E4] bg-[#FAF9F6] px-6 text-sm font-medium text-[#111827] transition-all duration-300 hover:border-[#C8922B] hover:text-[#B07D1E] touch-manipulation cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Send another message</span>
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: EASE_SLEEK }}
                  className="flex flex-1 flex-col justify-between gap-5"
                >
                  <div className="space-y-5">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-1.5 block text-xs font-medium text-[#111827]"
                        >
                          Full name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) =>
                            setForm((s) => ({ ...s, name: e.target.value }))
                          }
                          placeholder="Your name"
                          className="h-12 w-full rounded-xl border border-[#E7E5E4] bg-[#FAF9F6] px-4 text-sm text-[#111827] placeholder:text-[#9CA3AF] transition-colors duration-200 focus:border-[#C8922B] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1.5 block text-xs font-medium text-[#111827]"
                        >
                          Work or personal email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) =>
                            setForm((s) => ({ ...s, email: e.target.value }))
                          }
                          placeholder="you@company.com"
                          className="h-12 w-full rounded-xl border border-[#E7E5E4] bg-[#FAF9F6] px-4 text-sm text-[#111827] placeholder:text-[#9CA3AF] transition-colors duration-200 focus:border-[#C8922B] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="mb-1.5 block text-xs font-medium text-[#111827]"
                        >
                          Phone number
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) =>
                            setForm((s) => ({ ...s, phone: e.target.value }))
                          }
                          placeholder="+91 98765 43210"
                          className="h-12 w-full rounded-xl border border-[#E7E5E4] bg-[#FAF9F6] px-4 text-sm text-[#111827] placeholder:text-[#9CA3AF] transition-colors duration-200 focus:border-[#C8922B] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-topic"
                          className="mb-1.5 block text-xs font-medium text-[#111827]"
                        >
                          Resolution pathway
                        </label>
                        <select
                          id="contact-topic"
                          value={form.topic}
                          onChange={(e) =>
                            setForm((s) => ({ ...s, topic: e.target.value }))
                          }
                          className="h-12 w-full rounded-xl border border-[#E7E5E4] bg-[#FAF9F6] px-4 text-sm text-[#111827] transition-colors duration-200 focus:border-[#C8922B] focus:bg-white focus:outline-none"
                        >
                          <option value="Arbitration">Arbitration</option>
                          <option value="Mediation">Mediation</option>
                          <option value="Conciliation">Conciliation</option>
                          <option value="Negotiation">Negotiation</option>
                          <option value="Business Onboarding">
                            Business Onboarding
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block text-xs font-medium text-[#111827]"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={form.message}
                        onChange={(e) =>
                          setForm((s) => ({ ...s, message: e.target.value }))
                        }
                        placeholder="Briefly describe your dispute, volume, or question..."
                        className="w-full resize-none rounded-xl border border-[#E7E5E4] bg-[#FAF9F6] p-4 text-sm text-[#111827] placeholder:text-[#9CA3AF] transition-colors duration-200 focus:border-[#C8922B] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    {error && (
                      <p
                        role="alert"
                        className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700"
                      >
                        {error}
                      </p>
                    )}

                    <div className="flex flex-col items-center justify-between gap-4 border-t border-[#E7E5E4] pt-5 sm:flex-row">
                      <p className="text-center text-xs text-[#6B7280] sm:text-left">
                        Protected under IIDRC confidentiality guidelines.
                      </p>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="group inline-flex h-12 w-full max-w-[240px] items-center justify-center gap-2 rounded-full bg-[#C8922B] px-7 text-sm font-medium text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B07D1E] active:translate-y-0 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:max-w-none touch-manipulation cursor-pointer"
                      >
                        <span>{submitting ? "Sending..." : "Send Inquiry"}</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}