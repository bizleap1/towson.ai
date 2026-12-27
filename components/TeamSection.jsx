"use client";

import { ArrowUpRight } from "lucide-react";
import { TEAM_SECTION } from "@/data/towsonData";
import {
  LineReveal,
  StaggerContainer,
  StaggerItem,
  ImageClipReveal,
} from "./MotionPrimitives";

export default function TeamSection({ onOpenContact }) {
  return (
    <section
      id="onze-mensen"
      aria-labelledby="team-heading"
      className="bg-[#F7F4EF] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C94B62]">
              {TEAM_SECTION.eyebrow}
            </p>
            <h2
              id="team-heading"
              className="mt-4 text-3xl font-bold tracking-[-0.02em] text-[#171717] sm:text-4xl lg:text-5xl lg:leading-[1.12]"
            >
              <LineReveal as="span">{TEAM_SECTION.title}</LineReveal>
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-base leading-relaxed text-[#171717]/78">
              {TEAM_SECTION.intro}
            </p>
          </div>
        </div>

        <StaggerContainer className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM_SECTION.members.map((member, idx) => (
            <StaggerItem key={member.id}>
              <article className="group flex h-full flex-col justify-between rounded-sm border border-[#171717]/14 bg-[#F7F4EF] p-5 transition-colors duration-200 hover:border-[#C94B62]">
                <div>
                  <ImageClipReveal delay={idx * 0.05}>
                    <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-sm bg-[#F1DEE2]">
                      <img
                        src={member.image}
                        alt={`Portret van ${member.name}, ${member.role} bij Towson.AI`}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  </ImageClipReveal>

                  <div className="mt-5">
                    <h3 className="text-xl font-bold text-[#171717]">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#C94B62]">
                      {member.role}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#171717]/78">
                      {member.description}
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t border-[#171717]/12 pt-4">
                  <button
                    type="button"
                    onClick={() => onOpenContact(member.name)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#171717] transition-colors hover:text-[#C94B62] cursor-pointer"
                  >
                    <span>{member.cta}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
