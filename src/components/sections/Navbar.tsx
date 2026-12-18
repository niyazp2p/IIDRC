"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { useLenis } from "lenis/react";
import { ArrowUpRight, ChevronDown, X } from "lucide-react";
import { EASE_SLEEK } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface NavbarProps {
  onOpenNotice: () => void;
}

interface SubMenuItem {
  label: string;
  description: string;
  href: string;
}

interface NavItem {
  label: string;
  href: string;
  children?: SubMenuItem[];
}

const NAV_ITEMS: NavItem[] = [
  {
    label: "About",
    href: "#about",
    children: [
      {
        label: "Platform Overview",
        description: "Inside the IIDRC ODR command workspace.",
        href: "#about",
      },
      {
        label: "FAQs",
        description: "Legal validity, privacy, and resolution timelines.",
        href: "#faq",
      },
    ],
  },
  {
    label: "Solutions",
    href: "#solutions",
    children: [
      {
        label: "Arbitration",
        description: "Fast, legally binding decisions by neutral experts.",
        href: "#solutions",
      },
      {
        label: "Mediation",
        description: "Guided settlements that preserve relationships.",
        href: "#solutions",
      },
      {
        label: "Conciliation",
        description: "Structured, confidential resolution outside court.",
        href: "#solutions",
      },
      {
        label: "Negotiation",
        description: "Direct online settlement with verified records.",
        href: "#solutions",
      },
    ],
  },
  {
    label: "Who We Serve",
    href: "#business",
    children: [
      {
        label: "Banking & NBFCs",
        description: "High-volume recovery and compliant ODR workflows.",
        href: "#business",
      },
      {
        label: "Enterprises & MSMEs",
        description: "Resolve vendor, contract, and payment disputes.",
        href: "#business",
      },
      {
        label: "E-Commerce & Platforms",
        description: "Automated consumer and seller dispute handling.",
        href: "#business",
      },
    ],
  },
  { label: "How It Works", href: "#process" },
  { label: "FAQs", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export function Navbar({ onOpenNotice }: NavbarProps) {
  const lenis = useLenis();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);
  });

  // Lock both Lenis and native body scroll on mobile drawer open
  useEffect(() => {
    if (mobileOpen) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.body.style.overflow = "";
      setMobileExpanded(null);
    }
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
    };
  }, [mobileOpen, lenis]);

  // Close drawer cleanly on Escape or resize to desktop
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveDropdown(null);
        setMobileOpen(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      setActiveDropdown(null);
      setMobileOpen(false);
      const target = document.querySelector(href);
      if (target) {
        setTimeout(() => {
          lenis?.scrollTo(target as HTMLElement, { offset: -80 });
        }, 50);
      }
    }
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-300 ease-out",
          scrolled
            ? "bg-canvas/95 backdrop-blur-md shadow-nav"
            : "bg-gradient-to-b from-ink/45 to-transparent"
        )}
      >
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8"
        >
          {/* Brand Logo — White at top, Gold on scroll */}
          <Link
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              lenis?.scrollTo(0);
              setMobileOpen(false);
            }}
            className="flex items-center touch-manipulation focus:outline-none"
            aria-label="IIDRC Home"
          >
            <span
              className={cn(
                "block h-6 w-28 sm:h-7 sm:w-32 transition-colors duration-300",
                scrolled ? "bg-gold" : "bg-white"
              )}
              style={{
                WebkitMaskImage: "url('/logo_white.png')",
                maskImage: "url('/logo_white.png')",
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
                WebkitMaskPosition: "left center",
                maskPosition: "left center",
                WebkitMaskSize: "contain",
                maskSize: "contain",
              }}
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 xl:gap-2 lg:flex">
            {NAV_ITEMS.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const isOpen = activeDropdown === item.label;

              if (hasChildren) {
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setActiveDropdown(item.label)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setActiveDropdown(isOpen ? null : item.label)
                      }
                      aria-expanded={isOpen}
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200 cursor-pointer",
                        scrolled
                          ? "text-ink/80 hover:text-gold"
                          : "text-white/90 hover:text-white"
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 transition-transform duration-200",
                          isOpen && "rotate-180"
                        )}
                      />
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.98 }}
                          transition={{ duration: 0.22, ease: EASE_SLEEK }}
                          className="absolute left-0 top-full pt-3"
                        >
                          <div className="w-80 rounded-2xl border border-border bg-surface p-2.5 shadow-soft">
                            {item.children?.map((sub) => (
                              <a
                                key={sub.label}
                                href={sub.href}
                                onClick={(e) => handleNavClick(e, sub.href)}
                                className="group block rounded-xl px-4 py-3 transition-colors duration-200 hover:bg-canvas"
                              >
                                <div className="flex items-center justify-between">
                                  <span className="text-sm font-medium text-ink transition-colors group-hover:text-gold">
                                    {sub.label}
                                  </span>
                                  <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted/40 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold" />
                                </div>
                                <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                                  {sub.description}
                                </p>
                              </a>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={cn(
                    "rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200",
                    scrolled
                      ? "text-ink/80 hover:text-gold"
                      : "text-white/90 hover:text-white"
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Desktop Right Actions */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <button
              type="button"
              onClick={onOpenNotice}
              className={cn(
                "inline-flex h-10 items-center justify-center rounded-full px-4 text-sm font-medium transition-colors duration-200 cursor-pointer",
                scrolled
                  ? "text-ink/80 hover:text-gold"
                  : "text-white/90 hover:text-white"
              )}
            >
              Notice
            </button>

            <Link
              href="/login"
              className={cn(
                "inline-flex h-10 items-center justify-center rounded-full px-5 text-sm font-medium transition-all duration-300 active:scale-[0.98]",
                scrolled
                  ? "border border-border text-ink hover:border-gold hover:text-gold"
                  : "border border-white/35 text-white hover:bg-white/15"
              )}
            >
              Login
            </Link>

            <Link
              href="/signup"
              className="group inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-gold px-5 text-sm font-medium text-white shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-hover active:translate-y-0 active:scale-[0.98]"
            >
              <span>Sign Up</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            className={cn(
              "flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full transition-colors lg:hidden touch-manipulation cursor-pointer",
              scrolled ? "hover:bg-border/50" : "bg-white/10 hover:bg-white/20"
            )}
          >
            <span
              className={cn(
                "block h-[1.75px] w-5 rounded-full transition-colors",
                scrolled ? "bg-ink" : "bg-white"
              )}
            />
            <span
              className={cn(
                "block h-[1.75px] w-5 rounded-full transition-colors",
                scrolled ? "bg-ink" : "bg-white"
              )}
            />
          </button>
        </nav>
      </header>

      {/* Mobile Full-Height Drawer (z-50 — cleanly above header) */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease: EASE_SLEEK }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-ink/45 backdrop-blur-xs"
              aria-hidden="true"
            />

            {/* Drawer Surface */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: "0%" }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.38, ease: EASE_SLEEK }}
              data-lenis-prevent
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              className="fixed inset-y-0 right-0 flex w-[88vw] max-w-sm flex-col border-l border-border bg-canvas text-ink shadow-2xl"
            >
              {/* Drawer Header */}
              <div className="flex h-18 shrink-0 items-center justify-between border-b border-border px-6">
                <span
                  className="block h-6 w-28 bg-gold"
                  style={{
                    WebkitMaskImage: "url('/logo_white.png')",
                    maskImage: "url('/logo_white.png')",
                    WebkitMaskRepeat: "no-repeat",
                    maskRepeat: "no-repeat",
                    WebkitMaskPosition: "left center",
                    maskPosition: "left center",
                    WebkitMaskSize: "contain",
                    maskSize: "contain",
                  }}
                />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-ink transition-transform active:scale-95 touch-manipulation cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Scrollable Menu Links */}
              <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-4">
                <ul className="space-y-1">
                  {NAV_ITEMS.map((item, idx) => {
                    const hasChildren = Boolean(item.children?.length);
                    const isExpanded = mobileExpanded === item.label;

                    return (
                      <motion.li
                        key={item.label}
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 12 }}
                        transition={{
                          duration: 0.3,
                          delay: 0.03 + idx * 0.035,
                          ease: EASE_SLEEK,
                        }}
                      >
                        {hasChildren ? (
                          <div>
                            <button
                              type="button"
                              onClick={() =>
                                setMobileExpanded(
                                  isExpanded ? null : item.label
                                )
                              }
                              aria-expanded={isExpanded}
                              className="flex w-full items-center justify-between py-3.5 text-base font-medium text-ink transition-colors active:text-gold touch-manipulation cursor-pointer"
                            >
                              <span>{item.label}</span>
                              <ChevronDown
                                className={cn(
                                  "h-4 w-4 text-ink-muted transition-transform duration-250",
                                  isExpanded && "rotate-180 text-gold"
                                )}
                              />
                            </button>

                            <AnimatePresence initial={false}>
                              {isExpanded && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{
                                    duration: 0.25,
                                    ease: EASE_SLEEK,
                                  }}
                                  className="overflow-hidden"
                                >
                                  <div className="mb-2 ml-1.5 space-y-1 border-l border-gold/40 pl-4">
                                    {item.children?.map((sub) => (
                                      <a
                                        key={sub.label}
                                        href={sub.href}
                                        onClick={(e) =>
                                          handleNavClick(e, sub.href)
                                        }
                                        className="block py-2 touch-manipulation"
                                      >
                                        <span className="block text-sm font-medium text-ink">
                                          {sub.label}
                                        </span>
                                        <span className="block text-xs text-ink-muted">
                                          {sub.description}
                                        </span>
                                      </a>
                                    ))}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ) : (
                          <a
                            href={item.href}
                            onClick={(e) => handleNavClick(e, item.href)}
                            className="flex items-center justify-between py-3.5 text-base font-medium text-ink transition-colors active:text-gold touch-manipulation"
                          >
                            <span>{item.label}</span>
                            <ArrowUpRight className="h-4 w-4 text-ink-muted/50" />
                          </a>
                        )}
                      </motion.li>
                    );
                  })}
                </ul>
              </div>

              {/* Sticky Bottom Actions (Safe-Area Aware) */}
              <div className="shrink-0 space-y-3 border-t border-border bg-canvas px-6 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="flex h-11 items-center justify-center rounded-full border border-border bg-surface text-sm font-medium text-ink transition-transform active:scale-[0.98] touch-manipulation"
                  >
                    Login
                  </Link>

                  <Link
                    href="/signup"
                    onClick={() => setMobileOpen(false)}
                    className="flex h-11 items-center justify-center gap-1 rounded-full bg-gold text-sm font-medium text-white transition-transform active:scale-[0.98] touch-manipulation"
                  >
                    <span>Sign Up</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setTimeout(onOpenNotice, 260);
                  }}
                  className="flex w-full items-center justify-center py-2 text-xs font-medium text-ink-muted transition-colors active:text-gold touch-manipulation cursor-pointer"
                >
                  Got a Notice? Check status →
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}