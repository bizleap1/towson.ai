"use client";

/**
 * /trainingen — overview of the four trainings. Each card opens the training's own page,
 * which keeps its old towson.ai URL (good for Google).
 */

import { motion, useReducedMotion } from "framer-motion";
import SubPageClient from "./SubPageClient";
import { Eyebrow, PillButton, PillarShape, PILLAR_KINDS, PILLAR_COLOURS } from "./DesignMarks";
import { LineReveal } from "./MotionPrimitives";
import { TRAININGS, TRAININGS_PAGE, trainingHref, shortPrice, duration } from "@/data/trainingsData";

const EASE = [0.22, 1, 0.36, 1];

export default function TrainingenPageClient() {
  const still = useReducedMotion();
  return (
    <SubPageClient>
      {(goToContact) => (
        <>
          <section className="mx-auto max-w-[1320px] px-5 pb-12 pt-16 sm:px-8 md:pt-24">
            <Eyebrow>{TRAININGS_PAGE.eyebrow}</Eyebrow>
            <h1 className="mt-5 max-w-[980px] text-[clamp(38px,5.4vw,80px)] font-normal leading-[1.02] tracking-[-0.04em]">
              <LineReveal as="span">{TRAININGS_PAGE.title}</LineReveal>
            </h1>
            <p className="mt-6 max-w-[620px] text-[16px] leading-relaxed text-[#171717]/65">{TRAININGS_PAGE.intro}</p>
          </section>

          <section aria-label="Alle trainingen" className="mx-auto max-w-[1320px] px-5 pb-20 sm:px-8">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
              {TRAININGS.map((t, i) => (
                <motion.a
                  key={t.slug}
                  href={trainingHref(t)}
                  initial={still ? false : { opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, delay: (i % 2) * 0.1, ease: EASE }}
                  className="group relative flex min-h-[300px] flex-col overflow-hidden bg-white/60 p-7 transition-colors duration-500 hover:bg-[#171717] hover:text-[#F7F4EF] sm:p-9"
                >
                  <div className="flex items-start justify-between gap-6">
                    <span className="text-[13px] font-semibold tracking-[0.12em] text-[#C94B62]">0{i + 1}</span>
                    <span className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-[135deg] group-hover:scale-125">
                      <PillarShape kind={PILLAR_KINDS[i % 3]} colour={PILLAR_COLOURS[i % 3]} className="h-7 w-7" />
                    </span>
                  </div>
                  <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.14em] opacity-55">{t.kind}</p>
                  <h2 className="mt-2 text-[clamp(26px,2.6vw,38px)] font-normal leading-[1.06] tracking-[-0.03em]">{t.title}</h2>
                  <p className="mt-3 max-w-[460px] text-[15px] leading-relaxed opacity-65">{t.card}</p>
                  <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-8">
                    <p className="text-[14px]">
                      <span className="font-medium">{duration(t)}</span>
                      <span className="mx-2 opacity-35">·</span>
                      <span className="opacity-75">{shortPrice(t)} per deelnemer</span>
                    </p>
                    <span className="border-b border-current pb-0.5 text-[14px] font-medium transition-colors group-hover:text-[#C94B62]">
                      Bekijk training
                    </span>
                  </div>
                </motion.a>
              ))}
            </div>
          </section>

          <section className="bg-[#171717] text-[#F7F4EF]">
            <div className="mx-auto flex max-w-[1320px] flex-col gap-8 px-5 py-16 sm:px-8 md:flex-row md:items-end md:justify-between md:py-20">
              <div>
                <h2 className="max-w-[720px] text-[clamp(30px,3.6vw,52px)] font-normal leading-[1.05] tracking-[-0.035em]">
                  {TRAININGS_PAGE.closing.title}
                </h2>
                <p className="mt-4 max-w-[520px] text-[15px] leading-relaxed text-[#F7F4EF]/65">{TRAININGS_PAGE.closing.text}</p>
              </div>
              <PillButton onClick={() => goToContact("algemeen")}>Contact</PillButton>
            </div>
          </section>
        </>
      )}
    </SubPageClient>
  );
}
