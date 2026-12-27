"use client";

/**
 * Services as a showcase, modelled on the reference's "Explore Use Cases":
 * one big feature card (vertical label, dot grid, shapes, big uppercase title) next to the list of
 * services as big outline titles. Hover or click a title to show it; it also moves on by itself.
 */

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { SERVICES_SECTION } from "@/data/towsonData";
import { Eyebrow, ArrowLink, PillarShape, DotMatrix, PILLAR_COLOURS, PILLAR_KINDS } from "./DesignMarks";
import { LineReveal } from "./MotionPrimitives";

const EASE = [0.22, 1, 0.36, 1];

// a small composition of shapes per service, so every card looks different
const COMPOSITIONS = [
  [[0, 0, 1.0], [1, 1, 0.55], [2, 2, 0.4]],
  [[1, 0, 1.0], [2, 1, 0.5], [0, 2, 0.42]],
  [[2, 0, 1.0], [0, 1, 0.5], [1, 2, 0.4]],
  [[0, 0, 0.75], [1, 1, 0.6], [2, 2, 0.6]],
];
const SPOTS = [
  ["38%", "40%"],
  ["68%", "26%"],
  ["70%", "64%"],
];

export default function ServicesSection({ onOpenContact }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const prefersReduced = useReducedMotion();
  const items = SERVICES_SECTION.items;
  const service = items[active];

  useEffect(() => {
    if (paused || prefersReduced) return;
    const id = setInterval(() => setActive((a) => (a + 1) % items.length), 5200);
    return () => clearInterval(id);
  }, [paused, prefersReduced, items.length]);

  return (
    <section id="wat-we-doen" aria-labelledby="services-heading" className="bg-[#F7F4EF] pb-24 text-[#171717] sm:pb-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-6 border-t border-[#171717]/10 pt-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <Eyebrow>{SERVICES_SECTION.eyebrow}</Eyebrow>
            <h2 id="services-heading" className="mt-5 text-[clamp(34px,4.4vw,64px)] font-normal leading-[1.04] tracking-[-0.035em]">
              <LineReveal as="span">{SERVICES_SECTION.title}</LineReveal>
            </h2>
          </div>
          <p className="max-w-[340px] text-[14px] leading-relaxed text-[#171717]/60 lg:col-span-3 lg:col-start-7">{SERVICES_SECTION.footerNote}</p>
          <div className="lg:col-span-3 lg:text-right">
            <ArrowLink onClick={() => onOpenContact("algemeen")}>Bespreek jullie vraagstuk</ArrowLink>
          </div>
        </div>

        <div
          className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* feature card */}
          <div className="relative min-h-[420px] overflow-hidden bg-[#EDEAE5] lg:col-span-5 lg:min-h-[560px]" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -24 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="absolute inset-0 flex flex-col p-7 sm:p-9"
              >
                <div className="flex items-start justify-between">
                  <span className="text-[13px] text-[#171717]/50">{service.number}</span>
                  <DotMatrix className="h-16 w-24 text-[#171717]/25" />
                </div>

                <div className="relative flex-1">
                  {COMPOSITIONS[active % COMPOSITIONS.length].map(([pillar, spot, scale], i) => (
                    <motion.span
                      key={i}
                      initial={prefersReduced ? false : { scale: 0, rotate: -30 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ duration: 0.7, delay: 0.1 + i * 0.08, ease: EASE }}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                      style={{ left: SPOTS[spot][0], top: SPOTS[spot][1], width: `clamp(${Math.round(90 * scale)}px, ${(13 * scale).toFixed(1)}vw, ${Math.round(170 * scale)}px)` }}
                    >
                      <PillarShape kind={PILLAR_KINDS[pillar]} colour={PILLAR_COLOURS[pillar]} className="block aspect-square w-full" />
                    </motion.span>
                  ))}
                  {/* vertical label, like "A BIG DATA ANALYSIS" */}
                  <span className="absolute bottom-2 right-0 rotate-180 whitespace-nowrap text-[12px] font-semibold uppercase tracking-[0.16em] text-[#171717]/55 [writing-mode:vertical-rl]">
                    {service.focus}
                  </span>
                </div>

                <h3 className="max-w-[90%] text-[clamp(32px,3.4vw,52px)] font-normal uppercase leading-[0.98] tracking-[-0.035em]">{service.title}</h3>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* list of services */}
          <div className="flex flex-col justify-between bg-[#EDEAE5]/50 p-7 sm:p-9 lg:col-span-7" role="tablist" aria-label="Diensten">
            {items.map((item, i) => {
              const on = i === active;
              return (
                <div key={item.number} className="border-b border-[#171717]/10 py-5 last:border-b-0">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className="flex w-full cursor-pointer items-baseline gap-5 text-left"
                  >
                    <span className={`text-[13px] transition-colors ${on ? "text-[#C94B62]" : "text-[#171717]/40"}`}>{item.number}</span>
                    <span
                      className={`text-[clamp(26px,3vw,46px)] font-normal uppercase leading-none tracking-[-0.035em] transition-colors duration-300 ${
                        on ? "text-[#171717]" : "text-outline hover:text-[#171717]/30"
                      }`}
                    >
                      {item.title}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.div
                        initial={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.4, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="flex flex-col gap-3 pl-10 pt-4 sm:flex-row sm:items-start sm:justify-between sm:gap-10">
                          <p className="max-w-[460px] text-[15px] leading-relaxed text-[#171717]/70">{item.description}</p>
                          <span className="shrink-0 rounded-full border border-[#171717]/15 px-3 py-1 text-[12px] text-[#171717]/60">{item.focus}</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
