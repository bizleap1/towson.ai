"use client";

import { KNOWLEDGE_SECTION } from "@/data/towsonData";
import { Eyebrow, PillarShape, BLUE } from "./DesignMarks";
import { LineReveal, StaggerContainer, StaggerItem, ImageClipReveal } from "./MotionPrimitives";

export default function KnowledgeSection() {
  return (
    <section
      id="kenniscentrum"
      aria-labelledby="knowledge-heading"
      className="relative z-10 overflow-x-clip bg-[#EDEAE5] py-16 text-[#171717] md:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow>{KNOWLEDGE_SECTION.eyebrow}</Eyebrow>
            <h2
              id="knowledge-heading"
              className="mt-4 text-[clamp(34px,4.2vw,60px)] font-normal leading-[1.04] tracking-[-0.035em]"
            >
              <LineReveal as="span">{KNOWLEDGE_SECTION.title}</LineReveal>
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-[#171717]/65 lg:col-span-4 lg:col-start-9">
            {KNOWLEDGE_SECTION.intro}
          </p>
        </div>

        <StaggerContainer
          stagger={0.1}
          delayChildren={0.14}
          className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3 lg:gap-4"
        >
          {KNOWLEDGE_SECTION.categories.map((item, idx) => (
            <StaggerItem key={item.id} className="h-full">
              <article className="group flex h-full flex-col bg-[#F7F4EF] p-5 sm:p-6">
                <ImageClipReveal delay={0.14 + idx * 0.08}>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EDEAE5]">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover grayscale-[0.25] transition-[filter,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035] group-hover:grayscale-0"
                    />
                  </div>
                </ImageClipReveal>

                <span className="mt-6 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#C94B62]">
                  {item.category}
                </span>
                <h3 className="mt-2 text-[22px] font-normal leading-snug tracking-[-0.02em]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-[#171717]/65">
                  {item.description}
                </p>

                <ul className="mt-5 flex-1 space-y-2.5 border-t border-[#171717]/10 pt-5">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-[13px] leading-relaxed text-[#171717]/80"
                    >
                      <PillarShape kind="diamond" colour={BLUE} className="mt-1 h-3 w-3 shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-fit items-center border-b border-[#171717]/30 pb-1 text-[14px] font-medium transition-colors hover:border-[#C94B62] hover:text-[#C94B62]"
                >
                  {item.cta}
                </a>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
