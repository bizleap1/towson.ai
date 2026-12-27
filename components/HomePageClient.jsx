"use client";

import { useState } from "react";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import ShapeIntroSection from "./ShapeIntroSection";
import ProblemSection from "./ProblemSection";
import ThreeQuestionsSection from "./ThreeQuestionsSection";
import ServicesSection from "./ServicesSection";
import ApproachSection from "./ApproachSection";
import TeamSection from "./TeamSection";
import KnowledgeSection from "./KnowledgeSection";
import TrainingSection from "./TrainingSection";
import FinalCtaSection from "./FinalCtaSection";
import Footer from "./Footer";
import ContactModal from "./ContactModal";

export default function HomePageClient() {
  const [contactOpen, setContactOpen] = useState(false);
  const [contactTopic, setContactTopic] = useState("algemeen");

  const handleOpenContact = (topic = "algemeen") => {
    setContactTopic(topic);
    setContactOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EF] text-[#171717]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-[#171717] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#F7F4EF]"
      >
        Direct naar inhoud
      </a>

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
        <KnowledgeSection />
        <TrainingSection onOpenContact={handleOpenContact} />
        <FinalCtaSection onOpenContact={handleOpenContact} />
      </main>

      <Footer onOpenContact={handleOpenContact} />

      <ContactModal
        isOpen={contactOpen}
        topic={contactTopic}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
