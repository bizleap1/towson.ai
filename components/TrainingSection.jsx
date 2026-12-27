"use client";

import { ArrowUpRight, Check } from "lucide-react";
import { TRAINING_SECTION } from "@/data/towsonData";
import {
  LineReveal,
  StaggerContainer,
  StaggerItem,
  DrawEditorialLine,
} from "./MotionPrimitives";

export default function TrainingSection({ onOpenContact }) {
  return (
    <section
      id="trainingen"
      aria-labelledby="training-heading"
      className="bg-[#F7F4EF] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C94B62]">
              {TRAINING_SECTION.eyebrow}
            </p>
            <h2
              id="training-heading"
              className="mt-4 text-3xl font-bold tracking-[-0.02em] text-[#171717] sm:text-4xl lg:text-5xl lg:leading-[1.12]"
            >
              <LineReveal as="span">{TRAINING_SECTION.title}</LineReveal>
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-base leading-relaxed text-[#171717]/78">
              {TRAINING_SECTION.intro}
            </p>
          </div>
        </div>

        <div className="mt-12">
          <DrawEditorialLine />
        </div>

        <StaggerContainer className="divide-y divide-[#171717]/14">
          {TRAINING_SECTION.trainings.map((training) => (
            <StaggerItem key={training.id}>
              <article className="py-8 sm:py-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
                {/* Title & meta */}
                <div className="lg:col-span-4">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#C94B62]">
                    <span>{training.duration}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#171717]/70">{training.price}</span>
                  </div>
                  <h3 className="mt-2.5 text-2xl font-bold tracking-[-0.015em] text-[#171717]">
                    {training.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#171717]/78">
                    {training.summary}
                  </p>
                </div>

                {/* Outcomes */}
                <div className="lg:col-span-5">
                  <ul className="space-y-2.5">
                    {training.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#171717]/85"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#C94B62]"
                          aria-hidden="true"
                        />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Actions */}
                <div className="lg:col-span-3 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenContact(`Training: ${training.title}`)}
                    className="inline-flex items-center gap-2 rounded-sm bg-[#171717] px-5 py-2.5 text-sm font-semibold text-[#F7F4EF] transition-colors duration-200 hover:bg-[#C94B62] cursor-pointer"
                  >
                    <span>Inschrijven of incompany</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <a
                    href={training.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#171717]/75 hover:text-[#C94B62] transition-colors py-1"
                  >
                    <span>Meer details op towson.ai</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <DrawEditorialLine delay={0.15} />
      </div>
    </section>
  );
}
