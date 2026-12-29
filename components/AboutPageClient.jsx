"use client";

/**
 * /over-ons: the about page, which also holds the full team (so no separate team page is needed).
 *   1. Opening: eyebrow, big tagline (rises in), intro, the three brand shapes.
 *   2. Team grid: five portraits (black and white, colour on hover) + a "Jij?" card.
 *   3. Closing CTA (concept text) leading to /contact.
 */

import { motion, useReducedMotion } from "framer-motion";
import { ABOUT_PAGE } from "@/data/towsonData";
import SubPageClient from "./SubPageClient";
import { Eyebrow, PillarShape, PILLAR_COLOURS, PILLAR_KINDS, Asterisk, PillButton, DotMatrix } from "./DesignMarks";
import { LineReveal } from "./MotionPrimitives";

const EASE = [0.22, 1, 0.36, 1];

function Member({ m, i, still }) {
  return (
    <motion.article
      initial={still ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.75, ease: EASE, delay: (i % 3) * 0.1 }}
      className="group"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-[#2A2A2A]">
        <img
          src={m.image}
          alt={`Portret van ${m.name}, ${m.role} bij Towson.AI`}
          loading="lazy"
          className="h-full w-full object-cover object-[50%_25%] grayscale transition-[transform,filter] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] group-hover:grayscale-0"
        />
        <span aria-hidden="true" className="absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 bg-[#C94B62] transition-transform duration-500 group-hover:scale-x-100" />
      </div>
      <h3 className="mt-4 text-[clamp(22px,1.9vw,28px)] font-normal leading-none tracking-[-0.03em]">{m.name}</h3>
      <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#C94B62]">{m.role}</p>
    </motion.article>
  );
}

export default function AboutPageClient() {
  const still = useReducedMotion();
  const fade = (delay) => (still ? {} : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, ease: EASE, delay } });

  return (
    <SubPageClient>
      {(goToContact) => (
        <>
          {/* 1. opening */}
          <section aria-labelledby="about-heading" className="bg-[#FBEFF1] pb-16 pt-8 text-[#171717] sm:pt-12 lg:pb-20">
            <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-end gap-10 px-5 sm:px-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <motion.div {...fade(0)}>
                  <Eyebrow>{ABOUT_PAGE.eyebrow}</Eyebrow>
                </motion.div>
                <h1 id="about-heading" className="mt-5 max-w-[820px] text-[clamp(36px,4.6vw,72px)] font-medium leading-[1.03] tracking-[-0.035em]">
                  <LineReveal as="span">{ABOUT_PAGE.title}</LineReveal>
                </h1>
                <motion.p {...fade(0.35)} className="mt-6 max-w-[560px] text-[18px] leading-relaxed text-[#171717]/70">
                  {ABOUT_PAGE.intro}
                </motion.p>
                <motion.p {...fade(0.45)} className="mt-4 max-w-[620px] text-[16px] leading-relaxed text-[#171717]/60">
                  {ABOUT_PAGE.intro2}
                </motion.p>
              </div>
              <div aria-hidden="true" className="relative hidden h-[180px] lg:col-span-4 lg:block">
                <DotMatrix className="absolute right-0 top-0 h-36 w-52 text-[#171717]/15" />
                {PILLAR_KINDS.map((k, i) => (
                  <motion.div
                    key={k}
                    className="absolute"
                    style={{ left: `${10 + i * 28}%`, top: `${[30, 5, 55][i]}%` }}
                    initial={still ? false : { opacity: 0, scale: 0.6 }}
                    animate={still ? { opacity: 1 } : { opacity: 1, scale: 1, y: [0, -12, 0] }}
                    transition={still ? undefined : { opacity: { duration: 0.8, delay: 0.4 + i * 0.15 }, scale: { duration: 0.8, delay: 0.4 + i * 0.15 }, y: { duration: 6, delay: i * 0.8, repeat: Infinity, ease: "easeInOut" } }}
                  >
                    <PillarShape kind={k} colour={PILLAR_COLOURS[i]} className={["h-20 w-20", "h-14 w-14", "h-16 w-16"][i]} />
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* 2. team */}
          <section id="team" aria-labelledby="team-title" className="scroll-mt-24 bg-[#FBEFF1] pb-20 text-[#171717] lg:pb-28">
            <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
              <div className="flex items-center gap-3 border-t border-[#171717]/10 pt-8">
                <Asterisk className="h-5 w-5 text-[#C94B62]" />
                <h2 id="team-title" className="text-[clamp(24px,2.2vw,32px)] font-normal tracking-[-0.025em]">{ABOUT_PAGE.teamTitle}</h2>
              </div>
              <div className="mt-10 grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {ABOUT_PAGE.members.map((m, i) => (
                  <Member key={m.id} m={m} i={i} still={still} />
                ))}
                {/* Jij?: same layout as the team cards, with the image from the live site */}
                <motion.a
                  href={ABOUT_PAGE.joinLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={still ? false : { opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.75, ease: EASE, delay: 0.2 }}
                  className="group block"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#2A2A2A]">
                    <img
                      src={ABOUT_PAGE.joinImage}
                      alt="Word onderdeel van het team van Towson.AI"
                      loading="lazy"
                      className="h-full w-full object-cover grayscale transition-[transform,filter] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] group-hover:grayscale-0"
                    />
                    <span aria-hidden="true" className="absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 bg-[#C94B62] transition-transform duration-500 group-hover:scale-x-100" />
                  </div>
                  <h3 className="mt-4 text-[clamp(22px,1.9vw,28px)] font-normal leading-none tracking-[-0.03em]">{ABOUT_PAGE.joinTitle}</h3>
                  <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#C94B62]">{ABOUT_PAGE.joinLink.label}</p>
                </motion.a>
              </div>
            </div>
          </section>

          {/* 3. closing CTA */}
          <section aria-labelledby="about-cta" className="relative overflow-hidden bg-[#141414] py-20 text-[#F7F4EF] sm:py-24">
            <div aria-hidden="true" className="halftone pointer-events-none absolute -left-20 -top-20 h-[460px] w-[460px] opacity-70" />
            <div className="relative mx-auto max-w-[1320px] px-5 text-center sm:px-8">
              <h2 id="about-cta" className="mx-auto max-w-[900px] text-[clamp(34px,4.4vw,64px)] font-normal leading-[1.05] tracking-[-0.035em]">
                <LineReveal as="span">{ABOUT_PAGE.ctaTitle}</LineReveal>
              </h2>
              <p className="mx-auto mt-5 max-w-[520px] text-[16px] leading-relaxed text-[#F7F4EF]/65">{ABOUT_PAGE.ctaText}</p>
              <div className="mt-8">
                <PillButton onClick={() => goToContact("algemeen")}>{ABOUT_PAGE.ctaButton}</PillButton>
              </div>
            </div>
          </section>
        </>
      )}
    </SubPageClient>
  );
}
