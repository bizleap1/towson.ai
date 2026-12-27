"use client";

/**
 * Five steps on a dark band. The progress line fills as you scroll; each step has a shape marker
 * that turns from a grey tile into its colour once the line reaches it.
 */

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion, useMotionValueEvent } from "framer-motion";
import { APPROACH_SECTION } from "@/data/towsonData";
import { Eyebrow, PillarShape, DotMatrix, PILLAR_COLOURS, PILLAR_KINDS } from "./DesignMarks";
import { LineReveal } from "./MotionPrimitives";

export default function ApproachSection() {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const steps = APPROACH_SECTION.steps;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 70%"] });
  const fill = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const [reached, setReached] = useState(prefersReduced ? steps.length : 0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (!prefersReduced) setReached(Math.floor(v * steps.length + 0.25));
  });

  return (
    <section id="onze-aanpak" ref={ref} aria-labelledby="approach-heading" className="relative flex min-h-svh flex-col justify-center overflow-hidden bg-[#141414] py-14 text-[#F7F4EF] sm:py-16">
      <DotMatrix className="pointer-events-none absolute right-0 top-0 h-56 w-72 text-[#F7F4EF]/10" />
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow dark>{APPROACH_SECTION.eyebrow}</Eyebrow>
            <h2 id="approach-heading" className="mt-5 text-[clamp(34px,4.4vw,64px)] font-normal uppercase leading-[1.02] tracking-[-0.035em]">
              <LineReveal as="span">{APPROACH_SECTION.title}</LineReveal>
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-[#F7F4EF]/60 lg:col-span-4 lg:col-start-9">{APPROACH_SECTION.subtitle}</p>
        </div>

        <div className="relative mt-20">
          {/* track */}
          <div aria-hidden="true" className="absolute left-[11px] top-0 h-full w-px bg-[#F7F4EF]/15 lg:left-0 lg:top-[11px] lg:h-px lg:w-full">
            <motion.div className="h-full w-full origin-top bg-[#C94B62] lg:hidden" style={prefersReduced ? {} : { scaleY: fill }} />
            <motion.div className="hidden h-full w-full origin-left bg-[#C94B62] lg:block" style={prefersReduced ? {} : { scaleX: fill }} />
          </div>

          <ol className="relative grid grid-cols-1 gap-10 pl-12 lg:grid-cols-5 lg:gap-6 lg:pl-0">
            {steps.map((step, i) => {
              const on = i < reached;
              const pillar = i % 3;
              return (
                <li key={step.number} className="relative lg:pt-14">
                  <span
                    aria-hidden="true"
                    className="absolute -left-12 top-0 flex h-6 w-6 items-center justify-center bg-[#141414] lg:left-0"
                  >
                    <span className={`transition-transform duration-500 ${on ? "scale-100" : "scale-75"}`}>
                      <PillarShape kind={PILLAR_KINDS[pillar]} colour={on ? PILLAR_COLOURS[pillar] : "#3A3A3A"} className="h-6 w-6" />
                    </span>
                  </span>
                  <span className={`block text-[56px] font-normal leading-none tracking-[-0.04em] transition-colors duration-500 ${on ? "text-[#F7F4EF]" : "text-[#F7F4EF]/20"}`}>
                    {step.number}
                  </span>
                  <h3 className="mt-4 text-[20px] font-normal uppercase tracking-[-0.02em]">{step.title}</h3>
                  <p className="mt-2 max-w-[240px] text-[14px] leading-relaxed text-[#F7F4EF]/60">{step.description}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
