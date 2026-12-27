"use client";

import { PROBLEM_SECTION } from "@/data/towsonData";
import {
  LineReveal,
  StaggerContainer,
  StaggerItem,
  DrawEditorialLine,
} from "./MotionPrimitives";

export default function ProblemSection() {
  return (
    <section
      aria-labelledby="problem-heading"
      className="bg-[#F7F4EF] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C94B62]">
              {PROBLEM_SECTION.eyebrow}
            </p>
            <h2
              id="problem-heading"
              className="mt-4 text-3xl font-bold tracking-[-0.02em] text-[#171717] sm:text-4xl lg:text-5xl lg:leading-[1.12]"
            >
              <LineReveal as="span" className="block">
                {PROBLEM_SECTION.title}
              </LineReveal>
              <LineReveal as="span" delay={0.12} className="block text-[#171717]/75">
                {PROBLEM_SECTION.titleAccent}
              </LineReveal>
            </h2>
          </div>

          <div className="lg:col-span-4">
            <p className="text-base leading-relaxed text-[#171717]/75">
              {PROBLEM_SECTION.intro}
            </p>
          </div>
        </div>

        <div className="mt-12">
          <DrawEditorialLine />
        </div>

        <StaggerContainer className="divide-y divide-[#171717]/14">
          {PROBLEM_SECTION.points.map((point) => (
            <StaggerItem key={point.number}>
              <div className="grid grid-cols-1 gap-4 py-8 sm:py-10 lg:grid-cols-12 lg:items-baseline">
                <div className="lg:col-span-2">
                  <span className="text-sm font-semibold tracking-[0.14em] text-[#C94B62]">
                    {point.number}
                  </span>
                </div>
                <div className="lg:col-span-5">
                  <h3 className="text-2xl font-bold tracking-[-0.015em] text-[#171717] sm:text-[1.75rem]">
                    {point.title}
                  </h3>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-base leading-relaxed text-[#171717]/78">
                    {point.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <DrawEditorialLine delay={0.15} />
      </div>
    </section>
  );
}
