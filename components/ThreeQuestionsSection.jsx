"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { THREE_QUESTIONS } from "@/data/towsonData";
import { Eyebrow, PillarShape, AMBER, BLUE, ROSE } from "./DesignMarks";
import { LineReveal } from "./MotionPrimitives";

// Kan het? = architectuur (orange rounded square), Mag het? = besturing (blue diamond), Willen we het? = cultuur (muted crimson circle)
const LOOK = {
  "kan-het": { kind: "tile", colour: AMBER },
  "mag-het": { kind: "diamond", colour: BLUE },
  "willen-we-het": { kind: "circle", colour: ROSE },
};

export default function ThreeQuestionsSection() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  // Slow, calm progression across the three connected nodes
  useEffect(() => {
    if (prefersReduced) return;
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % THREE_QUESTIONS.items.length);
    }, 2600);
    return () => clearInterval(id);
  }, [prefersReduced]);

  const currentIndex = hoveredIndex !== null ? hoveredIndex : activeIndex;

  return (
    <section
      id="drie-vragen"
      aria-labelledby="three-questions-heading"
      className="overflow-x-clip bg-[#F7F4EF] pt-14 pb-10 text-[#171717] md:pt-[80px] md:pb-12"
    >
      <div className="mx-auto max-w-[1320px] px-6 sm:px-8">
        {/* Heading & Intro */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow>{THREE_QUESTIONS.eyebrow}</Eyebrow>
            <h2
              id="three-questions-heading"
              className="mt-4 text-[clamp(34px,4vw,56px)] font-normal leading-[1.04] tracking-[-0.035em]"
            >
              <LineReveal as="span">{THREE_QUESTIONS.title}</LineReveal>
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-[#171717]/65 lg:col-span-4 lg:col-start-9">
            {THREE_QUESTIONS.closingNote}
          </p>
        </div>

        {/* Visual-led Connected Geometric System (Desktop) */}
        <div className="relative mt-14 hidden md:block">
          <div className="grid grid-cols-3 gap-10 lg:gap-14">
            {THREE_QUESTIONS.items.map((item, idx) => {
              const look = LOOK[item.id] || LOOK["kan-het"];
              const isActive = currentIndex === idx;
              const segmentFilled = currentIndex > idx;

              return (
                <div
                  key={item.id}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onFocus={() => setHoveredIndex(idx)}
                  onBlur={() => setHoveredIndex(null)}
                  tabIndex={0}
                  className="group relative flex flex-col items-start focus:outline-none"
                >
                  {/* Category label above node */}
                  <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#171717]/55 transition-colors duration-500">
                    <span className={isActive ? "text-[#171717]" : ""}>{item.index}</span>
                    <span aria-hidden="true">·</span>
                    <span className={isActive ? "text-[#171717]" : ""}>{item.pillar}</span>
                  </div>

                  {/* Node row with thin editorial connecting line to next node */}
                  <div className="relative mt-4 flex w-full items-center">
                    <div className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#F7F4EF]">
                      <span
                        aria-hidden="true"
                        className={`absolute inset-0 rounded-full border transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive
                            ? "scale-125 border-[#171717]/20 opacity-100"
                            : "scale-95 border-transparent opacity-0"
                        }`}
                      />
                      <span
                        className={`relative transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive ? "scale-110 rotate-[8deg]" : "scale-100 rotate-0"
                        }`}
                      >
                        <PillarShape kind={look.kind} colour={look.colour} className="h-12 w-12" />
                      </span>
                    </div>

                    {idx < THREE_QUESTIONS.items.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none relative ml-2 h-[1px] flex-1 -mr-10 lg:-mr-14 bg-[#171717]/14"
                      >
                        <motion.div
                          className="h-full origin-left bg-[#171717]/55"
                          initial={false}
                          animate={{ scaleX: segmentFilled ? 1 : 0 }}
                          transition={
                            prefersReduced
                              ? { duration: 0 }
                              : { duration: 1.0, ease: [0.22, 1, 0.36, 1] }
                          }
                        />
                      </div>
                    )}
                  </div>

                  {/* Question & short explanation near the node */}
                  <h3
                    className={`mt-7 text-[clamp(26px,2.5vw,38px)] font-normal uppercase leading-none tracking-[-0.03em] transition-colors duration-500 ${
                      isActive ? "text-[#171717]" : "text-[#171717]/75"
                    }`}
                  >
                    {item.question}
                  </h3>
                  <p className="mt-3 max-w-[340px] text-[14px] leading-relaxed text-[#171717]/68">
                    {item.explanation}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile Vertical Connected Nodes */}
        <div className="relative mt-12 md:hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-6 bottom-6 left-6 w-[1px] bg-[#171717]/15"
          />

          <div className="space-y-12">
            {THREE_QUESTIONS.items.map((item, idx) => {
              const look = LOOK[item.id] || LOOK["kan-het"];
              const isActive = currentIndex === idx;

              return (
                <div
                  key={item.id}
                  onClick={() => setActiveIndex(idx)}
                  className="relative flex items-start gap-5"
                >
                  <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F7F4EF]">
                    <span
                      className={`transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive ? "scale-110 rotate-[8deg]" : "scale-100 rotate-0"
                      }`}
                    >
                      <PillarShape kind={look.kind} colour={look.colour} className="h-10 w-10" />
                    </span>
                  </div>

                  <div className="pt-0.5">
                    <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#171717]/55">
                      <span>{item.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.pillar}</span>
                    </div>
                    <h3 className="mt-2 text-[28px] font-normal uppercase leading-none tracking-[-0.03em] text-[#171717]">
                      {item.question}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-relaxed text-[#171717]/68">
                      {item.explanation}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
