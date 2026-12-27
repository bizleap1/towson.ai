"use client";

/**
 * Dark section after the hero, modelled on the reference: dark tiles "pixel" in over the hero,
 * then a black field of drifting white dots and dark tiles (loose ideas) behind the headline.
 */

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion, useMotionValueEvent } from "framer-motion";
import { PROBLEM_SECTION } from "@/data/towsonData";
import { createFloatingField } from "./floatingField";
import { Asterisk, Eyebrow, PillarShape, PILLAR_COLOURS, PILLAR_KINDS } from "./DesignMarks";
import { LineReveal, StaggerContainer, StaggerItem } from "./MotionPrimitives";

const COLS = 16;
const ROWS = 3;
const rand = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

function PixelTile({ progress, index }) {
  const col = index % COLS;
  const row = Math.floor(index / COLS);
  // lower rows fill first, each tile with its own small delay
  const delay = (ROWS - 1 - row) * 0.18 + rand(index + 3) * 0.35;
  const scale = useTransform(progress, (p) => Math.min(1, Math.max(0, (p * 1.6 - delay) / 0.45)));
  return (
    <motion.span
      style={{ scale, gridColumn: col + 1, gridRow: row + 1 }}
      className="block aspect-square bg-[#141414]"
    />
  );
}

export default function ProblemSection() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const fieldRef = useRef(null);
  const prefersReduced = useReducedMotion();

  // tiles pixel in while the section enters the screen
  const { scrollYProgress: enter } = useScroll({ target: sectionRef, offset: ["start end", "start 35%"] });
  // field drifts up while you scroll through the section
  const { scrollYProgress: through } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  useMotionValueEvent(through, "change", (v) => fieldRef.current?.setScroll(v));

  useEffect(() => {
    fieldRef.current = createFloatingField(canvasRef.current, {
      colours: PILLAR_COLOURS,
      still: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      quiet: { x: 0.5, y: 0.34, rx: 0.32, ry: 0.2 },
    });
    return () => fieldRef.current?.destroy();
  }, []);

  return (
    <section ref={sectionRef} aria-labelledby="problem-heading" className="relative z-10 bg-[#141414] text-[#F7F4EF]">
      {/* pixel transition over the bottom of the hero */}
      {!prefersReduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 grid -translate-y-full"
          style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)` }}
        >
          {Array.from({ length: COLS * ROWS }, (_, i) => (
            <PixelTile key={i} index={i} progress={enter} />
          ))}
        </div>
      )}

      <div className="relative overflow-hidden">
        <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />

        <div className="relative mx-auto flex min-h-svh max-w-[1320px] flex-col px-5 pb-14 pt-28 sm:px-8 lg:pt-36">
          <div className="mx-auto max-w-[900px] text-center">
            <p className="mb-4 text-[13px] font-medium tracking-[-0.01em] text-[#F7F4EF]/75">
              <span className="mr-2.5 text-[#C94B62]">03</span>
              Toepassingen werkend krijgen.
            </p>
            <Eyebrow dark>{PROBLEM_SECTION.eyebrow}</Eyebrow>
            <h2 id="problem-heading" className="mt-6 text-[clamp(34px,4.8vw,72px)] font-normal leading-[1.04] tracking-[-0.035em]">
              <LineReveal as="span" className="block">
                <span className="inline-flex items-center gap-[0.25em]">
                  <Asterisk className="h-[0.7em] w-[0.7em] text-[#C94B62]" />
                  {PROBLEM_SECTION.title}
                </span>
              </LineReveal>
              <LineReveal as="span" delay={0.12} className="block text-[#C94B62]">
                {PROBLEM_SECTION.titleAccent}
              </LineReveal>
            </h2>
            <p className="mx-auto mt-7 max-w-[520px] text-[15px] leading-relaxed text-[#F7F4EF]/65 sm:text-base">
              {PROBLEM_SECTION.intro}
            </p>
          </div>

          <StaggerContainer className="mt-auto grid grid-cols-1 gap-px pt-20 md:grid-cols-3">
            {PROBLEM_SECTION.points.map((point, i) => (
              <StaggerItem key={point.number}>
                <article className="h-full border-t border-[#F7F4EF]/15 bg-[#141414]/70 py-7 backdrop-blur-[2px] md:pr-8">
                  <div className="flex items-center gap-3 text-[13px] text-[#F7F4EF]/50">
                    <PillarShape kind={PILLAR_KINDS[i]} colour={PILLAR_COLOURS[i]} className="h-3 w-3" />
                    {point.number}
                  </div>
                  <h3 className="mt-4 text-[22px] font-normal leading-snug tracking-[-0.02em]">{point.title}</h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-[#F7F4EF]/60">{point.description}</p>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
