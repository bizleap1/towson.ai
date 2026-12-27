"use client";

import { useEffect, useRef } from "react";
import { PillButton, ArrowLink } from "./DesignMarks";

export default function HeroSection({ onOpenContact, children }) {
  const desktopVideoRef = useRef(null);
  const mobileVideoRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      desktopVideoRef.current?.pause();
      mobileVideoRef.current?.pause();
    }
  }, []);

  return (
    <div id="home" className="-mt-18 overflow-x-clip">
      <section className="relative flex min-h-svh flex-col justify-between overflow-hidden bg-[#F7F4EF] text-[#171717] lg:h-svh lg:min-h-[620px] lg:justify-center">
        {/* Desktop full-bleed fit-to-screen WebM background video */}
        <video
          ref={desktopVideoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover object-right lg:block"
        >
          <source src="/videos/towson-hero-desktop.webm" type="video/webm" />
          <source src="/videos/hero-video.mp4" type="video/mp4" />
        </video>

        {/* Mobile 9:16 background video (top 40% Warm Ivory empty, lower 60% centred visual) */}
        <video
          ref={mobileVideoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center max-sm:top-auto max-sm:-left-[22.5%] max-sm:aspect-[9/16] max-sm:h-auto max-sm:w-[145%] max-sm:max-w-none max-sm:translate-y-[calc(15%_-_max(24px,(100svh_-_640px)*0.45))] max-sm:[mask-image:linear-gradient(to_bottom,transparent_55%,black_61%,black_79%,transparent_85%)] lg:hidden"
        >
          <source src="/videos/towson-hero-mobile.mp4" type="video/mp4" />
        </video>

        {/* Desktop content: left content vertically centred & balanced with right-side video */}
        <div className="relative z-10 mx-auto hidden w-full max-w-[1320px] items-center px-8 pt-20 pb-8 lg:flex">
          <div className="grid w-full grid-cols-[1.05fr_1fr] items-center gap-10">
            <div className="relative z-10 max-w-[560px] text-left">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#171717]/65">
                AI-TRANSFORMATIE
              </p>

              <h1 className="mt-3.5 text-[clamp(34px,3.8vw,58px)] font-normal uppercase leading-[1.02] tracking-[-0.04em] text-[#171717]">
                <span className="block">AI die past bij je organisatie.</span>
                <span className="block text-[#C94B62]">En werkt in de praktijk.</span>
              </h1>

              <p className="mt-5 text-[16px] leading-relaxed text-[#171717]/78">
                Van AI-ambitie naar werkbare toepassingen.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-6">
                <PillButton onClick={() => onOpenContact?.("algemeen")}>Boek een gesprek</PillButton>
                <ArrowLink href="#onze-aanpak" className="shrink-0">
                  Bekijk onze aanpak
                </ArrowLink>
              </div>
            </div>

            <div aria-hidden="true" />
          </div>
        </div>

        {/* Mobile content: upper 38-40%, left-aligned */}
        <div className="relative z-10 w-full px-5 pt-22 pb-6 sm:px-8 lg:hidden">
          <div className="max-w-[440px] text-left">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#171717]/65">
              AI-TRANSFORMATIE
            </p>

            <h1 className="mt-3 text-[clamp(28px,7.4vw,40px)] font-normal uppercase leading-[1.02] tracking-[-0.04em] text-[#171717]">
              <span className="block">AI die past bij je organisatie.</span>
              <span className="block text-[#C94B62]">En werkt in de praktijk.</span>
            </h1>

            <p className="mt-3.5 text-[15px] leading-relaxed text-[#171717]/78">
              Van AI-ambitie naar werkbare toepassingen.
            </p>

            <div className="mt-5 flex flex-col items-start gap-3">
              <PillButton onClick={() => onOpenContact?.("algemeen")}>Boek een gesprek</PillButton>
              <ArrowLink href="#onze-aanpak" className="text-[14px]">
                Bekijk onze aanpak
              </ArrowLink>
            </div>
          </div>
        </div>
      </section>

      {children}
    </div>
  );
}