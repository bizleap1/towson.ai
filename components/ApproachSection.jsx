"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { APPROACH_SECTION } from "@/data/towsonData";
import { LineReveal, StaggerContainer, StaggerItem } from "./MotionPrimitives";

export default function ApproachSection() {
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 60%"],
  });

  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="onze-aanpak"
      ref={containerRef}
      aria-labelledby="approach-heading"
      className="bg-[#171717] text-[#F7F4EF] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C94B62]">
              {APPROACH_SECTION.eyebrow}
            </p>
            <h2
              id="approach-heading"
              className="mt-4 text-3xl font-bold tracking-[-0.02em] text-[#F7F4EF] sm:text-4xl lg:text-5xl lg:leading-[1.12]"
            >
              <LineReveal as="span">{APPROACH_SECTION.title}</LineReveal>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#F7F4EF]/75">
              {APPROACH_SECTION.subtitle}
            </p>
          </div>
        </div>

        {/* Desktop horizontal timeline */}
        <div className="relative mt-16 hidden lg:block">
          {/* Track & scroll-animated progress line */}
          <div
            aria-hidden="true"
            className="absolute top-5 left-0 right-0 h-[2px] bg-[#F7F4EF]/16"
          >
            <motion.div
              className="h-full w-full origin-left bg-[#C94B62]"
              style={prefersReduced ? { scaleX: 1 } : { scaleX: progressScale }}
            />
          </div>

          <StaggerContainer className="grid grid-cols-5 gap-6">
            {APPROACH_SECTION.steps.map((step) => (
              <StaggerItem key={step.number}>
                <div className="relative pt-12">
                  <div
                    className="absolute top-[11px] left-0 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#C94B62] bg-[#171717]"
                    aria-hidden="true"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C94B62]" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C94B62]">
                    Stap {step.number}
                  </span>
                  <h3 className="mt-2 text-xl font-bold text-[#F7F4EF]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#F7F4EF]/75">
                    {step.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>

        {/* Mobile & Tablet vertical timeline */}
        <div className="relative mt-12 pl-8 lg:hidden">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 w-[2px] bg-[#F7F4EF]/16"
          >
            <motion.div
              className="h-full w-full origin-top bg-[#C94B62]"
              style={prefersReduced ? { scaleY: 1 } : { scaleY: progressScale }}
            />
          </div>

          <StaggerContainer className="space-y-8">
            {APPROACH_SECTION.steps.map((step) => (
              <StaggerItem key={step.number}>
                <div className="relative">
                  <div
                    className="absolute -left-[29px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#C94B62] bg-[#171717]"
                    aria-hidden="true"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C94B62]" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C94B62]">
                    Stap {step.number}
                  </span>
                  <h3 className="mt-1 text-xl font-bold text-[#F7F4EF]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#F7F4EF]/78">
                    {step.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
