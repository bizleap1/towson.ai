"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { TEAM_SECTION } from "@/data/towsonData";
import { Eyebrow } from "./DesignMarks";
import { LineReveal } from "./MotionPrimitives";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

function PortraitCard({ member, idx, onOpenContact, prefersReduced }) {
  return (
    <motion.article
      initial={prefersReduced ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.65, delay: idx * 0.08, ease: EDITORIAL_EASE }}
      className="group flex h-full flex-col"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EDEAE5]">
        <motion.div
          initial={prefersReduced ? false : { scale: 0.97 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.75, delay: idx * 0.08, ease: EDITORIAL_EASE }}
          className="h-full w-full"
        >
          <img
            src={member.image}
            alt={`Portret van ${member.name}, ${member.role} bij Towson.AI`}
            loading="lazy"
            className="h-full w-full object-cover object-top grayscale transition-[filter,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] group-hover:grayscale-0"
          />
        </motion.div>
      </div>

      <h3 className="mt-4 text-[24px] font-normal uppercase leading-none tracking-[-0.03em]">
        {member.name}
      </h3>
      <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#C94B62] hyphens-auto [overflow-wrap:break-word] sm:text-[12px] sm:tracking-[0.1em]">
        {member.role}
      </p>
      <p className="mt-2 flex-1 text-[14px] leading-relaxed text-[#171717]/60">
        {member.description}
      </p>
      <button
        type="button"
        onClick={() => onOpenContact(member.name)}
        aria-label={member.cta}
        className="mt-4 inline-flex w-fit cursor-pointer items-center border-b border-[#171717]/30 pb-1 text-[14px] font-medium transition-colors hover:border-[#C94B62] hover:text-[#C94B62]"
      >
        Neem contact op
      </button>
    </motion.article>
  );
}

export default function TeamSection({ onOpenContact }) {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const rowDrift = useTransform(scrollYProgress, [0, 1], [14, -14]);

  return (
    <section
      id="onze-mensen"
      ref={sectionRef}
      aria-labelledby="team-heading"
      className="overflow-x-clip bg-[#F7F4EF] py-16 text-[#171717] md:py-20"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <Eyebrow>{TEAM_SECTION.eyebrow}</Eyebrow>
            <h2
              id="team-heading"
              className="mt-4 text-[clamp(34px,4.2vw,60px)] font-normal leading-[1.04] tracking-[-0.035em]"
            >
              <LineReveal as="span">{TEAM_SECTION.title}</LineReveal>
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-[#171717]/65 lg:col-span-5 lg:col-start-8">
            {TEAM_SECTION.intro}
          </p>
        </div>

        {/* Desktop & Tablet: aligned 5-column row with slow horizontal drift */}
        <motion.div
          style={prefersReduced ? undefined : { x: rowDrift }}
          className="mt-12 hidden gap-x-4 gap-y-10 md:grid md:grid-cols-3 lg:grid-cols-5"
        >
          {TEAM_SECTION.members.map((member, idx) => (
            <PortraitCard
              key={member.id}
              member={member}
              idx={idx}
              onOpenContact={onOpenContact}
              prefersReduced={prefersReduced}
            />
          ))}
        </motion.div>
      </div>

      {/* Mobile: clean horizontal swipe carousel showing 1 full portrait + part of the next */}
      <div
        role="region"
        aria-label="Teamleden carrousel"
        className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 scroll-pl-5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:hidden"
      >
        {TEAM_SECTION.members.map((member, idx) => (
          <div key={member.id} className="w-[74vw] max-w-[290px] shrink-0 snap-start">
            <PortraitCard
              member={member}
              idx={idx}
              onOpenContact={onOpenContact}
              prefersReduced={prefersReduced}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
