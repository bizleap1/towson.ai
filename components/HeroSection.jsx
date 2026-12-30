"use client";

import { useEffect } from "react";
import { motion, useReducedMotion, useMotionValue, animate } from "framer-motion";
import VennDiagram from "./VennDiagram";
import { PillButton, ArrowLink } from "./DesignMarks";
import { HERO_CONTENT } from "@/data/towsonData";

const EASE = [0.22, 1, 0.36, 1];

// opening animation: each heading line rises out of a mask, the rest fades up after it
function RiseLine({ children, delay, still, className = "" }) {
  return (
    <span className={`block overflow-hidden pb-[0.08em] ${className}`}>
      <motion.span
        className="block"
        initial={still ? false : { y: "105%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1, ease: EASE, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function FadeUp({ children, delay, still, className = "", as = "div" }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={still ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </Tag>
  );
}

// Hero from slide 1 of the concept: text left, the Mensen / Processen / Data en AI diagram right
// (the client asked for this graphic instead of the background video). The diagram builds itself on load:
// circles slide together, icons appear, lines draw out, labels fade in.
export default function HeroSection({ onOpenContact, children }) {
  const still = useReducedMotion();
  const build = useMotionValue(still ? 1 : 0);
  useEffect(() => {
    if (still) return build.set(1);
    const a = animate(build, 1, { duration: 2.6, delay: 0.5, ease: [0.4, 0, 0.2, 1] });
    return () => a.stop();
  }, [still, build]);

  return (
    <div id="home" className="-mt-18 overflow-x-clip">
      <section className="relative bg-[#FBEFF1] text-[#171717] lg:flex lg:h-svh lg:min-h-[640px] lg:items-center">
        <div className="relative z-10 mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-6 px-5 pb-10 pt-24 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:pb-8 lg:pt-20">
          <div className="max-w-[580px] text-left lg:col-span-6">
            <FadeUp as="p" delay={0.15} still={still} className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#171717]/65">
              {HERO_CONTENT.eyebrow}
            </FadeUp>

            <h1 className="mt-3 text-[clamp(30px,8vw,40px)] font-medium leading-[1.06] tracking-[-0.035em] text-[#171717] lg:mt-4 lg:text-[clamp(38px,3.6vw,54px)]">
              <RiseLine delay={0.3} still={still}>{HERO_CONTENT.title}</RiseLine>
              <RiseLine delay={0.45} still={still} className="text-[#C94B62]">{HERO_CONTENT.titleAccent}</RiseLine>
            </h1>

            <FadeUp as="p" delay={0.75} still={still} className="mt-4 max-w-[480px] text-[15px] leading-relaxed text-[#171717]/78 lg:mt-5 lg:text-[17px]">
              {HERO_CONTENT.lead}
            </FadeUp>

            <FadeUp as="p" delay={0.85} still={still} className="mt-3 max-w-[500px] text-[15px] leading-relaxed text-[#171717]/70 lg:mt-4 lg:text-[16px]">
              {HERO_CONTENT.lead2}
            </FadeUp>

            <FadeUp delay={1} still={still} className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4 lg:mt-8">
              <PillButton onClick={() => onOpenContact?.("algemeen")}>Boek een gesprek</PillButton>
              <ArrowLink href="#onze-aanpak" className="shrink-0 text-[14px] lg:text-[15px]">
                Bekijk onze aanpak
              </ArrowLink>
            </FadeUp>
          </div>

          <div className="mx-auto aspect-[15/14] w-[min(100%,440px)] lg:col-span-6 lg:w-[min(100%,74svh,600px)]">
            <VennDiagram progress={build} still={still} />
          </div>
        </div>
      </section>

      {children}
    </div>
  );
}
