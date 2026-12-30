"use client";

/**
 * "Onze aanpak — Klein beginnen. Gericht verder." as the roadmap from the concept PDF:
 * five numbered circles on one line, each with its title and short text below.
 * Animation: when the road comes into view the line draws from 1 to 5; each circle lights up rose and
 * pops as the line reaches it, and its text rises in. A small marker rides along the front of the line.
 * Phones: the same road runs down the left side.
 * Text is the concept's, word for word.
 */

import { motion, useReducedMotion } from "framer-motion";
import { APPROACH_SECTION } from "@/data/towsonData";
import { Eyebrow } from "./DesignMarks";
import { LineReveal } from "./MotionPrimitives";

const EASE = [0.22, 1, 0.36, 1];
const DRAW = 2.4; // seconds for the line to travel from step 1 to step 5
const START = 0.3;

export default function ApproachSection() {
  const still = useReducedMotion();
  const steps = APPROACH_SECTION.steps;
  const n = steps.length;
  // moment the line reaches step i
  const at = (i) => START + (DRAW * i) / (n - 1);
  const inView = still ? {} : { initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.4 } };

  const circle = (i) => ({
    hidden: { scale: 0.7, backgroundColor: "#141414", color: "#F7F4EF", borderColor: "rgba(247,244,239,0.3)" },
    show: {
      scale: [0.7, 1.18, 1],
      backgroundColor: "#C94B62",
      color: "#FBEFF1",
      borderColor: "#C94B62",
      transition: { duration: 0.55, ease: EASE, delay: at(i) },
    },
  });
  const text = (i) => ({
    hidden: { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE, delay: at(i) + 0.1 } },
  });

  return (
    <section id="onze-aanpak" aria-labelledby="approach-heading" className="relative overflow-hidden bg-[#141414] py-20 text-[#F7F4EF] sm:py-28">
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <Eyebrow dark>{APPROACH_SECTION.eyebrow}</Eyebrow>
        <h2 id="approach-heading" className="mt-5 text-[clamp(34px,4.4vw,64px)] font-normal leading-[1.02] tracking-[-0.035em]">
          <LineReveal as="span">{APPROACH_SECTION.title}</LineReveal>
        </h2>

        {/* desktop: horizontal road */}
        <motion.div {...inView} className="relative mt-16 hidden lg:block">
          <div aria-hidden="true" className="absolute left-[22px] right-[calc((100%-96px)/5-22px)] top-[22px] h-px bg-[#F7F4EF]/15" />
          <motion.div
            aria-hidden="true"
            variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: DRAW, ease: "linear", delay: START } } }}
            className="absolute left-[22px] right-[calc((100%-96px)/5-22px)] top-[21px] h-[3px] origin-left rounded-full bg-[#C94B62]"
          />
          {!still && (
            <motion.span
              aria-hidden="true"
              variants={{
                hidden: { left: "22px", opacity: 0 },
                show: { left: "calc(100% - (100% - 96px) / 5 + 22px)", opacity: [0, 1, 1, 0], transition: { duration: DRAW, ease: "linear", delay: START } },
              }}
              className="absolute top-[22px] z-20 -translate-x-1/2 -translate-y-1/2"
            >
              <span className="block h-3.5 w-3.5 rounded-full bg-[#F7F4EF] ring-[6px] ring-[#C94B62]/35" />
            </motion.span>
          )}
          <ol className="relative grid grid-cols-5 gap-6">
            {steps.map((s, i) => (
              <li key={s.number}>
                <motion.span
                  variants={circle(i)}
                  className={`relative z-10 flex h-11 w-11 items-center justify-center rounded-full border text-[15px] font-semibold ${still ? "border-[#C94B62] bg-[#C94B62]" : ""}`}
                >
                  {i + 1}
                </motion.span>
                <motion.div variants={text(i)} className="mt-6 pr-4">
                  <h3 className="text-[clamp(18px,1.5vw,22px)] font-medium tracking-[-0.015em]">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#F7F4EF]/60">{s.description}</p>
                </motion.div>
              </li>
            ))}
          </ol>
        </motion.div>

        {/* phones and tablets: vertical road */}
        <motion.ol {...inView} className="relative mt-12 space-y-9 lg:hidden">
          <span aria-hidden="true" className="absolute bottom-[22px] left-[21px] top-[22px] w-px bg-[#F7F4EF]/15" />
          <motion.span
            aria-hidden="true"
            variants={{ hidden: { scaleY: 0 }, show: { scaleY: 1, transition: { duration: DRAW, ease: "linear", delay: START } } }}
            className="absolute bottom-[22px] left-[20px] top-[22px] w-[3px] origin-top rounded-full bg-[#C94B62]"
          />
          {steps.map((s, i) => (
            <li key={s.number} className="relative flex gap-5">
              <motion.span
                variants={circle(i)}
                className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border text-[15px] font-semibold ${still ? "border-[#C94B62] bg-[#C94B62]" : ""}`}
              >
                {i + 1}
              </motion.span>
              <motion.div variants={text(i)} className="pt-2">
                <h3 className="text-[19px] font-medium tracking-[-0.015em]">{s.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#F7F4EF]/60">{s.description}</p>
              </motion.div>
            </li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}