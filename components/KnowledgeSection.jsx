"use client";

/**
 * Kenniscentrum as three tall cards on a soft panel: image with a dot-grid corner, category,
 * title, highlights with small diamond bullets, arrow link.
 */

import { KNOWLEDGE_SECTION } from "@/data/towsonData";
import { Eyebrow, PillarShape, DotMatrix, BLUE } from "./DesignMarks";
import { LineReveal, StaggerContainer, StaggerItem, ImageClipReveal } from "./MotionPrimitives";

export default function KnowledgeSection() {
  return (
    <section id="kenniscentrum" aria-labelledby="knowledge-heading" className="bg-[#EDEAE5] py-24 text-[#171717] sm:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow>{KNOWLEDGE_SECTION.eyebrow}</Eyebrow>
            <h2 id="knowledge-heading" className="mt-5 text-[clamp(34px,4.4vw,64px)] font-normal leading-[1.04] tracking-[-0.035em]">
              <LineReveal as="span">{KNOWLEDGE_SECTION.title}</LineReveal>
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-[#171717]/65 lg:col-span-4 lg:col-start-9">{KNOWLEDGE_SECTION.intro}</p>
        </div>

        <StaggerContainer className="mt-14 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {KNOWLEDGE_SECTION.categories.map((item, idx) => (
            <StaggerItem key={item.id}>
              <article className="group flex h-full flex-col bg-[#F7F4EF] p-5 sm:p-6">
                <ImageClipReveal delay={idx * 0.06}>
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EDEAE5]">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover grayscale-[0.4] transition-[filter,transform] duration-700 group-hover:scale-[1.04] group-hover:grayscale-0"
                    />
                    <DotMatrix className="absolute bottom-0 right-0 h-14 w-20 bg-[#F7F4EF]/80 text-[#171717]/40" />
                  </div>
                </ImageClipReveal>

                <span className="mt-6 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#C94B62]">{item.category}</span>
                <h3 className="mt-2 text-[22px] font-normal leading-snug tracking-[-0.02em]">{item.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-[#171717]/60">{item.description}</p>

                <ul className="mt-5 flex-1 space-y-2.5 border-t border-[#171717]/10 pt-5">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2.5 text-[13px] leading-relaxed text-[#171717]/80">
                      <PillarShape kind="diamond" colour={BLUE} className="mt-1 h-3 w-3 shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-fit items-center gap-2 border-b border-[#171717]/30 pb-1 text-[14px] font-medium transition-colors hover:border-[#C94B62] hover:text-[#C94B62]"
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
