"use client";

/** Reference opening screen, mirrored: morphing shapes on the left, text on the right. */

import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, useMotionValueEvent } from "framer-motion";
import { createShapeStory } from "./shapeStory";
import { Asterisk, ArrowLink } from "./DesignMarks";
import { SHAPE_INTRO } from "@/data/towsonData";

// finishes a little before the pin ends, so the ring has left before the dark screen starts
const videoTime = (p) => 2.6 + Math.min(1, p / 0.92) * 3.4;
const SPRING = { stiffness: 90, damping: 26, mass: 0.4, restDelta: 0.0001 };

export default function ShapeIntroSection() {
  const svgRef = useRef(null);
  const sectionRef = useRef(null);
  const engineRef = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress: enterRaw } = useScroll({ target: sectionRef, offset: ["start bottom", "start 35%"] }); // text starts appearing as soon as the section enters the screen
  const { scrollYProgress: pinRaw } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const enter = useSpring(enterRaw, SPRING);
  const pin = useSpring(pinRaw, SPRING);
  // scroll position -> moment in the reference video
  useMotionValueEvent(pin, "change", (p) => !still && engineRef.current?.renderAt(videoTime(p)));

  // each text item fades and slides in over its own slice of the scroll
  const useItem = (from) => {
    const opacity = useTransform(enter, (v) => Math.min(1, Math.max(0, (v - from) / 0.3)));
    const x = useTransform(enter, [from, from + 0.3], [48, 0]);
    return still ? undefined : { opacity, x };
  };
  const mark = useItem(0.1), title = useItem(0.25), tag = useItem(0.4), text = useItem(0.55), link = useItem(0.7);

  useEffect(() => {
    const story = createShapeStory(svgRef.current);
    engineRef.current = story;
    story.renderAt(still ? 4.6 : videoTime(pin.get()));
    return () => story.destroy();
  }, [pin, still]);

  return (
    <section ref={sectionRef} aria-labelledby="intro-heading" className={`relative z-[1] -mt-px bg-[#FBEFF1] text-[#171717] ${still ? "" : "h-[340vh]"}`}>
      <div className={still ? "" : "sticky top-0 h-svh overflow-hidden"}>
        <div className="mx-auto grid h-full min-h-svh max-w-[1320px] grid-cols-1 content-start items-center gap-6 px-5 py-20 max-lg:gap-4 max-lg:pt-20 max-lg:pb-4 lg:content-center lg:gap-12 sm:px-8 lg:grid-cols-2">
          <div className="order-2 mx-auto aspect-square w-[min(85%,34svh)] max-w-[600px] lg:w-[min(96%,72svh)] lg:order-1">
            <svg ref={svgRef} aria-hidden="true" className="h-full w-full" />
          </div>

          <div className="order-1 lg:order-2 lg:pl-10">
            <motion.div style={mark}><Asterisk className="h-10 w-10" /></motion.div>
            <motion.p style={tag} className="mt-4 max-w-[500px] text-right text-[11px] font-semibold uppercase tracking-[0.16em] text-[#171717]/55">{SHAPE_INTRO.tag}</motion.p>
            <motion.h2 style={title} id="intro-heading" className="mt-2 text-[clamp(40px,5.4vw,82px)] font-normal leading-[1.02] tracking-[-0.04em]">
              <span className="block">
                {SHAPE_INTRO.first} <span aria-hidden="true" className="mx-1 inline-block h-[0.24em] w-[0.24em] rounded-full bg-[#C94B62] align-middle" /> {SHAPE_INTRO.second}
              </span>
              <span className="block">{SHAPE_INTRO.third}</span>
            </motion.h2>
            <motion.p style={text} className="mt-4 lg:mt-8 max-w-[420px] text-[15px] leading-relaxed text-[#171717]/65">{SHAPE_INTRO.text}</motion.p>
            <motion.div style={link} className="mt-4 flex max-w-[500px] justify-end">
              <ArrowLink href={SHAPE_INTRO.ctaHref}>{SHAPE_INTRO.cta}</ArrowLink>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}