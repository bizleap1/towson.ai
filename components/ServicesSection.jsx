"use client";

/** Reference "Explore Use Cases": two editorial cards that swap one at a time. */

import { useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion, useScroll, useMotionValueEvent } from "framer-motion";
import { SERVICES_SECTION } from "@/data/towsonData";
import { ArrowLink, DotMatrix } from "./DesignMarks";
import { LineReveal, ImageClipReveal } from "./MotionPrimitives";

const TITLE = "text-[clamp(26px,2.8vw,44px)] font-normal uppercase leading-none tracking-[-0.035em]";
const SIDE = "rotate-180 text-[12px] font-semibold uppercase leading-tight [writing-mode:vertical-rl]";

function Picture({ src, className }) {
  return <img src={src} alt="" className={`object-contain ${className}`} />;
}

function CardA({ item }) {
  return (
    <div className="flex h-full flex-col justify-between gap-3 p-5 sm:p-6">
      <div className="flex items-start justify-end">
        <Picture src={item.thumb} className="h-16 w-24 sm:h-20 sm:w-28" />
      </div>
      <div className="flex min-h-0 flex-1 items-center justify-between gap-4">
        <div className="relative flex h-full w-[62%] items-center justify-center">
          <DotMatrix className="pointer-events-none absolute -right-4 -top-4 h-14 w-14 opacity-50" />
          <Picture src={item.image} className="relative max-h-[210px] w-full" />
        </div>
        <span className={SIDE}>{item.side}</span>
      </div>
      <div>
        <p className="mb-2.5 max-w-[360px] text-[13px] leading-relaxed text-[#171717]/70">{item.description}</p>
        <h3 className={TITLE}>{item.title}</h3>
      </div>
    </div>
  );
}

function CardB({ item }) {
  return (
    <div className="flex h-full flex-col justify-between gap-3 p-5 sm:p-6">
      <div>
        <h3 className={TITLE}>{item.title}</h3>
        <p className="ml-auto mt-3 max-w-[320px] text-[13px] leading-relaxed text-[#171717]/70">{item.description}</p>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-end gap-4">
        <DotMatrix className="pointer-events-none absolute inset-0 text-[#171717]/30" />
        <span className={`relative mr-auto bg-[#EDEAE5] py-2 ${SIDE}`}>{item.side}</span>
        <Picture src={item.image} className="relative max-h-[220px] w-[66%]" />
      </div>
    </div>
  );
}

export default function ServicesSection({ onOpenContact }) {
  const [tick, setTick] = useState(0);
  const sectionRef = useRef(null);
  const still = useReducedMotion();
  const items = SERVICES_SECTION.items;
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => setTick(Math.min(2, Math.floor(p * 3))));

  // left card shows items 0/2, right card 1/3; they change in turns
  const shown = [items[(Math.ceil(tick / 2) % 2) * 2], items[(Math.floor(tick / 2) % 2) * 2 + 1]];

  return (
    <section ref={sectionRef} id="wat-we-doen" aria-labelledby="services-heading" className="bg-[#F7F4EF] py-16 text-[#171717] lg:h-[300vh] lg:py-0">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:justify-start lg:pt-18 lg:pb-6">
        <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-12 lg:gap-6">
          <h2 id="services-heading" className="text-[clamp(30px,3.6vw,52px)] font-normal leading-[1.05] tracking-[-0.035em] lg:col-span-5">
            <LineReveal as="span">{SERVICES_SECTION.title}</LineReveal>
          </h2>
          <p className="text-[12px] uppercase leading-relaxed text-[#171717]/65 lg:col-span-4">{SERVICES_SECTION.intro}</p>
          <div className="lg:col-span-3 lg:text-right">
            <ArrowLink onClick={() => onOpenContact("algemeen")}>Bespreek jullie vraagstuk</ArrowLink>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 lg:mt-7 lg:grid-cols-2">
          {shown.map((item, slot) => (
            <ImageClipReveal key={slot} delay={slot * 0.15}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="relative block h-auto min-h-[420px] overflow-hidden bg-[#EDEAE5] lg:h-[min(480px,60svh)]"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={item.title}
                    className="h-full"
                    initial={{ opacity: 0, y: still ? 0 : -18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: still ? 0 : 18 }}
                    transition={{ duration: 0.45 }}
                  >
                    {slot === 0 ? <CardA item={item} /> : <CardB item={item} />}
                  </motion.div>
                </AnimatePresence>
              </a>
            </ImageClipReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
