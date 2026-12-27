"use client";

import { ArrowUpRight } from "lucide-react";
import { FINAL_CTA } from "@/data/towsonData";
import { LineReveal } from "./MotionPrimitives";

export default function FinalCtaSection({ onOpenContact }) {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative overflow-hidden bg-[#171717] text-[#F7F4EF] py-24 sm:py-32"
    >
      {/* Restrained architectural SVG line pattern */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
        viewBox="0 0 1200 500"
        preserveAspectRatio="none"
      >
        <line x1="0" y1="120" x2="1200" y2="120" stroke="#F7F4EF" strokeWidth="0.75" />
        <line x1="0" y1="380" x2="1200" y2="380" stroke="#F7F4EF" strokeWidth="0.75" />
        <line x1="260" y1="0" x2="260" y2="500" stroke="#F7F4EF" strokeWidth="0.75" />
        <line x1="940" y1="0" x2="940" y2="500" stroke="#C94B62" strokeWidth="1" />
        <circle cx="940" cy="250" r="140" fill="none" stroke="#C94B62" strokeWidth="1" />
      </svg>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C94B62]">
            VOLGENDE STAP
          </p>
          <h2
            id="final-cta-heading"
            className="mt-4 text-3xl font-bold tracking-[-0.025em] text-[#F7F4EF] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
          >
            <LineReveal as="span">{FINAL_CTA.title}</LineReveal>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#F7F4EF]/80 sm:text-lg">
            {FINAL_CTA.subtitle}
          </p>

          <div className="mt-10">
            <button
              type="button"
              onClick={() => onOpenContact("algemeen")}
              className="inline-flex items-center gap-2.5 rounded-sm bg-[#C94B62] px-7 py-4 text-base font-semibold text-[#F7F4EF] transition-colors duration-200 hover:bg-[#F7F4EF] hover:text-[#171717] cursor-pointer"
            >
              <span>{FINAL_CTA.ctaLabel}</span>
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
