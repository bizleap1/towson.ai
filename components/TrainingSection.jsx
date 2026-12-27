"use client";

/**
 * Trainings as big editorial rows: uppercase title, duration and price chips, outcomes with
 * small tile bullets, pill button to sign up.
 */

import { TRAINING_SECTION } from "@/data/towsonData";
import { Eyebrow, PillButton, PillarShape, AMBER } from "./DesignMarks";
import { LineReveal, StaggerContainer, StaggerItem } from "./MotionPrimitives";

export default function TrainingSection({ onOpenContact }) {
  return (
    <section id="trainingen" aria-labelledby="training-heading" className="bg-[#F7F4EF] py-24 text-[#171717] sm:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <Eyebrow>{TRAINING_SECTION.eyebrow}</Eyebrow>
            <h2 id="training-heading" className="mt-5 text-[clamp(34px,4.4vw,64px)] font-normal leading-[1.04] tracking-[-0.035em]">
              <LineReveal as="span">{TRAINING_SECTION.title}</LineReveal>
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-[#171717]/65 lg:col-span-5 lg:col-start-8">{TRAINING_SECTION.intro}</p>
        </div>

        <StaggerContainer className="mt-14 border-t border-[#171717]/12">
          {TRAINING_SECTION.trainings.map((training, i) => (
            <StaggerItem key={training.id}>
              <article className="group grid grid-cols-1 gap-6 border-b border-[#171717]/12 py-10 transition-colors duration-300 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-5">
                  <span className="text-[13px] text-[#171717]/40">0{i + 1}</span>
                  <h3 className="mt-2 text-[clamp(24px,2.4vw,34px)] font-normal uppercase leading-[1.02] tracking-[-0.03em] transition-colors group-hover:text-[#C94B62]">
                    {training.title}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2 text-[12px]">
                    <span className="rounded-full bg-[#171717] px-3 py-1 text-[#F7F4EF]">{training.duration}</span>
                    <span className="rounded-full border border-[#171717]/15 px-3 py-1 text-[#171717]/70">{training.price}</span>
                  </div>
                  <p className="mt-4 max-w-[440px] text-[14px] leading-relaxed text-[#171717]/60">{training.summary}</p>
                </div>

                <ul className="space-y-3 lg:col-span-4 lg:pt-7">
                  {training.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-3 text-[14px] leading-relaxed text-[#171717]/80">
                      <PillarShape kind="tile" colour={AMBER} className="mt-1 h-3 w-3 shrink-0" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col items-start gap-4 lg:col-span-3 lg:items-end lg:pt-7">
                  <PillButton variant="ink" onClick={() => onOpenContact(`Training: ${training.title}`)} className="!text-[14px]">
                    Inschrijven of incompany
                  </PillButton>
                  <a
                    href={training.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[13px] text-[#171717]/60 transition-colors hover:text-[#C94B62]"
                  >
                    Meer details op towson.ai
                  </a>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
