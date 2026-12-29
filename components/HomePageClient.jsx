"use client";

import { useState } from "react";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import ShapeIntroSection from "./ShapeIntroSection";
import ProblemSection from "./ProblemSection";
import ServicesSection from "./ServicesSection";
import ApproachSection from "./ApproachSection";
import ThreeQuestionsSection from "./ThreeQuestionsSection";
import TeamSection from "./TeamSection";
import FinalCtaSection from "./FinalCtaSection";
import Footer from "./Footer";
import ScrollManager from "./ScrollManager";

export default function HomePageClient() {
  // every "Boek een gesprek" / "Contact" / "Neem contact op met…" button scrolls to the form at the bottom
  // (the live site has no pop-up). Later this can point to a separate contact page instead.
  const [contact, setContact] = useState({ topic: "algemeen", id: 0 });

  const handleOpenContact = (topic = "algemeen") => {
    setContact((c) => ({ topic, id: c.id + 1 }));
    const form = document.getElementById("contact");
    if (!form) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const top = form.getBoundingClientRect().top + window.scrollY;
    if (!reduced && Math.abs(top - window.scrollY) > window.innerHeight * 3) {
      window.scrollTo({ top: top - window.innerHeight * 0.6, behavior: "instant" });
    }
    window.scrollTo({ top, behavior: reduced ? "instant" : "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBEFF1] text-[#171717]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-[#171717] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#F7F4EF]"
      >
        Direct naar inhoud
      </a>

      <ScrollManager />
      <Navbar onOpenContact={handleOpenContact} />

      <main id="main-content" className="flex-1">
        <HeroSection onOpenContact={handleOpenContact}>
          <ShapeIntroSection />
          <ProblemSection onOpenContact={handleOpenContact} />
        </HeroSection>
        <ServicesSection onOpenContact={handleOpenContact} />
        <ThreeQuestionsSection />
        <ApproachSection />
        <TeamSection onOpenContact={handleOpenContact} />
        <FinalCtaSection topic={contact.topic} requestId={contact.id} />
      </main>

      <Footer onOpenContact={handleOpenContact} />
    </div>
  );
}