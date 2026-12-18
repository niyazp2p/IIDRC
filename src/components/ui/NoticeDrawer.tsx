"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import { ArrowRight, Lock, Search, X } from "lucide-react";
import { EASE_SLEEK } from "@/lib/motion";

interface NoticeDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NoticeDrawer({ isOpen, onClose }: NoticeDrawerProps) {
  const lenis = useLenis();
  const [noticeId, setNoticeId] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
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
  }, [isOpen, lenis]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noticeId.trim()) return;
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE_SLEEK }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/45 backdrop-blur-xs"
            aria-hidden="true"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: "0%" }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: EASE_SLEEK }}
            data-lenis-prevent
            className="relative z-10 flex h-full w-full max-w-md flex-col justify-between overflow-y-auto overscroll-contain bg-canvas px-6 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-8 shadow-2xl border-l border-border"
            role="dialog"
            aria-modal="true"
            aria-label="Notice Lookup"
          >
            <div>
              <div className="flex items-center justify-between border-b border-border pb-5">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-gold">
                    Case Lookup
                  </p>
                  <h2 className="mt-1 text-xl font-medium text-ink sm:text-2xl">
                    Got a Notice?
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close drawer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-ink active:scale-95 transition-transform touch-manipulation cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-6 text-sm leading-relaxed text-ink-muted">
                Enter your IIDRC Case or Notice Number to check hearing dates,
                respond online, or view documents.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="notice-ref"
                    className="block text-xs font-medium uppercase tracking-wider text-ink-muted"
                  >
                    Reference Number
                  </label>
                  <div className="relative mt-2">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                    <input
                      id="notice-ref"
                      type="text"
                      value={noticeId}
                      onChange={(e) => {
                        setNoticeId(e.target.value);
                        if (submitted) setSubmitted(false);
                      }}
                      placeholder="e.g. IIDRC-2026-0842"
                      className="w-full rounded-xl border border-border bg-surface py-3.5 pl-10 pr-4 text-base sm:text-sm text-ink placeholder:text-ink-muted/60 focus:border-gold focus:outline-none transition-colors"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="group flex h-12 w-full items-center justify-center gap-2 rounded-full bg-gold text-sm font-medium text-white transition-colors hover:bg-gold-hover active:scale-[0.98] touch-manipulation cursor-pointer"
                >
                  <span>Check Status</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </form>

              <AnimatePresence mode="wait">
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.28, ease: EASE_SLEEK }}
                    className="mt-6 rounded-2xl border border-border bg-surface p-4"
                  >
                    <p className="text-xs font-medium uppercase tracking-wider text-gold">
                      Ready to Connect
                    </p>
                    <p className="mt-1 text-sm text-ink-muted">
                      Reference{" "}
                      <span className="font-medium text-ink">
                        {noticeId.toUpperCase()}
                      </span>{" "}
                      will query the IIDRC verification API in Phase 4.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-8 flex items-center gap-2.5 border-t border-border pt-5 text-xs text-ink-muted">
              <Lock className="h-3.5 w-3.5 text-gold shrink-0" />
              <span>Encrypted and legally compliant under Indian ODR norms.</span>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}