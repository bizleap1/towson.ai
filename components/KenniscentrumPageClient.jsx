"use client";

/**
 * /kenniscentrum (same URL as the live site).
 *   1. Opening: eyebrow, heading, intro.
 *   2. Praktische handvatten: the live site's /docs/ items as clean rows, grouped like on the live page.
 *   3. Blogs en inzichten: the four live posts as cards with brand covers (no stock photos), link to /blogs.
 *   4. Closing CTA to /contact.
 */

import { motion, useReducedMotion } from "framer-motion";
import { KNOWLEDGE_SECTION, KNOWLEDGE_HUB, ABOUT_PAGE } from "@/data/towsonData";
import SubPageClient from "./SubPageClient";
import { Eyebrow, Asterisk, PillButton } from "./DesignMarks";
import { LineReveal } from "./MotionPrimitives";
import { PostCard, DocRow } from "./KnowledgeBits";

const EASE = [0.22, 1, 0.36, 1];

export default function KenniscentrumPageClient() {
  const still = useReducedMotion();
  const fade = (delay) => (still ? {} : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, ease: EASE, delay } });

  return (
    <SubPageClient>
      {(goToContact) => (
        <>
          <section aria-labelledby="kc-heading" className="bg-[#FBEFF1] pb-12 pt-8 text-[#171717] sm:pt-12">
            <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
              <motion.div {...fade(0)}>
                <Eyebrow>{KNOWLEDGE_SECTION.eyebrow}</Eyebrow>
              </motion.div>
              <h1 id="kc-heading" className="mt-5 max-w-[820px] text-[clamp(36px,4.6vw,72px)] font-medium leading-[1.03] tracking-[-0.035em]">
                <LineReveal as="span">{KNOWLEDGE_SECTION.title}</LineReveal>
              </h1>
              <motion.p {...fade(0.35)} className="mt-6 max-w-[560px] text-[18px] leading-relaxed text-[#171717]/70">
                {KNOWLEDGE_SECTION.intro}
              </motion.p>
            </div>
          </section>

          <section aria-labelledby="kc-docs" className="bg-[#FBEFF1] pb-16 text-[#171717] lg:pb-24">
            <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
              <div className="flex items-center gap-3 pb-4">
                <Asterisk className="h-5 w-5 text-[#C94B62]" />
                <h2 id="kc-docs" className="text-[clamp(24px,2.2vw,32px)] font-normal tracking-[-0.025em]">{KNOWLEDGE_HUB.docsTitle}</h2>
              </div>
              <div className="border-b border-[#171717]/10">
                {KNOWLEDGE_HUB.docGroups.flatMap((g) => g.items.map((d) => <DocRow key={d.slug} doc={d} group={g.title} />))}
              </div>
            </div>
          </section>

          <section aria-labelledby="kc-blogs" className="bg-[#F5E1E6] py-16 text-[#171717] lg:py-24">
            <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Asterisk className="h-5 w-5 text-[#C94B62]" />
                  <h2 id="kc-blogs" className="text-[clamp(24px,2.2vw,32px)] font-normal tracking-[-0.025em]">{KNOWLEDGE_HUB.blogsTitle}</h2>
                </div>
                <a href="/blogs" className="border-b border-[#171717]/30 pb-0.5 text-[14px] font-medium transition-colors hover:border-[#C94B62] hover:text-[#C94B62]">
                  Alle blogs
                </a>
              </div>
              <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {KNOWLEDGE_HUB.posts.map((p, i) => (
                  <PostCard key={p.slug} post={p} index={i} />
                ))}
              </div>
            </div>
          </section>

          <section aria-labelledby="kc-cta" className="relative overflow-hidden bg-[#141414] py-20 text-center text-[#F7F4EF] sm:py-24">
            <div aria-hidden="true" className="halftone pointer-events-none absolute -left-20 -top-20 h-[460px] w-[460px] opacity-70" />
            <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
              <h2 id="kc-cta" className="mx-auto max-w-[900px] text-[clamp(32px,4.2vw,60px)] font-normal leading-[1.05] tracking-[-0.035em]">
                <LineReveal as="span">{ABOUT_PAGE.ctaTitle}</LineReveal>
              </h2>
              <p className="mx-auto mt-5 max-w-[520px] text-[16px] leading-relaxed text-[#F7F4EF]/65">{ABOUT_PAGE.ctaText}</p>
              <div className="mt-8">
                <PillButton onClick={() => goToContact("algemeen")}>{ABOUT_PAGE.ctaButton}</PillButton>
              </div>
            </div>
          </section>
        </>
      )}
    </SubPageClient>
  );
}
