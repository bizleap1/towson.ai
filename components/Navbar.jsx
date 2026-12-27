"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/data/towsonData";
import { PillButton } from "./DesignMarks";

export default function Navbar({ onOpenContact }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 18);

      if (y <= 18) {
        setHidden(false);
      } else if (y < lastScrollY.current) {
        // Show immediately when changing scroll direction from down to up
        setHidden(false);
      } else if (y > lastScrollY.current + 6 && y > 72) {
        setHidden(true);
      }

      lastScrollY.current = y;
    };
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
      className={`sticky top-0 z-50 transition-[transform,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform border-b ${
        hidden && !mobileOpen ? "-translate-y-full" : "translate-y-0"
      } ${
        scrolled || mobileOpen ? "bg-[#F7F4EF]/90 backdrop-blur-md border-[#171717]/10" : "bg-transparent border-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-[1320px] items-center justify-between gap-6 px-5 sm:px-8">
        {/* Unmodified Towson.AI logo */}
        <a href="#home" className="inline-flex shrink-0 items-center" aria-label="Towson.AI Home">
          <img src="/images/towson-logo.webp" alt="Towson.AI logo" className="h-7 w-auto object-contain sm:h-8" />
        </a>

        <nav aria-label="Hoofdnavigatie" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-2 text-[13px] font-medium text-[#171717]/85 transition-colors duration-200 hover:text-[#171717]"
            >
              <span>{link.label}</span>
              <span
                aria-hidden="true"
                className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 scale-0 rounded-full bg-[#C94B62] transition-transform duration-200 group-hover:scale-100"
              />
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <PillButton onClick={() => onOpenContact("algemeen")} className="hidden !h-10 !px-5 !text-[14px] sm:inline-flex">
            Contact
          </PillButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Sluit menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#171717]/20 text-[#171717] transition-colors hover:border-[#C94B62] hover:text-[#C94B62] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#171717]/10 bg-[#F7F4EF] lg:hidden"
          >
            <nav aria-label="Mobiele navigatie" className="flex flex-col px-5 py-6 sm:px-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-[#171717]/10 py-4 text-[22px] font-normal uppercase tracking-[-0.02em] text-[#171717] transition-colors hover:text-[#C94B62]"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-6">
                <PillButton
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenContact("algemeen");
                  }}
                >
                  Boek een gesprek
                </PillButton>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
