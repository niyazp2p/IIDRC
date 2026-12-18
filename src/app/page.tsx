"use client";

import { useState } from "react";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { PlatformOverview } from "@/components/sections/PlatformOverview";

import { NoticeDrawer } from "@/components/ui/NoticeDrawer";
import { WhatWeOffer } from "@/components/sections/WhatWeOffer";
import { ForBusinesses } from "@/components/sections/ForBusinesses";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/sections/Footer";

export default function HomePage() {
  const [noticeOpen, setNoticeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navbar onOpenNotice={() => setNoticeOpen(true)} />

      <main>
        <Hero onOpenNotice={() => setNoticeOpen(true)} />
        <PlatformOverview />
        <WhatWeOffer/>
        <ForBusinesses/>
        <HowItWorks/>
        <FaqSection/>
        <ContactSection/>
        
      </main>
<Footer/>
      <NoticeDrawer isOpen={noticeOpen} onClose={() => setNoticeOpen(false)} />
    </div>
  );
}