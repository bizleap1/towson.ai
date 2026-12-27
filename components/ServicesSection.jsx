"use client";

/** Reference "Explore Use Cases": two editorial cards that swap one at a time. */

import { useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion, useScroll, useMotionValueEvent } from "framer-motion";
import { SERVICES_SECTION } from "@/data/towsonData";
import { ArrowLink, DotMatrix } from "./DesignMarks";
import { LineReveal, ImageClipReveal } from "./MotionPrimitives";

const TITLE = "text-[clamp(30px,3.4vw,52px)] font-normal uppercase leading-none tracking-[-0.035em]";
const SIDE = "rotate-180 text-[13px] font-semibold uppercase leading-tight [writing-mode:vertical-rl]";

function Picture({ src, className }) {
  return <img src={src} alt="" className={`object-cover grayscale ${className}`} />;
}

function CardA({ item }) {
  return (
    <div className="flex h-full flex-col justify-between p-6 sm:p-8">
      <div className="flex items-start justify-end"><Picture src={item.thumb} className="h-20 w-28" /></div>
      <div className="flex items-end justify-between gap-6">
        <div className="relative w-[60%]">
          <DotMatrix className="absolute -right-6 -top-8 h-16 w-16" />
          <Picture src={item.image} className="aspect-[4/3] w-full" />
        </div>
        <span className={SIDE}>{item.side}</span>
      </div>
      <div>
        <p className="mb-4 max-w-[340px] text-[13px] leading-relaxed text-[#171717]/65">{item.description}</p>
        <h3 className={TITLE}>{item.title}</h3>
      </div>
    </div>
  );
}

function CardB({ item }) {
  return (
    <div className="flex h-full flex-col justify-between p-6 sm:p-8">
      <div>
        <h3 className={TITLE}>{item.title}</h3>
        <p className="ml-auto mt-5 max-w-[300px] text-[13px] leading-relaxed text-[#171717]/65">{item.description}</p>
      </div>
      <div className="relative mt-6 flex min-h-[220px] items-center justify-end gap-6">
        <DotMatrix className="absolute inset-0 text-[#171717]/40" />
        <span className={`relative mr-auto bg-[#EDEAE5] py-2 ${SIDE}`}>{item.side}</span>
        <Picture src={item.image} className="relative aspect-video w-[60%]" />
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
    <section ref={sectionRef} id="wat-we-doen" aria-labelledby="services-heading" className="bg-[#F7F4EF] py-24 text-[#171717] lg:h-[300vh] lg:py-0">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:pt-16">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <h2 id="services-heading" className="text-[clamp(34px,4.2vw,62px)] font-normal leading-[1.05] tracking-[-0.035em] lg:col-span-5">
            <LineReveal as="span">{SERVICES_SECTION.title}</LineReveal>
          </h2>
          <p className="text-[12px] uppercase leading-relaxed text-[#171717]/65 lg:col-span-4">{SERVICES_SECTION.intro}</p>
          <div className="lg:col-span-3 lg:text-right">
            <ArrowLink onClick={() => onOpenContact("algemeen")}>Bespreek jullie vraagstuk</ArrowLink>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {shown.map((item, slot) => (
            <ImageClipReveal key={slot} delay={slot * 0.15}>
              <a href={item.href} target="_blank" rel="noopener noreferrer" className="relative block h-[560px] lg:h-[min(560px,64svh)] overflow-hidden bg-[#EDEAE5]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div key={item.title} className="h-full" initial={{ opacity: 0, y: still ? 0 : -18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: still ? 0 : 18 }} transition={{ duration: 0.45 }}>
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
