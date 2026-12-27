"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { TRAINING_SECTION } from "@/data/towsonData";
import { Eyebrow, PillButton } from "./DesignMarks";
import { LineReveal } from "./MotionPrimitives";

const EASE = [0.22, 1, 0.36, 1];

export default function TrainingSection({ onOpenContact }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const items = TRAINING_SECTION.trainings.slice(0, 3);

  return (
    <section
      id="trainingen"
      aria-labelledby="training-heading"
      className="overflow-x-clip bg-[#F7F4EF] py-16 text-[#171717] md:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <Eyebrow>{TRAINING_SECTION.eyebrow}</Eyebrow>
            <h2
              id="training-heading"
              className="mt-4 text-[clamp(34px,4.2vw,60px)] font-normal leading-[1.04] tracking-[-0.035em]"
            >
              <LineReveal as="span">{TRAINING_SECTION.title}</LineReveal>
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-[#171717]/65 lg:col-span-5 lg:col-start-8">
            {TRAINING_SECTION.intro}
          </p>
        </div>

        {/* Stacked Editorial Accordion (3 training items) */}
        <div className="mt-12 space-y-3 border-t border-[#171717]/12 pt-3">
          {items.map((training, idx) => {
            const isOpen = activeIndex === idx;

            return (
              <div
                key={training.id}
                className={`border-b border-[#171717]/12 transition-colors duration-300 ${
                  isOpen ? "bg-[#F1DEE2]" : "bg-transparent hover:bg-[#EDEAE5]/55"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-expanded={isOpen}
                  aria-controls={`training-panel-${training.id}`}
                  className="grid w-full cursor-pointer grid-cols-1 gap-3 px-5 py-6 text-left sm:px-7 lg:grid-cols-12 lg:items-center lg:gap-6"
                >
                  {/* Left: Number & Dutch Training Title */}
                  <div className="flex items-baseline gap-4 lg:col-span-8">
                    <span
                      className={`text-[13px] font-semibold tracking-[0.12em] transition-colors ${
                        isOpen ? "text-[#C94B62]" : "text-[#171717]/40"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <h3
                      className={`text-[clamp(20px,2.1vw,30px)] font-normal uppercase leading-[1.08] tracking-[-0.025em] transition-colors ${
                        isOpen ? "text-[#171717]" : "text-[#171717]/70"
                      }`}
                    >
                      {training.title}
                    </h3>
                  </div>

                  {/* Right: Compact duration & price summary when collapsed */}
                  <div className="flex flex-wrap items-center gap-3 text-[12px] lg:col-span-4 lg:justify-end">
                    <span
                      className={`font-medium transition-colors ${
                        isOpen ? "text-[#171717]" : "text-[#171717]/55"
                      }`}
                    >
                      {training.duration}
                    </span>
                    <span className="text-[#171717]/30" aria-hidden="true">
                      ·
                    </span>
                    <span
                      className={`transition-colors ${
                        isOpen ? "text-[#171717]/85" : "text-[#171717]/55"
                      }`}
                    >
                      {training.price}
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`training-panel-${training.id}`}
                      initial={prefersReduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-1 gap-6 px-5 pb-7 pt-1 sm:px-7 lg:grid-cols-12 lg:items-end lg:gap-8">
                        {/* Left spacer aligning with title */}
                        <div className="lg:col-span-4">
                          <p className="text-[14px] leading-relaxed text-[#171717]/78">
                            {training.summary}
                          </p>
                        </div>

                        {/* Center: Three learning outcomes */}
                        <ul className="space-y-2.5 lg:col-span-5">
                          {training.outcomes.map((outcome) => (
                            <li
                              key={outcome}
                              className="flex items-start gap-2.5 text-[14px] leading-relaxed text-[#171717]/85"
                            >
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C94B62]"
                                aria-hidden="true"
                              />
                              <span>{outcome}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Right: Single clear CTA */}
                        <div className="flex lg:col-span-3 lg:justify-end">
                          <PillButton
                            variant="ink"
                            onClick={() => onOpenContact(`Training: ${training.title}`)}
                            className="!h-11 !px-6 !text-[14px]"
                          >
                            Inschrijven of incompany
                          </PillButton>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
