"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { THREE_QUESTIONS } from "@/data/towsonData";
import { LineReveal, StaggerContainer, StaggerItem } from "./MotionPrimitives";

const EASE = [0.22, 1, 0.36, 1];

export default function ThreeQuestionsSection() {
  const [activeId, setActiveId] = useState("kan-het");
  const prefersReduced = useReducedMotion();

  const toggleItem = (id) => {
    setActiveId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="drie-vragen"
      aria-labelledby="three-questions-heading"
      className="bg-[#F1DEE2] py-20 sm:py-28 lg:py-32 border-y border-[#171717]/12"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C94B62]">
            {THREE_QUESTIONS.eyebrow}
          </p>
          <h2
            id="three-questions-heading"
            className="mt-4 text-3xl font-bold tracking-[-0.02em] text-[#171717] sm:text-4xl lg:text-5xl lg:leading-[1.12]"
          >
            <LineReveal as="span">{THREE_QUESTIONS.title}</LineReveal>
          </h2>
        </div>

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {THREE_QUESTIONS.items.map((item) => {
            const isOpen = activeId === item.id;

            return (
              <StaggerItem key={item.id}>
                <div
                  onMouseEnter={() => setActiveId(item.id)}
                  className={`group h-full rounded-sm border transition-colors duration-300 ${
                    isOpen
                      ? "border-[#C94B62] bg-[#F7F4EF]"
                      : "border-[#171717]/16 bg-[#F7F4EF]/75 hover:border-[#171717]/40"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`question-panel-${item.id}`}
                    className="flex w-full flex-col justify-between p-6 sm:p-8 text-left cursor-pointer"
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C94B62]">
                        {item.index} · {item.pillar}
                      </span>
                      <span
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-sm border transition-colors ${
                          isOpen
                            ? "border-[#C94B62] bg-[#C94B62] text-[#F7F4EF]"
                            : "border-[#171717]/20 text-[#171717]"
                        }`}
                        aria-hidden="true"
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4" />
                        ) : (
                          <Plus className="h-4 w-4" />
                        )}
                      </span>
                    </div>

                    <h3 className="mt-6 text-3xl font-bold tracking-[-0.02em] text-[#171717] sm:text-4xl">
                      {item.question}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-[#171717]/70">
                      {item.summary}
                    </p>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`question-panel-${item.id}`}
                          initial={
                            prefersReduced
                              ? { opacity: 1 }
                              : { opacity: 0, height: 0, marginTop: 0 }
                          }
                          animate={{ opacity: 1, height: "auto", marginTop: 20 }}
                          exit={
                            prefersReduced
                              ? { opacity: 0 }
                              : { opacity: 0, height: 0, marginTop: 0 }
                          }
                          transition={{ duration: 0.32, ease: EASE }}
                          className="overflow-hidden border-t border-[#171717]/12 pt-4"
                        >
                          <p className="text-base leading-relaxed text-[#171717]/85">
                            {item.explanation}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <p className="mt-10 text-sm sm:text-base font-medium text-[#171717]/80 border-l-2 border-[#C94B62] pl-4">
          {THREE_QUESTIONS.closingNote}
        </p>
      </div>
    </section>
  );
}
