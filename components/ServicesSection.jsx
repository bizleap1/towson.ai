"use client";

/**
 * Reference 0:15–0:23 "Explore Use Cases", rebuilt with Towson's four services.
 *
 * What the reference does, frame by frame:
 *   - hard cut to a light screen; the title fades in from grey to black, then the uppercase intro, then the link
 *   - the left grey card appears, then its image, then its big title, then the vertical side label
 *   - the right card follows a beat later: its big title fades in first, then text, image and label
 *   - while you scroll (section is pinned), the LEFT card changes first (01 -> 03), then the RIGHT card (02 -> 04);
 *     the old content fades out and the new content fades back in piece by piece (opacity only, no sliding)
 * Mobile has no pin, so all four cards are stacked.
 */

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView, useReducedMotion, useScroll, useMotionValueEvent } from "framer-motion";
import { SERVICES_SECTION } from "@/data/towsonData";
import { ArrowLink, DotMatrix } from "./DesignMarks";
import ServiceVisual from "./ServiceVisual";

const BIG = "text-[clamp(26px,2.4vw,38px)] font-normal leading-[1.02] tracking-[-0.03em]";
const SIDE = "rotate-180 text-[12px] font-semibold uppercase leading-tight tracking-[0.02em] [writing-mode:vertical-rl] sm:text-[13px]";
const TEXT = "text-[14px] leading-relaxed text-[#171717]/75";

// content inside a card shows up piece by piece, and leaves all at once
const group = {
  hidden: { opacity: 0, transition: { duration: 0.18 } },
  show: (delay = 0) => ({ opacity: 1, transition: { delayChildren: delay, staggerChildren: 0.08 } }),
};
const piece = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};


/*
 * Three card looks, like the reference (left card 01/03, right card 02 "grid" and 04 "image").
 * Rules so they still feel like one set:
 *   - every card shows its number, title and full description (text never gets squeezed: the visual shrinks instead)
 *   - every visual sits on the same white panel with the same small dot accent on its corner
 *   - no dot-field backgrounds anywhere
 */
function Visual({ item, corner = "tr" }) {
  const pos = corner === "tr" ? "-right-4 -top-4" : "-left-4 -top-4";
  return (
    <div className="relative h-full w-full">
      <DotMatrix className={`pointer-events-none absolute ${pos} h-10 w-16 text-[#171717]`} />
      <ServiceVisual number={item.number} className="relative h-full w-full" />
    </div>
  );
}

const NUM = "text-[13px] font-semibold tracking-[0.08em] text-[#C94B62]";

/** Left card (reference "Banking"): visual on top, text under it, big title at the bottom, side label right. */
function CardLeft({ item }) {
  return (
    <div className="flex h-full gap-4 p-6 sm:p-8">
      <div className="flex min-w-0 flex-1 flex-col">
        <motion.span variants={piece} className={NUM}>{item.number}</motion.span>
        <motion.div variants={piece} className="mt-4 min-h-[120px] w-[88%] flex-1">
          <Visual item={item} />
        </motion.div>
        <motion.p variants={piece} className={`mt-4 max-w-[380px] ${TEXT}`}>{item.description}</motion.p>
        <motion.h3 variants={piece} className={`mt-3 ${BIG}`}>{item.title}</motion.h3>
      </div>
      <motion.span variants={piece} className={`self-end ${SIDE}`}>{item.side}</motion.span>
    </div>
  );
}

/** Right card "grid" (reference "Healthcare"): title + text on top, side label left, visual right. */
function CardGrid({ item }) {
  return (
    <div className="flex h-full flex-col p-6 sm:p-8">
      <motion.span variants={piece} className={NUM}>{item.number}</motion.span>
      <motion.h3 variants={piece} className={`mt-2 ${BIG}`}>{item.title}</motion.h3>
      <motion.p variants={piece} className={`mt-3 max-w-[420px] ${TEXT}`}>{item.description}</motion.p>
      <div className="mt-5 flex min-h-0 flex-1 items-stretch gap-6">
        <motion.span variants={piece} className={`self-end ${SIDE}`}>{item.side}</motion.span>
        <motion.div variants={piece} className="ml-auto min-h-[120px] w-[72%]">
          <Visual item={item} />
        </motion.div>
      </div>
    </div>
  );
}

/** Right card "image" (reference "Media"): title + text on top, visual left, side label right. */
function CardImage({ item }) {
  return (
    <div className="flex h-full flex-col p-6 sm:p-8">
      <motion.span variants={piece} className={NUM}>{item.number}</motion.span>
      <motion.h3 variants={piece} className={`mt-2 ${BIG}`}>{item.title}</motion.h3>
      <motion.p variants={piece} className={`mt-3 max-w-[420px] ${TEXT}`}>{item.description}</motion.p>
      <div className="mt-5 flex min-h-0 flex-1 items-stretch gap-6">
        <motion.div variants={piece} className="min-h-[120px] w-[72%]">
          <Visual item={item} corner="tl" />
        </motion.div>
        <motion.span variants={piece} className={`ml-auto self-end ${SIDE}`}>{item.side}</motion.span>
      </div>
    </div>
  );
}

function CardBody({ item, slot }) {
  if (slot === 0) return <CardLeft item={item} />;
  return item.layout === "image" ? <CardImage item={item} /> : <CardGrid item={item} />;
}

/** One grey card. Its content swaps with a fade when `item` changes. */
function Card({ item, slot, visible, firstDelay, still }) {
  // the long staggered delay is only for the very first entrance; swaps start almost at once
  const shown = useRef(false);
  const delay = shown.current ? 0.05 : firstDelay + 0.2;
  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(() => (shown.current = true), (firstDelay + 1) * 1000); // after the first entrance has played
    return () => clearTimeout(t);
  }, [visible, firstDelay]);
  return (
    <motion.div
      initial={still ? false : { opacity: 0 }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.5, delay: still ? 0 : firstDelay }}
      className="relative h-[min(480px,58svh)] min-h-[380px] overflow-hidden bg-[#F5E1E6]"
    >
      <AnimatePresence mode="wait" initial={false}>
        {visible && (
          <motion.div
            key={item.number}
            className="h-full"
            variants={still ? undefined : group}
            custom={delay}
            initial="hidden"
            animate="show"
            exit="hidden"
          >
            <CardBody item={item} slot={slot} />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function Header({ inView, still }) {
  const fade = () => ({}); // header always visible (no grey start), so the section never looks empty
  return (
    <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12 lg:gap-6">
      <motion.h2 {...fade(0)} id="services-heading" className="text-[clamp(30px,3.4vw,52px)] font-normal leading-[1.04] tracking-[-0.035em] lg:col-span-6">
        {SERVICES_SECTION.title}
      </motion.h2>
      <motion.p {...fade(0.2)} className="max-w-[340px] text-[12px] uppercase leading-relaxed text-[#171717]/70 lg:col-span-3 lg:pt-2">
        {SERVICES_SECTION.intro}
      </motion.p>
      <motion.div {...fade(0.35)} className="lg:col-span-3 lg:pt-2 lg:text-right">
        <ArrowLink href="#onze-aanpak">{SERVICES_SECTION.link}</ArrowLink>
      </motion.div>
    </div>
  );
}

export default function ServicesSection({ onOpenContact }) {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const still = useReducedMotion();
  const items = SERVICES_SECTION.items;
  const inView = useInView(stageRef, { once: true, amount: 0.35 });
  const [tick, setTick] = useState(0);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => setTick(Math.min(2, Math.floor(p * 3))));

  // tick 0: 01 | 02, tick 1: 03 | 02 (left changes first), tick 2: 03 | 04 (then the right one)
  const left = items[tick >= 1 ? 2 : 0];
  const right = items[tick >= 2 ? 3 : 1];
  const show = still || inView;

  return (
    <section ref={sectionRef} id="wat-we-doen" aria-labelledby="services-heading" className="bg-[#FBEFF1] py-16 text-[#171717] lg:h-[300vh] lg:py-0">
      {/* Desktop: pinned, two cards that change in turns */}
      <div ref={stageRef} className="mx-auto hidden max-w-[1320px] px-8 lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:pt-20 lg:pb-6">
        <Header inView={show} still={still} />
        <div className="mt-8 grid grid-cols-2 gap-4">
          <Card item={left} slot={0} visible={show} firstDelay={0.45} still={still} />
          <Card item={right} slot={1} visible={show} firstDelay={1.1} still={still} />
        </div>
      </div>

      {/* Mobile and tablet: no pin, all four cards stacked */}
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:hidden">
        <Header inView still />
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {items.map((item, i) => (
            <motion.div
              key={item.number}
              initial={still ? false : "hidden"}
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={still ? undefined : group}
              custom={0}
              className="min-h-[460px] bg-[#F5E1E6]"
            >
              <CardBody item={item} slot={i % 2 === 0 ? 0 : 1} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}