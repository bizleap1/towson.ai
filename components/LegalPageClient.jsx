"use client";

/**
 * Privacy policy and algemene voorwaarden: calm reading page with a sticky
 * "Op deze pagina" list on desktop, same shell as the other pages.
 */

import { motion, useReducedMotion } from "framer-motion";
import SubPageClient from "./SubPageClient";
import { Eyebrow } from "./DesignMarks";
import { LineReveal } from "./MotionPrimitives";
import { PRIVACY, VOORWAARDEN } from "@/data/legalData";

const slugify = (s) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default function LegalPageClient({ which }) {
  const still = useReducedMotion();
  const doc = which === "privacy" ? PRIVACY : VOORWAARDEN;
  const other = which === "privacy" ? { label: "Algemene voorwaarden", href: "/alg-voorwaarden" } : { label: "Privacy policy", href: "/privacy-policy" };
  const toc = doc.sections.filter((s) => s.h2);

  return (
    <SubPageClient>
      <section className="mx-auto max-w-[1320px] px-5 pb-10 pt-14 sm:px-8 md:pt-20">
        <Eyebrow>Ingangsdatum: {doc.date}</Eyebrow>
        <h1 className="mt-5 text-[clamp(38px,5vw,76px)] font-normal leading-[1.02] tracking-[-0.04em]">
          <LineReveal as="span">{doc.title}</LineReveal>
        </h1>
        <p className="mt-4 max-w-[640px] text-[clamp(18px,1.6vw,22px)] leading-snug text-[#C94B62]">{doc.subtitle}</p>
      </section>

      <section className="border-t border-[#171717]/10">
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-12 px-5 py-14 sm:px-8 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <nav aria-label="Op deze pagina" className="sticky top-28">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#171717]/50">Op deze pagina</p>
              <ul className="mt-4 space-y-2.5 border-l border-[#171717]/12 pl-4">
                {toc.map((s) => (
                  <li key={s.h2}>
                    <a href={`#${slugify(s.h2)}`} className="block text-[13px] leading-snug text-[#171717]/60 transition-colors hover:text-[#C94B62]">
                      {s.h2}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <motion.article
            initial={still ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[760px] text-[16px] leading-relaxed text-[#171717]/78 lg:col-span-8 lg:col-start-5"
          >
            {doc.lead && <p className="mb-10 text-[18px] leading-relaxed text-[#171717]">{doc.lead}</p>}
            {doc.sections.map((s, i) => (
              <div key={i} id={s.h2 ? slugify(s.h2) : undefined} className={`scroll-mt-28 ${s.h2 ? "mt-10 border-t border-[#171717]/10 pt-8 first:mt-0" : "mt-6"}`}>
                {s.h2 && <h2 className="text-[clamp(22px,2vw,28px)] font-normal leading-tight tracking-[-0.025em] text-[#171717]">{s.h2}</h2>}
                {s.h3 && <h3 className="text-[17px] font-medium text-[#171717]">{s.h3}</h3>}
                {s.p?.map((t, j) => (
                  <p key={j} className="mt-3">
                    {t}
                  </p>
                ))}
                {s.list && (
                  <ul className="mt-3 space-y-2.5">
                    {s.list.map((li) => (
                      <li key={li} className="flex gap-3">
                        <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#C94B62]" />
                        <span>{li}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
            <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[#171717]/10 pt-6 text-[14px]">
              <span className="text-[#171717]/50">Ingangsdatum: {doc.date}</span>
              <a href={other.href} className="border-b border-[#171717]/30 pb-0.5 font-medium transition-colors hover:border-[#C94B62] hover:text-[#C94B62]">
                {other.label}
              </a>
            </div>
          </motion.article>
        </div>
      </section>
    </SubPageClient>
  );
}
