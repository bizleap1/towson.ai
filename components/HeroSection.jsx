"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { PillButton, ArrowLink } from "./DesignMarks";
import { HERO_CONTENT } from "@/data/towsonData";

const EASE = [0.22, 1, 0.36, 1];

// opening animation: each heading line rises out of a mask, the rest fades up after it
function RiseLine({ children, delay, still, className = "" }) {
  return (
    <span className={`block overflow-hidden pb-[0.08em] ${className}`}>
      <motion.span
        className="block"
        initial={still ? false : { y: "105%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1, ease: EASE, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function FadeUp({ children, delay, still, className = "", as = "div" }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={still ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </Tag>
  );
}

export default function HeroSection({ onOpenContact, children }) {
  const still = useReducedMotion();
  const desktopVideoRef = useRef(null);
  const mobileVideoRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      desktopVideoRef.current?.pause();
      mobileVideoRef.current?.pause();
    }
  }, []);

  return (
    <div id="home" className="-mt-18 overflow-x-clip">
      <section className="relative flex flex-col overflow-hidden lg:min-h-svh bg-[#FBEFF1] text-[#171717] lg:h-svh lg:min-h-[620px] lg:justify-center">
        {/* Desktop full-bleed fit-to-screen WebM background video */}
        <motion.video
          initial={still ? false : { opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.8, ease: EASE, delay: 0.1 }}
          ref={desktopVideoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover object-right lg:block"
        >
          <source src="/videos/towson-hero-desktop.webm" type="video/webm" />
          <source src="/videos/hero-video.mp4" type="video/mp4" />
        </motion.video>

        {/* Content: one block for every screen size (mobile = text on top, video below it) */}
        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 pt-24 sm:px-8 lg:px-8 lg:pt-20 lg:pb-8">
          <div className="max-w-[560px] text-left">
            <FadeUp as="p" delay={0.15} still={still} className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#171717]/65">
              {HERO_CONTENT.eyebrow}
            </FadeUp>

            <h1 className="mt-3 text-[clamp(30px,8vw,40px)] font-medium leading-[1.06] tracking-[-0.035em] text-[#171717] lg:mt-4 lg:text-[clamp(38px,3.6vw,54px)]">
              <RiseLine delay={0.3} still={still}>{HERO_CONTENT.title}</RiseLine>
              <RiseLine delay={0.45} still={still} className="text-[#C94B62]">{HERO_CONTENT.titleAccent}</RiseLine>
            </h1>

            <FadeUp as="p" delay={0.75} still={still} className="mt-4 max-w-[480px] text-[15px] leading-relaxed text-[#171717]/78 lg:mt-5 lg:text-[17px]">
              {HERO_CONTENT.lead}
            </FadeUp>

            <FadeUp as="p" delay={0.85} still={still} className="mt-3 max-w-[500px] text-[15px] leading-relaxed text-[#171717]/70 lg:mt-4 lg:text-[16px]">
              {HERO_CONTENT.lead2}
            </FadeUp>

            <FadeUp delay={1} still={still} className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4 lg:mt-8">
              <PillButton onClick={() => onOpenContact?.("algemeen")}>Boek een gesprek</PillButton>
              <ArrowLink href="#onze-aanpak" className="shrink-0 text-[14px] lg:text-[15px]">
                Bekijk onze aanpak
              </ArrowLink>
            </FadeUp>
          </div>
        </div>

        {/* Mobile and tablet: the desktop video, scaled up and aligned right so its right ~70% (ring + coin) fills the width.
            Original colours (no blend); a soft mask on all four edges melts its ivory into the pink. */}
        <motion.div
          initial={still ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.9 }}
          aria-hidden="true"
          className="relative mt-2 -mb-2 h-[80vw] max-h-[460px] w-full overflow-hidden lg:hidden"
        >
          <video
            ref={mobileVideoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="pointer-events-none absolute right-0 top-0 aspect-video h-full w-auto max-w-none"
          >
            <source src="/videos/towson-hero-desktop.webm" type="video/webm" />
            <source src="/videos/hero-video.mp4" type="video/mp4" />
          </video>
          {/* pink layers instead of a CSS mask (works in every browser): light tint + soft fades on all edges */}
          <div className="absolute inset-0 bg-[#FBEFF1]/20" />
          <div className="absolute inset-x-0 -top-px h-[28%] bg-gradient-to-b from-[#FBEFF1] to-transparent" />
          <div className="absolute inset-x-0 -bottom-px h-[34%] bg-gradient-to-t from-[#FBEFF1] from-15% to-transparent" />
          <div className="absolute inset-y-0 left-0 w-[12%] bg-gradient-to-r from-[#FBEFF1] to-transparent" />
          <div className="absolute inset-y-0 right-0 w-[8%] bg-gradient-to-l from-[#FBEFF1] to-transparent" />
        </motion.div>
      </section>

      {children}
    </div>
  );
}