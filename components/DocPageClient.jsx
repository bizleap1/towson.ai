"use client";

/**
 * Detail page for a kenniscentrum doc (/docs/<slug>, same URL as the live site).
 *   1. Breadcrumb, category, title, reading time, and a topic illustration (DocVisual) next to it.
 *   2. Text with a sticky "Op deze pagina" list of its headings on desktop.
 *   3. The other handvatten as cards, then the closing CTA.
 */

import { motion, useReducedMotion } from "framer-motion";
import SubPageClient from "./SubPageClient";
import DocVisual from "./DocVisual";
import { ArticleBody, slugify, readingMinutes } from "./KnowledgeBits";
import { Asterisk, PillButton } from "./DesignMarks";
import { LineReveal } from "./MotionPrimitives";
import { ABOUT_PAGE, docHref } from "@/data/towsonData";

const EASE = [0.22, 1, 0.36, 1];

export default function DocPageClient({ doc, others }) {
  const still = useReducedMotion();
  const fade = (d) => (still ? {} : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, ease: EASE, delay: d } });
  const headings = doc.body.filter((b) => b.h2).map((b) => b.h2);
  const minutes = readingMinutes(doc.body);

  return (
    <SubPageClient>
      {(goToContact) => (
        <>
          {/* 1. opening */}
          <section className="bg-[#FBEFF1] pb-12 pt-8 text-[#171717] sm:pt-12">
            <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <motion.nav {...fade(0)} aria-label="Kruimelpad" className="flex flex-wrap items-center gap-2 text-[13px] text-[#171717]/55">
                  <a href="/kenniscentrum" className="transition-colors hover:text-[#C94B62]">Kenniscentrum</a>
                  <span aria-hidden="true">/</span>
                  <span>{doc.group}</span>
                </motion.nav>
                <motion.p {...fade(0.1)} className="mt-8 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C94B62]">
                  <Asterisk className="h-4 w-4" />
                  {doc.group}
                </motion.p>
                <h1 className="mt-4 text-[clamp(32px,3.8vw,56px)] font-medium leading-[1.06] tracking-[-0.03em]">
                  <LineReveal as="span">{doc.title}</LineReveal>
                </h1>
                <motion.p {...fade(0.4)} className="mt-5 text-[13px] font-medium text-[#171717]/55">
                  {minutes} min leestijd
                </motion.p>
              </div>
              <motion.div {...fade(0.2)} className="lg:col-span-6">
                <DocVisual slug={doc.slug} className="aspect-[52/30] w-full rounded-[8px]" />
              </motion.div>
            </div>
          </section>

          {/* 2. body with table of contents */}
          <section className="bg-[#FBEFF1] pb-20 text-[#171717] lg:pb-28">
            <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12">
              {headings.length > 1 && (
                <aside className="hidden lg:col-span-3 lg:block">
                  <div className="sticky top-28 border-l border-[#171717]/10 pl-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#171717]/45">Op deze pagina</p>
                    <ul className="mt-4 space-y-3">
                      {headings.map((h) => (
                        <li key={h}>
                          <a href={`#${slugify(h)}`} className="block text-[14px] leading-snug text-[#171717]/70 transition-colors hover:text-[#C94B62]">
                            {h.replace(/:$/, "")}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </aside>
              )}
              <div className={headings.length > 1 ? "lg:col-span-7 lg:col-start-5" : "lg:col-span-8 lg:col-start-3"}>
                <ArticleBody body={doc.body} />
              </div>
            </div>
          </section>

          {/* 3. other handvatten */}
          <section className="bg-[#F5E1E6] py-16 text-[#171717] lg:py-20">
            <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
              <div className="flex items-center gap-3">
                <Asterisk className="h-5 w-5 text-[#C94B62]" />
                <h2 className="text-[clamp(22px,2vw,28px)] font-normal tracking-[-0.025em]">Meer praktische handvatten</h2>
              </div>
              <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
                {others.map((o) => {
                  const href = docHref(o);
                  const ext = href.startsWith("http");
                  return (
                    <a key={o.slug} href={href} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group block bg-white/60 transition-colors hover:bg-white">
                      <DocVisual slug={o.slug} className="aspect-[52/30] w-full" />
                      <div className="p-5">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C94B62]">{o.group}</p>
                        <h3 className="mt-2 text-[18px] leading-snug tracking-[-0.015em] transition-colors group-hover:text-[#C94B62]">{o.title}</h3>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          </section>

          <section className="relative overflow-hidden bg-[#141414] py-20 text-center text-[#F7F4EF]">
            <div aria-hidden="true" className="halftone pointer-events-none absolute -left-20 -top-20 h-[420px] w-[420px] opacity-70" />
            <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
              <h2 className="mx-auto max-w-[860px] text-[clamp(30px,3.8vw,54px)] font-normal leading-[1.06] tracking-[-0.035em]">{ABOUT_PAGE.ctaTitle}</h2>
              <p className="mx-auto mt-5 max-w-[520px] text-[16px] leading-relaxed text-[#F7F4EF]/65">{ABOUT_PAGE.ctaText}</p>
              <div className="mt-8">
                <PillButton onClick={() => goToContact("algemeen")}>{ABOUT_PAGE.ctaButton}</PillButton>
              </div>
            </div>
          </section>
        </>
      )}
    </SubPageClient>
  );
}
