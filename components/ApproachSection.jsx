"use client";

/**
 * Onze aanpak: five expanding panels (deliberately different from the pinned scroll sections above).
 *   Desktop: five tall panels side by side. The open one is wide and shows a big number, its shape
 *            (animated), title and description; the others are narrow strips with number + vertical title.
 *            Hover or click opens a panel; when nobody touches it, it moves to the next step every 4 s,
 *            with a thin rose bar at the top showing the time left.
 *   Mobile:  a stacked accordion: tap a step to open it, the same auto-advance applies until the user taps.
 * No pinning: the section scrolls past normally.
 */

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView, useReducedMotion } from "framer-motion";
import { APPROACH_SECTION } from "@/data/towsonData";
import { Eyebrow, PillarShape, DotMatrix, PILLAR_COLOURS, PILLAR_KINDS } from "./DesignMarks";
import { LineReveal } from "./MotionPrimitives";

const EASE = [0.32, 0.72, 0, 1];
const STEP_MS = 4000;

/**
 * One small line illustration per step, showing what the step means (thin light lines, rose accent):
 *   01 Begrijpen        - a magnifier scanning a row of dots, one dot turns rose
 *   02 Kiezen           - three options, the rose one gets the check
 *   03 Beproeven        - a small loop with a dot running round it (trying, learning, adjusting)
 *   04 Beoordelen       - bars rising, one bar in rose, with a check line above
 *   05 Vervolg bepalen  - a path that splits: rose arrow goes on, grey line stops
 */
const L = "rgba(247,244,239,0.55)";
const R = "#C94B62";

function StepVisual({ index, still }) {
  const loop = (animate, duration = 2.4, delay = 0) =>
    still ? {} : { animate, transition: { duration, delay, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" } };
  const draw = (delay = 0) =>
    still ? {} : { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration: 0.9, delay, ease: EASE } };

  let content = null;
  if (index === 0) {
    content = (
      <>
        {[30, 60, 90, 120, 150].map((x, i) => (
          <circle key={x} cx={x} cy="90" r="5" fill={i === 2 ? R : "none"} stroke={i === 2 ? R : L} strokeWidth="1.5" />
        ))}
        <motion.g {...loop({ x: [-40, 40] }, 3)}>
          <circle cx="90" cy="70" r="26" fill="none" stroke={L} strokeWidth="1.5" />
          <line x1="109" y1="89" x2="128" y2="108" stroke={L} strokeWidth="2" strokeLinecap="round" />
        </motion.g>
      </>
    );
  } else if (index === 1) {
    content = (
      <>
        {[45, 90, 135].map((x, i) => (
          <rect key={x} x={x - 18} y="60" width="36" height="46" rx="4" fill="none" stroke={i === 1 ? R : L} strokeWidth="1.5" />
        ))}
        <motion.path d="M80 83 L88 91 L101 75" fill="none" stroke={R} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...draw(0.4)} />
      </>
    );
  } else if (index === 2) {
    content = (
      <>
        <path d="M60 85 C60 55, 120 55, 120 85 C120 115, 60 115, 60 85 Z" fill="none" stroke={L} strokeWidth="1.5" strokeDasharray="3 5" />
        <motion.circle
          r="6"
          fill={R}
          style={{ offsetPath: "path('M60 85 C60 55, 120 55, 120 85 C120 115, 60 115, 60 85 Z')" }}
          {...(still ? {} : { animate: { offsetDistance: ["0%", "100%"] }, transition: { duration: 3, repeat: Infinity, ease: "linear" } })}
        />
        <path d="M128 78 L136 85 L144 76" fill="none" stroke={L} strokeWidth="1.5" strokeLinecap="round" />
      </>
    );
  } else if (index === 3) {
    content = (
      <>
        <line x1="30" y1="120" x2="150" y2="120" stroke={L} strokeWidth="1.2" />
        {[[50, 40], [80, 62], [110, 52], [140, 30]].map(([x, h], i) => (
          <motion.rect
            key={x}
            x={x - 9}
            width="18"
            rx="2"
            fill={i === 1 ? R : "none"}
            stroke={i === 1 ? R : L}
            strokeWidth="1.5"
            initial={still ? false : { y: 120, height: 0 }}
            animate={{ y: 120 - h, height: h }}
            transition={{ duration: 0.8, delay: 0.3 + i * 0.12, ease: EASE }}
          />
        ))}
        <motion.path d="M70 40 L78 48 L92 32" fill="none" stroke={R} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...draw(0.9)} />
      </>
    );
  } else {
    content = (
      <>
        <line x1="25" y1="90" x2="85" y2="90" stroke={L} strokeWidth="1.5" />
        <circle cx="85" cy="90" r="5" fill={L} />
        <motion.path d="M85 90 C110 90, 120 60, 150 60" fill="none" stroke={R} strokeWidth="2" {...draw(0.3)} />
        <path d="M142 53 L151 60 L142 67" fill="none" stroke={R} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M85 90 C108 90, 115 115, 135 118" fill="none" stroke={L} strokeWidth="1.5" strokeDasharray="3 5" />
        <line x1="138" y1="112" x2="138" y2="124" stroke={L} strokeWidth="2" strokeLinecap="round" />
        <motion.circle cx="85" cy="90" r="10" fill="none" stroke={R} strokeWidth="1" {...loop({ r: [8, 14], opacity: [0.8, 0] }, 1.8)} />
      </>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="10 20 160 120" preserveAspectRatio="xMaxYMid meet" className="hidden h-full w-[44%] max-w-[320px] shrink-0 self-stretch lg:block">
      {content}
    </svg>
  );
}

export default function ApproachSection() {
  const ref = useRef(null);
  const still = useReducedMotion();
  const steps = APPROACH_SECTION.steps;
  const inView = useInView(ref, { amount: 0.4 });
  const [open, setOpen] = useState(0);
  const [paused, setPaused] = useState(false); // stops auto-advance once the visitor hovers or taps

  useEffect(() => {
    if (still || paused || !inView) return;
    const t = setTimeout(() => setOpen((i) => (i + 1) % steps.length), STEP_MS);
    return () => clearTimeout(t);
  }, [open, paused, inView, still, steps.length]);

  const choose = (i) => {
    setOpen(i);
    setPaused(true);
  };

  return (
    <section
      id="onze-aanpak"
      ref={ref}
      aria-labelledby="approach-heading"
      className="relative overflow-hidden bg-[#141414] py-20 text-[#F7F4EF] sm:py-24"
    >
      <DotMatrix className="pointer-events-none absolute right-0 top-0 h-56 w-72 text-[#F7F4EF]/10" />
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow dark>{APPROACH_SECTION.eyebrow}</Eyebrow>
            <h2 id="approach-heading" className="mt-5 text-[clamp(34px,4.4vw,64px)] font-normal leading-[1.02] tracking-[-0.035em]">
              <LineReveal as="span">{APPROACH_SECTION.title}</LineReveal>
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-[#F7F4EF]/60 lg:col-span-4 lg:col-start-9">{APPROACH_SECTION.subtitle}</p>
        </div>

        {/* Desktop: expanding panels */}
        <div
          className="mt-12 hidden h-[clamp(250px,30svh,290px)] gap-3 lg:flex"
          role="tablist"
          aria-label="Stappen van onze aanpak"
          onMouseLeave={() => setPaused(false)}
        >
          {steps.map((step, i) => {
            const isOpen = open === i;
            const pillar = i % 3;
            return (
              <motion.button
                key={step.number}
                type="button"
                role="tab"
                aria-selected={isOpen}
                aria-controls={`approach-panel-${i}`}
                onMouseEnter={() => choose(i)}
                onFocus={() => choose(i)}
                onClick={() => choose(i)}
                animate={{ flexGrow: isOpen ? 4.2 : 1 }}
                transition={{ duration: still ? 0 : 0.7, ease: EASE }}
                className={`relative flex min-w-0 basis-0 cursor-pointer flex-col overflow-hidden rounded-[4px] border p-6 text-left transition-colors duration-500 ${isOpen ? "border-[#F7F4EF]/15 bg-[#1D1D1D]" : "border-[#F7F4EF]/8 bg-[#171717] hover:bg-[#1A1A1A]"
                  }`}
              >
                {/* time-left bar while auto-advancing */}
                {isOpen && !paused && !still && (
                  <motion.span
                    key={`bar-${open}`}
                    aria-hidden="true"
                    className="absolute left-0 top-0 h-[2px] bg-[#C94B62]"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: STEP_MS / 1000, ease: "linear" }}
                  />
                )}

                <div className="flex items-center justify-between gap-3">
                  <span className={`text-[13px] font-semibold tracking-[0.08em] transition-colors duration-500 ${isOpen ? "text-[#C94B62]" : "text-[#F7F4EF]/45"}`}>
                    {step.number}
                  </span>
                  {!isOpen && <PillarShape kind={PILLAR_KINDS[pillar]} colour="#4A4A4A" className="h-5 w-5" />}
                </div>

                {/* closed: vertical title */}
                {!isOpen && (
                  <motion.span
                    initial={still ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3, delay: still ? 0 : 0.45 }}
                    className="mt-auto rotate-180 whitespace-nowrap text-[18px] tracking-[-0.02em] text-[#F7F4EF]/70 [writing-mode:vertical-rl]">
                    {step.title}
                  </motion.span>
                )}

                {/* open: big number, shape and text */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key={step.number}
                      id={`approach-panel-${i}`}
                      role="tabpanel"
                      className="relative mt-1 flex min-h-0 w-full flex-1 items-end justify-between gap-6"
                      initial={still ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, transition: { duration: 0 } }}
                      transition={{ duration: 0.45, ease: EASE, delay: still ? 0 : 0.6 }}
                    >
                      <div className="relative min-w-0 flex-1 pb-1">
                        <h3 className="relative text-[clamp(26px,2.4vw,36px)] font-normal tracking-[-0.03em]">{step.title}</h3>
                        <p className="relative mt-2 max-w-[340px] text-[15px] leading-relaxed text-[#F7F4EF]/65">{step.description}</p>
                      </div>
                      <StepVisual index={i} still={still} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}
        </div>

        {/* Mobile / tablet: accordion */}
        <ol className="mt-10 flex flex-col gap-2 lg:hidden">
          {steps.map((step, i) => {
            const isOpen = open === i;
            const pillar = i % 3;
            return (
              <li key={step.number} className={`overflow-hidden rounded-[4px] border transition-colors duration-500 ${isOpen ? "border-[#F7F4EF]/15 bg-[#1D1D1D]" : "border-[#F7F4EF]/8 bg-[#171717]"}`}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => choose(i)}
                  className="relative flex w-full cursor-pointer items-center gap-4 px-5 py-4 text-left"
                >
                  {isOpen && !paused && !still && (
                    <motion.span
                      key={`mbar-${open}`}
                      aria-hidden="true"
                      className="absolute left-0 top-0 h-[2px] bg-[#C94B62]"
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: STEP_MS / 1000, ease: "linear" }}
                    />
                  )}
                  <span className={`text-[13px] font-semibold tracking-[0.08em] ${isOpen ? "text-[#C94B62]" : "text-[#F7F4EF]/45"}`}>{step.number}</span>
                  <span className="flex-1 text-[19px] tracking-[-0.02em]">{step.title}</span>
                  <PillarShape kind={PILLAR_KINDS[pillar]} colour={isOpen ? PILLAR_COLOURS[pillar] : "#4A4A4A"} className="h-5 w-5" />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={still ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: EASE }}
                    >
                      <p className="px-5 pb-5 pl-[52px] text-[15px] leading-relaxed text-[#F7F4EF]/65">{step.description}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}