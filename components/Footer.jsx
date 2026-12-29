"use client";

import { FOOTER_DATA } from "@/data/towsonData";
import { PillarShape, PILLAR_COLOURS, PILLAR_KINDS } from "./DesignMarks";

export default function Footer({ onOpenContact }) {
  return (
    <footer className="relative bg-[#0B0B0B] text-[#F7F4EF]">
      {/* Subtle muted-crimson gradient divider separating contact CTA and footer */}
      <div
        aria-hidden="true"
        className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#C94B62]/45 to-transparent"
      />
      <div className="mx-auto max-w-[1320px] px-5 pt-12 pb-8 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            {/* white version of the logo, same as the navbar uses on dark sections */}
            <a href="/" aria-label="Towson.AI Home" className="inline-block">
              <img src="/images/towson-logo.webp" alt="Towson.AI logo" className="h-8 w-auto object-contain brightness-0 invert" />
            </a>
            <p className="mt-6 max-w-[260px] text-[clamp(20px,1.8vw,26px)] leading-snug tracking-[-0.02em] text-[#F7F4EF]/85">{FOOTER_DATA.tagline}</p>
            <button
              type="button"
              onClick={() => onOpenContact("algemeen")}
              className="mt-6 inline-flex cursor-pointer items-center gap-2 border-b border-[#F7F4EF]/30 pb-1 text-[14px] font-medium transition-colors hover:border-[#C94B62] hover:text-[#C94B62]"
            >
              Neem direct contact op
            </button>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-5">
            {FOOTER_DATA.columns.map((col) => (
              <div key={col.heading}>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F7F4EF]/45">{col.heading}</h3>
                <ul className="mt-5 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="inline-flex items-center text-[14px] text-[#F7F4EF]/75 transition-colors hover:text-[#C94B62]"
                      >
                        <span>{link.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-[#F7F4EF]/12 pt-6 text-[12px] text-[#F7F4EF]/50 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5" aria-hidden="true">
              {PILLAR_KINDS.map((k, i) => (
                <PillarShape key={k} kind={k} colour={PILLAR_COLOURS[i]} className="h-3 w-3" />
              ))}
            </span>
            <p>{FOOTER_DATA.legal.copyright}</p>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <a href={FOOTER_DATA.legal.privacyUrl} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#F7F4EF]">
              Privacy
            </a>
            <a href={FOOTER_DATA.legal.termsUrl} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#F7F4EF]">
              Voorwaarden
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}