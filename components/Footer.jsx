"use client";

import { ArrowUpRight } from "lucide-react";
import { FOOTER_DATA } from "@/data/towsonData";

export default function Footer({ onOpenContact }) {
  return (
    <footer className="bg-[#171717] text-[#F7F4EF] border-t border-[#F7F4EF]/14">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            {/* Unmodified logo presented on Warm Ivory surface to preserve exact colors */}
            <a
              href="#home"
              aria-label="Towson.AI Home"
              className="inline-block rounded-sm bg-[#F7F4EF] px-3.5 py-2"
            >
              <img
                src="/images/towson-logo.webp"
                alt="Towson.AI logo"
                className="h-7 w-auto object-contain"
              />
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#F7F4EF]/75">
              {FOOTER_DATA.tagline}
            </p>
            <button
              type="button"
              onClick={() => onOpenContact("algemeen")}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#C94B62] hover:text-[#F7F4EF] transition-colors cursor-pointer"
            >
              <span>Neem direct contact op</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Link columns */}
          <div className="lg:col-span-8 grid grid-cols-2 gap-8 sm:grid-cols-4">
            {FOOTER_DATA.columns.map((col) => (
              <div key={col.heading}>
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F7F4EF]/55">
                  {col.heading}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        {...(link.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="inline-flex items-center gap-1 text-sm text-[#F7F4EF]/80 hover:text-[#C94B62] transition-colors"
                      >
                        <span>{link.label}</span>
                        {link.external && (
                          <ArrowUpRight className="h-3 w-3 opacity-70" aria-hidden="true" />
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-[#F7F4EF]/14 pt-8 sm:flex-row sm:items-center sm:justify-between text-xs text-[#F7F4EF]/60">
          <p>{FOOTER_DATA.legal.copyright}</p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={FOOTER_DATA.legal.privacyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F7F4EF] transition-colors"
            >
              Privacy policy
            </a>
            <a
              href={FOOTER_DATA.legal.termsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F7F4EF] transition-colors"
            >
              Algemene voorwaarden
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
