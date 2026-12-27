"use client";

/**
 * Team as clean portrait cards: greyscale photos that turn to colour on hover, big uppercase names,
 * a small shape marker per person.
 */

import { TEAM_SECTION } from "@/data/towsonData";
import { Eyebrow, PillarShape, PILLAR_COLOURS, PILLAR_KINDS } from "./DesignMarks";
import { LineReveal, StaggerContainer, StaggerItem, ImageClipReveal } from "./MotionPrimitives";

export default function TeamSection({ onOpenContact }) {
  return (
    <section id="onze-mensen" aria-labelledby="team-heading" className="bg-[#F7F4EF] py-24 text-[#171717] sm:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <Eyebrow>{TEAM_SECTION.eyebrow}</Eyebrow>
            <h2 id="team-heading" className="mt-5 text-[clamp(34px,4.4vw,64px)] font-normal leading-[1.04] tracking-[-0.035em]">
              <LineReveal as="span">{TEAM_SECTION.title}</LineReveal>
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-[#171717]/65 lg:col-span-5 lg:col-start-8">{TEAM_SECTION.intro}</p>
        </div>

        <StaggerContainer className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-5">
          {TEAM_SECTION.members.map((member, idx) => (
            <StaggerItem key={member.id}>
              <article className="group flex h-full flex-col">
                <ImageClipReveal delay={idx * 0.05}>
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EDEAE5]">
                    <img
                      src={member.image}
                      alt={`Portret van ${member.name}, ${member.role} bij Towson.AI`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top grayscale transition-[filter,transform] duration-700 group-hover:scale-[1.04] group-hover:grayscale-0"
                    />
                    <span className="absolute left-3 top-3">
                      <PillarShape kind={PILLAR_KINDS[idx % 3]} colour={PILLAR_COLOURS[idx % 3]} className="h-4 w-4" />
                    </span>
                  </div>
                </ImageClipReveal>
                <h3 className="mt-4 text-[24px] font-normal uppercase leading-none tracking-[-0.03em]">{member.name}</h3>
                <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#C94B62] hyphens-auto [overflow-wrap:break-word] sm:text-[12px] sm:tracking-[0.1em]">{member.role}</p>
                <p className="mt-2 flex-1 text-[14px] leading-relaxed text-[#171717]/60">{member.description}</p>
                <button
                  type="button"
                  onClick={() => onOpenContact(member.name)}
                  aria-label={member.cta}
                  className="mt-4 inline-flex w-fit cursor-pointer items-center gap-2 border-b border-[#171717]/30 pb-1 text-[14px] font-medium transition-colors hover:border-[#C94B62] hover:text-[#C94B62]"
                >
                  Neem contact op
                </button>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
