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
  const [dark, setDark] = useState(false);
  const lastScrollY = useRef(0);
  const turnY = useRef(0); // where the current scroll direction started
  const headerRef = useRef(null);

  /*
   * Scroll behaviour
   *   top of the page      -> transparent bar, always visible
   *   scrolling down       -> bar slides away (after 80px down), so the sections get the full screen
   *   scrolling up         -> bar comes back (after 10px up, so small wobbles don't make it flicker)
   *   over a dark section  -> bar switches to dark glass with light text and a white logo
   */
  useEffect(() => {
    let frame = 0;

    const detectDark = () => {
      if (window.scrollY < 40) return setDark(false);
      const h = headerRef.current?.offsetHeight || 72;
      const els = document.elementsFromPoint(window.innerWidth / 2, h + 2);
      for (const el of els) {
        if (headerRef.current?.contains(el)) continue;
        let node = el;
        while (node && node !== document.documentElement) {
          const bg = getComputedStyle(node).backgroundColor;
          const m = bg.match(/rgba?\(([^)]+)\)/);
          if (m) {
            const [r, g, b, a = 1] = m[1].split(",").map(Number);
            if (a > 0.5) {
              setDark(0.2126 * r + 0.7152 * g + 0.0722 * b < 90);
              return;
            }
          }
          node = node.parentElement;
        }
        break;
      }
      setDark(false);
    };

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const last = lastScrollY.current;
      setScrolled(y > 18);

      if ((y > last) !== (last > turnY.current)) turnY.current = last; // direction changed
      if (y <= 18) setHidden(false);
      else if (y > last && y - turnY.current > 120) setHidden(true);
      else if (y < last && turnY.current - y > 24) setHidden(false);

      lastScrollY.current = y;
      detectDark();
    };

    // the pinned scroll animations below finish a moment after the scrolling stops (spring), so check
    // the colour under the bar again once things have settled; otherwise it can stay on "dark" at the top
    let settle1 = 0, settle2 = 0;
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
      clearTimeout(settle1);
      clearTimeout(settle2);
      settle1 = setTimeout(detectDark, 200);
      settle2 = setTimeout(detectDark, 700);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(settle1);
      clearTimeout(settle2);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const onDark = dark && !mobileOpen;

  // which menu item belongs to the part of the page you are looking at
  const [active, setActive] = useState("");
  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const path = window.location.pathname;
      if (path !== "/") {
        setActive(NAV_LINKS.find((l) => l.href === path)?.href || "");
        return;
      }
      const line = window.innerHeight * 0.35;
      let current = window.scrollY < 40 ? "/" : "";
      for (const l of NAV_LINKS) {
        const id = l.href.startsWith("/#") ? l.href.slice(2) : null;
        const el = id && document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= line && r.bottom > line) current = l.href;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(settle1);
      clearTimeout(settle2);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  const textEase = "transition-colors duration-[550ms] ease-[cubic-bezier(0.32,0.72,0,1)]";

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
      ref={headerRef}
      className={`sticky top-0 z-50 transition-[transform,background-color,border-color,backdrop-filter] duration-[550ms] ease-[cubic-bezier(0.32,0.72,0,1)] will-change-transform border-b ${hidden && !mobileOpen ? "-translate-y-full" : "translate-y-0"
        } ${onDark
          ? "border-[#F7F4EF]/10 bg-[#171717]/80 backdrop-blur-md"
          : scrolled || mobileOpen
            ? "bg-[#FBEFF1]/90 backdrop-blur-md border-[#171717]/10"
            : "bg-transparent border-transparent"
        }`}
    >
      <div className="mx-auto flex h-18 max-w-[1320px] items-center justify-between gap-6 px-5 sm:px-8">
        {/* Unmodified Towson.AI logo */}
        <a href="/" className="inline-flex shrink-0 items-center" aria-label="Towson.AI Home">
          <img src="/images/towson-logo.webp" alt="Towson.AI logo" className={`h-7 w-auto object-contain transition-[filter] duration-[550ms] sm:h-8 ${onDark ? "brightness-0 invert" : ""}`} />
        </a>

        <nav aria-label="Hoofdnavigatie" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={active === link.href ? "page" : undefined}
              className={`group relative py-2 text-[13px] font-medium ${textEase} ${active === link.href
                  ? "text-[#C94B62]"
                  : onDark
                    ? "text-[#F7F4EF]/80 hover:text-[#F7F4EF]"
                    : "text-[#171717]/85 hover:text-[#171717]"
                }`}
            >
              <span>{link.label}</span>
              {/* rose underline: grows from the left on hover, stays under the section you are in */}
              <span
                aria-hidden="true"
                className={`absolute bottom-0.5 left-0 h-[1.5px] w-full origin-left bg-[#C94B62] transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${active === link.href ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
              />
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <PillButton href="/contact" className="hidden !h-10 !px-5 !text-[14px] sm:inline-flex">
            Contact
          </PillButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Sluit menu" : "Open menu"}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors hover:border-[#C94B62] hover:text-[#C94B62] lg:hidden ${onDark ? "border-[#F7F4EF]/25 text-[#F7F4EF]" : "border-[#171717]/20 text-[#171717]"
              }`}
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
            className="overflow-hidden border-t border-[#171717]/10 bg-[#FBEFF1] lg:hidden"
          >
            <nav aria-label="Mobiele navigatie" className="flex flex-col px-5 py-6 sm:px-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-[#171717]/10 py-4 text-[22px] font-normal tracking-[-0.02em] text-[#171717] transition-colors hover:text-[#C94B62]"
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