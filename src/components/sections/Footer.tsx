"use client";

import Image from "next/image";
import { useLenis } from "lenis/react";
import { ArrowUp } from "lucide-react";

const FOOTER_COLUMNS = [
  {
    title: "Resolution Paths",
    links: [
      { label: "Online Arbitration", href: "#solutions" },
      { label: "Online Mediation", href: "#solutions" },
      { label: "Online Negotiation", href: "#solutions" },
      { label: "Online Conciliation", href: "#solutions" },
      { label: "Business & MSME Recovery", href: "#business" },
    ],
  },
  {
    title: "Institution & Portal",
    links: [
      { label: "How It Works", href: "#process" },
      { label: "Inside the Platform", href: "#about" },
      { label: "Staff Portal Login", href: "#contact" },
      { label: "Join as a Neutral", href: "#contact" },
      { label: "Rules & FAQs", href: "#faq" },
    ],
  },
  {
    title: "Rules, Clauses & Policies",
    links: [
      { label: "Arbitration & Mediation Rules", href: "#faq" },
      { label: "Model Dispute Clause", href: "#contact" },
      { label: "Fee Schedule", href: "#contact" },
      { label: "Code of Conduct for Neutrals", href: "#contact" },
      { label: "Privacy Policy & Terms of Use", href: "#contact" },
    ],
  },
];

const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
      </svg>
    ),
  },
  {
    name: "X",
    href: "https://x.com",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M18.244 2.25H21.552L14.325 10.51L22.827 21.75H16.17L10.956 14.933L4.99 21.75H1.68L9.41 12.915L1.254 2.25H8.08L12.793 8.481L18.244 2.25ZM17.083 19.77H18.916L7.084 4.126H5.117L17.083 19.77Z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://youtube.com",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069ZM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z" />
      </svg>
    ),
  },
];

export function Footer() {
  const lenis = useLenis();

  const handleBackToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.1 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-[#0B0F17] text-white">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-6 sm:pt-20 lg:px-8">
        {/* Top Grid: Brand + 3 Navigation Columns */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="flex flex-col items-center text-center lg:col-span-4 lg:items-start lg:text-left">
            <a href="#top" aria-label="IIDRC Home" className="inline-block">
              <Image
                src="/logo_white.png"
                alt="IIDRC"
                width={132}
                height={36}
                className="h-8 w-auto object-contain"
              />
            </a>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">
              Institutional &amp; Industrial Dispute Resolution Centre, an
              independent online dispute resolution platform administered across
              India.
            </p>

            {/* Social Icons */}
            <div className="mt-6 flex items-center gap-2.5">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/75 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C8922B] hover:bg-[#C8922B] hover:text-white"
                >
                  {social.svg}
                </a>
              ))}
            </div>
          </div>

          {/* 3 Link Columns */}
          <div className="grid grid-cols-1 gap-10 text-center sm:grid-cols-3 sm:text-left lg:col-span-8 lg:gap-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C8922B]">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-white/70 transition-colors duration-200 hover:text-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Institutional Disclaimer */}
        <div className="mt-14 border-t border-white/10 pt-8">
          <p className="text-center text-xs leading-relaxed text-white/50 lg:text-left">
            <span className="font-medium text-white/75">
              Institutional Disclaimer:
            </span>{" "}
            IIDRC is an independent dispute resolution institution and online
            technology platform. IIDRC is not a law firm and does not provide
            legal advice or legal representation. All arbitration, mediation,
            negotiation, and conciliation proceedings are conducted by independent
            neutrals in accordance with applicable Indian laws.
          </p>
        </div>

        {/* Bottom Legal & Back to Top Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-6 text-center lg:flex-row lg:text-left">
          <div className="space-y-1 text-xs text-white/60">
            <p>
              &copy; 2026 Institutional &amp; Industrial Dispute Resolution
              Centre (IIDRC). All Rights Reserved.
            </p>
            <p className="text-white/45">
              Administered under the Arbitration &amp; Conciliation Act, 1996
            </p>
          </div>

          <button
            type="button"
            onClick={handleBackToTop}
            className="group inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 text-xs font-medium text-white/85 transition-all duration-300 hover:border-[#C8922B] hover:bg-[#C8922B] hover:text-white active:scale-[0.98] touch-manipulation cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}