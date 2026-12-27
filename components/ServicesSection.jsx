"use client";

import { ArrowUpRight } from "lucide-react";
import { SERVICES_SECTION } from "@/data/towsonData";
import {
  LineReveal,
  StaggerContainer,
  StaggerItem,
  DrawEditorialLine,
} from "./MotionPrimitives";

export default function ServicesSection({ onOpenContact }) {
  return (
    <section
      id="wat-we-doen"
      aria-labelledby="services-heading"
      className="bg-[#F7F4EF] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left sticky editorial column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C94B62]">
              {SERVICES_SECTION.eyebrow}
            </p>
            <h2
              id="services-heading"
              className="mt-4 text-3xl font-bold tracking-[-0.02em] text-[#171717] sm:text-4xl lg:text-5xl lg:leading-[1.12]"
            >
              <LineReveal as="span">{SERVICES_SECTION.title}</LineReveal>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[#171717]/75">
              {SERVICES_SECTION.footerNote}
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onOpenContact("algemeen")}
                className="inline-flex items-center gap-2 rounded-sm border border-[#171717] px-5 py-3 text-sm font-semibold text-[#171717] transition-colors duration-200 hover:bg-[#C94B62] hover:border-[#C94B62] hover:text-[#F7F4EF] cursor-pointer"
              >
                <span>Bespreek jullie vraagstuk</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right asymmetric editorial list */}
          <div className="lg:col-span-7">
            <DrawEditorialLine />
            <StaggerContainer className="divide-y divide-[#171717]/14">
              {SERVICES_SECTION.items.map((service) => (
                <StaggerItem key={service.number}>
                  <article className="group py-8 sm:py-10 transition-colors">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C94B62]">
                        {service.number}
                      </span>
                      <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#171717]/60">
                        {service.focus}
                      </span>
                    </div>

                    <h3 className="mt-3 text-2xl font-bold tracking-[-0.015em] text-[#171717] group-hover:text-[#C94B62] transition-colors duration-200 sm:text-3xl">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-base leading-relaxed text-[#171717]/80 max-w-2xl">
                      {service.description}
                    </p>
                  </article>
                </StaggerItem>
              ))}
            </StaggerContainer>
            <DrawEditorialLine delay={0.15} />
          </div>
        </div>
      </div>
    </section>
  );
}
