"use client";

/**
 * Closing call to action, modelled on the reference's dark "LETS ✳ WORK TOGETHER":
 * rose halftone dots in the corner, big uppercase title with the asterisk, details on the right.
 */

import { FINAL_CTA, FOOTER_DATA } from "@/data/towsonData";
import { Asterisk, PillButton, ArrowLink } from "./DesignMarks";
import { LineReveal } from "./MotionPrimitives";

const linkedIn = FOOTER_DATA.columns.flatMap((c) => c.links).find((l) => l.label === "LinkedIn");

export default function FinalCtaSection({ onOpenContact }) {
  return (
    <section aria-labelledby="final-cta-heading" className="relative overflow-hidden bg-[#141414] py-24 text-[#F7F4EF] sm:py-32">
      <div aria-hidden="true" className="halftone pointer-events-none absolute left-0 top-0 h-[520px] w-[620px] opacity-80" />

      <div className="relative mx-auto grid max-w-[1320px] grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:items-end">
        <h2 id="final-cta-heading" className="text-[clamp(40px,6vw,96px)] font-normal uppercase leading-[0.98] tracking-[-0.04em] lg:col-span-7">
          <span className="sr-only">{FINAL_CTA.title}</span>
          <span aria-hidden="true">
            <LineReveal as="span" className="block">
              <span className="inline-flex items-center gap-[0.18em]">
                Klaar om AI <Asterisk className="h-[0.62em] w-[0.62em] text-[#C94B62]" />
              </span>
            </LineReveal>
            <LineReveal as="span" delay={0.08} className="block">
              met een mens
            </LineReveal>
            <LineReveal as="span" delay={0.16} className="block text-[#C94B62]">
              te bespreken?
            </LineReveal>
          </span>
        </h2>

        <div className="lg:col-span-5">
          <p className="max-w-[440px] text-[16px] leading-relaxed text-[#F7F4EF]/70">{FINAL_CTA.subtitle}</p>

          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#F7F4EF]/15 pt-8 text-[14px]">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#F7F4EF]/45">Kennismaken</p>
              <p className="mt-2 text-[#F7F4EF]/80">Een concrete vraag is genoeg om te beginnen.</p>
            </div>
            {linkedIn && (
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#F7F4EF]/45">Volg ons</p>
                <div className="mt-2">
                  <ArrowLink href={linkedIn.href} external dark className="!text-[14px]">
                    LinkedIn
                  </ArrowLink>
                </div>
              </div>
            )}
          </div>

          <div className="mt-10">
            <PillButton onClick={() => onOpenContact("algemeen")}>{FINAL_CTA.ctaLabel}</PillButton>
          </div>
        </div>
      </div>
    </section>
  );
}
