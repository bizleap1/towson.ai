"use client";

import { ArrowUpRight } from "lucide-react";
import { KNOWLEDGE_SECTION } from "@/data/towsonData";
import {
  LineReveal,
  StaggerContainer,
  StaggerItem,
  ImageClipReveal,
} from "./MotionPrimitives";

export default function KnowledgeSection() {
  return (
    <section
      id="kenniscentrum"
      aria-labelledby="knowledge-heading"
      className="bg-[#F1DEE2] py-20 sm:py-28 lg:py-32 border-y border-[#171717]/12"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C94B62]">
              {KNOWLEDGE_SECTION.eyebrow}
            </p>
            <h2
              id="knowledge-heading"
              className="mt-4 text-3xl font-bold tracking-[-0.02em] text-[#171717] sm:text-4xl lg:text-5xl lg:leading-[1.12]"
            >
              <LineReveal as="span">{KNOWLEDGE_SECTION.title}</LineReveal>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#171717]/80">
              {KNOWLEDGE_SECTION.intro}
            </p>
          </div>
        </div>

        <StaggerContainer className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {KNOWLEDGE_SECTION.categories.map((item, idx) => (
            <StaggerItem key={item.id}>
              <article className="group flex h-full flex-col justify-between rounded-sm border border-[#171717]/14 bg-[#F7F4EF] p-6 transition-colors duration-200 hover:border-[#C94B62]">
                <div>
                  <ImageClipReveal delay={idx * 0.06}>
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-sm bg-[#F1DEE2]">
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  </ImageClipReveal>

                  <div className="mt-6">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C94B62]">
                      {item.category}
                    </span>
                    <h3 className="mt-2 text-xl font-bold leading-snug text-[#171717]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#171717]/78">
                      {item.description}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-[#171717]/10 pt-4">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="text-xs font-medium leading-relaxed text-[#171717]/85 flex items-start gap-2"
                        >
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C94B62]"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 border-t border-[#171717]/12 pt-4">
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#171717] transition-colors hover:text-[#C94B62]"
                  >
                    <span>{item.cta}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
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
