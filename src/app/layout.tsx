import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import type { ReactNode } from "react";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import "./globals.css";

const interFallback = Inter({
  subsets: ["latin"],
  variable: "--font-inter-fallback",
  display: "swap",
});

export const metadata: Metadata = {
  title: "IIDRC — Online Dispute Resolution",
  description:
    "Fast, legally binding Online Dispute Resolution for Arbitration, Mediation, Conciliation, and Negotiation.",
};

export const viewport: Viewport = {
  themeColor: "#F7F5F0",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={interFallback.variable}>
      <body className="min-h-screen bg-canvas text-ink font-sans antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}