"use client";

/**
 * Three questions as three tall cards. Each card carries one flat shape on a dot grid;
 * on hover the card turns dark and the shape grows, like the reference's playful shape language.
 */

import { THREE_QUESTIONS } from "@/data/towsonData";
import { Asterisk, Eyebrow, PillarShape, DotMatrix, AMBER, BLUE, ROSE } from "./DesignMarks";
import { LineReveal, StaggerContainer, StaggerItem } from "./MotionPrimitives";

// Kan het? = architectuur (tile), Mag het? = besturing (diamond), Willen we het? = cultuur (circle)
const LOOK = {
  "kan-het": { kind: "tile", colour: AMBER },
  "mag-het": { kind: "diamond", colour: BLUE },
  "willen-we-het": { kind: "circle", colour: ROSE },
};

export default function ThreeQuestionsSection() {
  return (
    <section id="drie-vragen" aria-labelledby="three-questions-heading" className="bg-[#F7F4EF] py-24 text-[#171717] sm:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow>{THREE_QUESTIONS.eyebrow}</Eyebrow>
            <h2 id="three-questions-heading" className="mt-5 text-[clamp(34px,4.4vw,64px)] font-normal leading-[1.04] tracking-[-0.035em]">
              <LineReveal as="span">{THREE_QUESTIONS.title}</LineReveal>
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-[#171717]/65 lg:col-span-4 lg:col-start-9">{THREE_QUESTIONS.closingNote}</p>
        </div>

        <StaggerContainer className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3">
          {THREE_QUESTIONS.items.map((item) => {
            const look = LOOK[item.id] || LOOK["kan-het"];
            return (
              <StaggerItem key={item.id}>
                <article className="group relative flex h-full min-h-[440px] flex-col overflow-hidden bg-[#EDEAE5] p-7 transition-colors duration-500 hover:bg-[#141414] sm:p-8">
                  <div className="flex items-center justify-between text-[12px] font-semibold uppercase tracking-[0.14em] text-[#171717]/55 transition-colors duration-500 group-hover:text-[#F7F4EF]/55">
                    <span>{item.index}</span>
                    <span>{item.pillar}</span>
                  </div>

                  {/* shape on a dot grid */}
                  <div className="relative my-8 flex flex-1 items-center justify-center">
                    <DotMatrix className="absolute inset-x-6 inset-y-2 text-[#171717]/15 transition-colors duration-500 group-hover:text-[#F7F4EF]/15" />
                    <span className="relative transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-[20deg] group-hover:scale-125">
                      <PillarShape kind={look.kind} colour={look.colour} className="h-24 w-24 sm:h-28 sm:w-28" />
                    </span>
                  </div>

                  <h3 className="text-[clamp(30px,3vw,44px)] font-normal uppercase leading-none tracking-[-0.035em] transition-colors duration-500 group-hover:text-[#F7F4EF]">
                    {item.question}
                  </h3>
                  <p className="mt-3 text-[14px] font-medium text-[#171717]/80 transition-colors duration-500 group-hover:text-[#F7F4EF]/85">{item.summary}</p>
                  <p className="mt-3 text-[14px] leading-relaxed text-[#171717]/60 transition-colors duration-500 group-hover:text-[#F7F4EF]/60">
                    {item.explanation}
                  </p>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <p className="mt-10 inline-flex items-center gap-3 text-[14px] text-[#171717]/60">
          <Asterisk className="h-4 w-4 text-[#C94B62]" />
          Besturing · Architectuur · Cultuur
        </p>
      </div>
    </section>
  );
}
