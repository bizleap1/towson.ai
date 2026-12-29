"use client";

/**
 * Onze mensen: the three people from the concept, sized to fit one screen.
 * Photo on top (height tied to the screen), name, role, focus and contact link below it.
 * Hover: the portrait slowly zooms, a rose line grows under it and the contact link turns rose.
 * Mobile: swipe carousel, one card plus a peek of the next.
 */

import { motion, useReducedMotion } from "framer-motion";
import { TEAM_SECTION } from "@/data/towsonData";
import { Eyebrow } from "./DesignMarks";
import { LineReveal } from "./MotionPrimitives";

const EASE = [0.22, 1, 0.36, 1];

function PortraitCard({ member, idx, onOpenContact, still, photoClass = "" }) {
  return (
    <motion.article
      initial={still ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: idx * 0.1, ease: EASE }}
      className="group relative"
    >
      <div className={`relative overflow-hidden bg-[#2A2A2A] ${photoClass}`}>
        <img
          src={member.image}
          alt={`Portret van ${member.name}, ${member.role} bij Towson.AI`}
          loading="lazy"
          className="h-full w-full object-cover object-[50%_25%] grayscale transition-[transform,filter] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] group-hover:grayscale-0"
        />
        {/* rose line that grows along the bottom of the photo on hover */}
        <span aria-hidden="true" className="absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 bg-[#C94B62] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
      </div>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="text-[clamp(24px,2vw,30px)] font-normal leading-none tracking-[-0.03em]">{member.name}</h3>
          <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#C94B62]">{member.role}</p>
          <p className="mt-1.5 text-[14px] leading-snug text-[#171717]/60">{member.description}</p>
        </div>
      </div>
      <button
        type="button"
        onClick={() => onOpenContact(member.name)}
        className="mt-3 inline-flex cursor-pointer border-b border-[#171717]/30 pb-0.5 text-[14px] font-medium transition-colors after:absolute after:inset-0 after:content-[''] group-hover:border-[#C94B62] group-hover:text-[#C94B62]"
      >
        {member.cta}
      </button>
    </motion.article>
  );
}

export default function TeamSection({ onOpenContact }) {
  const still = useReducedMotion();
  const members = TEAM_SECTION.members;

  return (
    <section id="onze-mensen" aria-labelledby="team-heading" className="overflow-x-clip bg-[#FBEFF1] py-14 text-[#171717] md:py-16">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow>{TEAM_SECTION.eyebrow}</Eyebrow>
            <h2 id="team-heading" className="mt-4 text-[clamp(34px,4.2vw,60px)] font-normal leading-[1.04] tracking-[-0.035em]">
              <LineReveal as="span">{TEAM_SECTION.title}</LineReveal>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="max-w-[420px] text-[15px] leading-relaxed text-[#171717]/65">{TEAM_SECTION.intro}</p>
            <a href="/over-ons#team" className="mt-4 inline-flex border-b border-[#171717]/30 pb-0.5 text-[14px] font-medium transition-colors hover:border-[#C94B62] hover:text-[#C94B62]">
              Bekijk het hele team
            </a>
          </div>
        </div>

        {/* Desktop and tablet: three cards, height tied to the screen so the section fits in one view */}
        <div className="mt-8 hidden grid-cols-3 gap-4 md:grid lg:gap-6">
          {members.map((member, idx) => (
            <PortraitCard
              key={member.id}
              member={member}
              idx={idx}
              onOpenContact={onOpenContact}
              still={still}
              photoClass="h-[clamp(260px,40svh,420px)]"
            />
          ))}
        </div>
      </div>

      {/* Mobile: swipe carousel */}
      <div
        role="region"
        aria-label="Teamleden"
        className="mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 scroll-pl-5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:hidden"
      >
        {members.map((member, idx) => (
          <div key={member.id} className="w-[78vw] max-w-[320px] shrink-0 snap-start">
            <PortraitCard member={member} idx={idx} onOpenContact={onOpenContact} still={still} photoClass="h-[min(360px,48svh)]" />
          </div>
        ))}
      </div>
    </section>
  );
}
