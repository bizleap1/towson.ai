"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS } from "@/data/towsonData";

export default function Navbar({ onOpenContact }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 border-b ${
        scrolled
          ? "bg-[#F7F4EF]/95 backdrop-blur-sm border-[#171717]/12"
          : "bg-[#F7F4EF] border-[#171717]/8"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        {/* Unmodified Towson.AI logo */}
        <a
          href="#home"
          className="inline-flex items-center shrink-0 focus-visible:outline-none"
          aria-label="Towson.AI Home"
        >
          <img
            src="/images/towson-logo.webp"
            alt="Towson.AI logo"
            className="h-7 w-auto sm:h-8 object-contain"
          />
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Hoofdnavigatie"
          className="hidden lg:flex items-center gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-2 text-[14px] font-medium tracking-[-0.01em] text-[#171717]/85 transition-colors duration-200 hover:text-[#C94B62]"
            >
              <span>{link.label}</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-1 h-[1.5px] origin-left scale-x-0 bg-[#C94B62] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Desktop Contact CTA + Mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenContact("algemeen")}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-sm bg-[#C94B62] px-4.5 py-2.5 text-sm font-semibold text-[#F7F4EF] transition-colors duration-200 hover:bg-[#171717] cursor-pointer"
          >
            <span>Contact</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Sluit menu" : "Open menu"}
            className="inline-flex lg:hidden items-center justify-center rounded-sm border border-[#171717]/18 p-2 text-[#171717] hover:border-[#C94B62] hover:text-[#C94B62] transition-colors"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden border-t border-[#171717]/12 bg-[#F7F4EF] overflow-hidden"
          >
            <nav
              aria-label="Mobiele navigatie"
              className="flex flex-col px-5 py-6 space-y-1 sm:px-8"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-[#171717]/10 py-3.5 text-base font-medium text-[#171717] hover:text-[#C94B62] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenContact("algemeen");
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-sm bg-[#C94B62] px-5 py-3.5 text-sm font-semibold text-[#F7F4EF] hover:bg-[#171717] transition-colors"
                >
                  <span>Boek een gesprek</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
