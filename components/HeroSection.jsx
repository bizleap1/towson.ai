"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { HERO_CONTENT } from "@/data/towsonData";
import { LineReveal } from "./MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection({ onOpenContact }) {
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const stageRef = useRef(null);
  const compositionRef = useRef(null);

  const layer1Ref = useRef(null);
  const layer2Ref = useRef(null);
  const layer3Ref = useRef(null);

  const desc1Ref = useRef(null);
  const desc2Ref = useRef(null);
  const desc3Ref = useRef(null);

  const axisVerticalRef = useRef(null);
  const axisDiag1Ref = useRef(null);
  const axisDiag2Ref = useRef(null);

  const dot1Ref = useRef(null);
  const dot2Ref = useRef(null);
  const dot3Ref = useRef(null);

  const centerNodeRef = useRef(null);
  const centerRingRef = useRef(null);
  const alignmentLabelRef = useRef(null);
  const progressBarRef = useRef(null);

  const [activeLayer, setActiveLayer] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop: Pinned scrubbed alignment choreography
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const axisV = axisVerticalRef.current;
          const axisD1 = axisDiag1Ref.current;
          const axisD2 = axisDiag2Ref.current;

          const vLen = axisV.getTotalLength();
          const d1Len = axisD1.getTotalLength();
          const d2Len = axisD2.getTotalLength();

          // Initial misaligned state of the three architectural planes
          gsap.set(layer1Ref.current, { x: -46, y: -22, rotate: -1.4, opacity: 0.85 });
          gsap.set(layer2Ref.current, { x: 48, y: 2, rotate: 1.1, opacity: 0.85 });
          gsap.set(layer3Ref.current, { x: -38, y: 24, rotate: -0.9, opacity: 0.85 });

          // Descriptions start masked
          gsap.set([desc1Ref.current, desc2Ref.current, desc3Ref.current], {
            clipPath: "inset(0% 100% 0% 0%)",
            opacity: 0,
          });

          // Connection lines start undrawn
          gsap.set(axisV, { strokeDasharray: vLen, strokeDashoffset: vLen });
          gsap.set(axisD1, { strokeDasharray: d1Len, strokeDashoffset: d1Len });
          gsap.set(axisD2, { strokeDasharray: d2Len, strokeDashoffset: d2Len });

          // Subtle data points start at top/entry of the layers
          gsap.set(dot1Ref.current, { attr: { cy: 52 }, opacity: 0 });
          gsap.set(dot2Ref.current, { attr: { cx: 120, cy: 96 }, opacity: 0 });
          gsap.set(dot3Ref.current, { attr: { cx: 480, cy: 96 }, opacity: 0 });

          // Centre convergence node hidden until alignment
          gsap.set(centerNodeRef.current, {
            scale: 0.35,
            opacity: 0,
            transformOrigin: "center",
          });
          gsap.set(centerRingRef.current, {
            scale: 0.6,
            opacity: 0,
            transformOrigin: "center",
          });

          gsap.set(alignmentLabelRef.current, {
            clipPath: "inset(0% 100% 0% 0%)",
            opacity: 0,
          });
          gsap.set(progressBarRef.current, {
            scaleX: 0,
            transformOrigin: "left center",
          });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              pin: pinRef.current,
              start: "top top",
              end: "+=170%",
              scrub: 0.85,
              anticipatePin: 1,
            },
          });

          // Scrubbed progress track
          tl.to(
            progressBarRef.current,
            { scaleX: 1, ease: "none", duration: 1 },
            0
          );

          // 1. Align the three semi-transparent layers into one coherent stack (0.00 -> 0.42)
          tl.to(
            [layer1Ref.current, layer2Ref.current, layer3Ref.current],
            {
              x: 0,
              y: 0,
              rotate: 0,
              opacity: 1,
              duration: 0.42,
              stagger: 0.04,
              ease: "power3.inOut",
            },
            0
          );

          // 2. Draw thin architectural connection lines through the layers (0.24 -> 0.58)
          tl.to(
            axisV,
            { strokeDashoffset: 0, duration: 0.32, ease: "power2.inOut" },
            0.24
          )
            .to(
              axisD1,
              { strokeDashoffset: 0, duration: 0.3, ease: "power2.inOut" },
              0.28
            )
            .to(
              axisD2,
              { strokeDashoffset: 0, duration: 0.3, ease: "power2.inOut" },
              0.3
            );

          // 3. Move subtle data points through the layers along the axes (0.26 -> 0.66)
          tl.to(
            dot1Ref.current,
            { opacity: 1, attr: { cy: 210 }, duration: 0.32, ease: "power1.inOut" },
            0.26
          )
            .to(
              dot2Ref.current,
              {
                opacity: 1,
                attr: { cx: 300, cy: 210 },
                duration: 0.34,
                ease: "power1.inOut",
              },
              0.3
            )
            .to(
              dot3Ref.current,
              {
                opacity: 1,
                attr: { cx: 300, cy: 210 },
                duration: 0.34,
                ease: "power1.inOut",
              },
              0.32
            );

          // 4. Form clear centre node when the system becomes aligned (0.52 -> 0.72)
          tl.to(
            centerNodeRef.current,
            { scale: 1.12, opacity: 1, duration: 0.14, ease: "power2.out" },
            0.52
          )
            .to(
              centerNodeRef.current,
              { scale: 1, duration: 0.1, ease: "power2.inOut" },
              0.66
            )
            .to(
              centerRingRef.current,
              { scale: 1.85, opacity: 0.65, duration: 0.12, ease: "power2.out" },
              0.56
            )
            .to(
              centerRingRef.current,
              { scale: 2.35, opacity: 0, duration: 0.14, ease: "power1.out" },
              0.68
            );

          // 5. Reveal layer descriptions & alignment phrase (0.64 -> 0.86)
          tl.to(
            [desc1Ref.current, desc2Ref.current, desc3Ref.current],
            {
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
              duration: 0.2,
              stagger: 0.04,
              ease: "power2.out",
            },
            0.64
          ).to(
            alignmentLabelRef.current,
            {
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
              duration: 0.18,
              ease: "power2.out",
            },
            0.7
          );

          // 6. Calm, balanced final settle before releasing to next section (0.88 -> 1.00)
          tl.to(
            compositionRef.current,
            {
              scale: 0.98,
              duration: 0.12,
              ease: "power2.inOut",
            },
            0.88
          );
        }
      );

      // Mobile / Tablet (< 1024px): Simplified vertical alignment sequence
      mm.add(
        "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            layer1Ref.current,
            { x: -18, opacity: 0.7 },
            {
              x: 0,
              opacity: 1,
              duration: 0.6,
              ease: "power2.out",
              scrollTrigger: {
                trigger: stageRef.current,
                start: "top 85%",
                once: true,
              },
            }
          );
          gsap.fromTo(
            layer2Ref.current,
            { x: 18, opacity: 0.7 },
            {
              x: 0,
              opacity: 1,
              duration: 0.6,
              delay: 0.1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: stageRef.current,
                start: "top 85%",
                once: true,
              },
            }
          );
          gsap.fromTo(
            layer3Ref.current,
            { x: -14, opacity: 0.7 },
            {
              x: 0,
              opacity: 1,
              duration: 0.6,
              delay: 0.2,
              ease: "power2.out",
              scrollTrigger: {
                trigger: stageRef.current,
                start: "top 85%",
                once: true,
              },
            }
          );
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative bg-[#F7F4EF] border-b border-[#171717]/12 overflow-x-clip"
    >
      <div
        ref={pinRef}
        className="lg:min-h-[calc(100vh-4.5rem)] flex items-center w-full"
      >
        <div className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Left column: Editorial positioning & CTAs */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C94B62]">
                {HERO_CONTENT.eyebrow}
              </p>

              <h1 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-[#171717] sm:text-5xl lg:text-[3.1rem] lg:leading-[1.08]">
                <LineReveal immediate delay={0.05} as="span" className="block pb-0.5">
                  {HERO_CONTENT.headlineLine1}
                </LineReveal>
                <LineReveal
                  immediate
                  delay={0.14}
                  as="span"
                  className="block text-[#C94B62] pb-0.5"
                >
                  {HERO_CONTENT.headlineLine2}
                </LineReveal>
              </h1>

              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[#171717]/82 sm:text-base">
                {HERO_CONTENT.description}
              </p>

              <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenContact("algemeen")}
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#C94B62] px-5 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors duration-200 hover:bg-[#171717] cursor-pointer"
                >
                  <span>{HERO_CONTENT.primaryCta}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href="#onze-aanpak"
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#171717]/28 bg-transparent px-5 py-3 text-sm font-semibold text-[#171717] transition-colors duration-200 hover:border-[#171717] hover:bg-[#171717] hover:text-[#F7F4EF]"
                >
                  <span>{HERO_CONTENT.secondaryCta}</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right column: Editorial Architectural Alignment Diagram */}
            <div ref={stageRef} className="lg:col-span-7 flex items-center justify-center">
              <div
                ref={compositionRef}
                aria-label="Architecturale uitlijning tussen Mensen, Processen en Data & AI"
                className="relative w-full max-w-[620px]"
              >
                {/* Architectural grid & SVG alignment axes */}
                <div className="relative px-2 py-4 sm:px-6 sm:py-6">
                  {/* Subtle architectural grid background */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 600 420"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <pattern
                        id="towson-arch-grid"
                        width="40"
                        height="40"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M 40 0 L 0 0 0 40"
                          fill="none"
                          stroke="#171717"
                          strokeOpacity="0.065"
                          strokeWidth="1"
                        />
                      </pattern>
                    </defs>
                    <rect width="600" height="420" fill="url(#towson-arch-grid)" />

                    {/* Corner registration marks */}
                    <path
                      d="M 1 16 L 1 1 L 16 1 M 584 1 L 599 1 L 599 16 M 1 404 L 1 419 L 16 419 M 584 419 L 599 419 L 599 404"
                      fill="none"
                      stroke="#171717"
                      strokeOpacity="0.22"
                      strokeWidth="1"
                    />

                    {/* Desktop alignment connection lines */}
                    <g className="hidden lg:block">
                      <line
                        ref={axisVerticalRef}
                        x1="300"
                        y1="38"
                        x2="300"
                        y2="382"
                        stroke="#C94B62"
                        strokeWidth="1.5"
                      />
                      <line
                        ref={axisDiag1Ref}
                        x1="100"
                        y1="84"
                        x2="500"
                        y2="336"
                        stroke="#171717"
                        strokeOpacity="0.28"
                        strokeWidth="1"
                        strokeDasharray="4 4"
                      />
                      <line
                        ref={axisDiag2Ref}
                        x1="500"
                        y1="84"
                        x2="100"
                        y2="336"
                        stroke="#171717"
                        strokeOpacity="0.28"
                        strokeWidth="1"
                        strokeDasharray="4 4"
                      />

                      {/* Subtle data points moving through the layers */}
                      <circle ref={dot1Ref} cx="300" cy="52" r="3.5" fill="#C94B62" />
                      <circle ref={dot2Ref} cx="120" cy="96" r="3" fill="#171717" />
                      <circle ref={dot3Ref} cx="480" cy="96" r="3" fill="#171717" />

                      {/* Expanding alignment ring */}
                      <circle
                        ref={centerRingRef}
                        cx="300"
                        cy="210"
                        r="18"
                        fill="none"
                        stroke="#C94B62"
                        strokeWidth="1.5"
                      />

                      {/* Centre convergence node formed on alignment */}
                      <g ref={centerNodeRef}>
                        <circle cx="300" cy="210" r="16" fill="#C94B62" />
                        <circle
                          cx="300"
                          cy="210"
                          r="11"
                          fill="none"
                          stroke="#F7F4EF"
                          strokeOpacity="0.5"
                          strokeWidth="1"
                        />
                        <circle cx="300" cy="210" r="3.5" fill="#F7F4EF" />
                      </g>
                    </g>
                  </svg>

                  {/* Mobile vertical alignment line */}
                  <div
                    aria-hidden="true"
                    className="lg:hidden absolute left-5 top-6 bottom-6 w-[1.5px] bg-[#C94B62]/50"
                  />

                  {/* Three Semi-Transparent Architectural Planes */}
                  <div className="relative z-10 space-y-5 sm:space-y-6 py-4">
                    {/* Layer 01: Mensen (Soft Blush semi-transparent plane) */}
                    <div
                      ref={layer1Ref}
                      onMouseEnter={() => setActiveLayer("mensen")}
                      onMouseLeave={() => setActiveLayer(null)}
                      className={`relative ml-6 lg:ml-0 border transition-colors duration-200 px-5 py-4 sm:px-7 sm:py-5 ${
                        activeLayer === "mensen"
                          ? "border-[#C94B62] bg-[#F1DEE2]/80"
                          : "border-[#171717]/22 bg-[#F1DEE2]/58"
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <div className="flex items-baseline gap-3">
                          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C94B62]">
                            01
                          </span>
                          <span className="text-lg font-bold tracking-[-0.015em] text-[#171717]">
                            {HERO_CONTENT.pillars[0].label}
                          </span>
                        </div>
                        <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#171717]/55">
                          Cultuur
                        </span>
                      </div>
                      <p
                        ref={desc1Ref}
                        className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#171717]/80"
                      >
                        {HERO_CONTENT.pillars[0].subtitle}
                      </p>
                    </div>

                    {/* Layer 02: Processen (Warm Ivory / Stone semi-transparent plane) */}
                    <div
                      ref={layer2Ref}
                      onMouseEnter={() => setActiveLayer("processen")}
                      onMouseLeave={() => setActiveLayer(null)}
                      className={`relative ml-6 lg:ml-0 border transition-colors duration-200 px-5 py-4 sm:px-7 sm:py-5 ${
                        activeLayer === "processen"
                          ? "border-[#C94B62] bg-[#F7F4EF]/90"
                          : "border-[#171717]/25 bg-[#F7F4EF]/74"
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <div className="flex items-baseline gap-3">
                          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C94B62]">
                            02
                          </span>
                          <span className="text-lg font-bold tracking-[-0.015em] text-[#171717]">
                            {HERO_CONTENT.pillars[1].label}
                          </span>
                        </div>
                        <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#171717]/55">
                          Besturing
                        </span>
                      </div>
                      <p
                        ref={desc2Ref}
                        className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#171717]/80"
                      >
                        {HERO_CONTENT.pillars[1].subtitle}
                      </p>
                    </div>

                    {/* Layer 03: Data & AI (Restrained Charcoal semi-transparent plane) */}
                    <div
                      ref={layer3Ref}
                      onMouseEnter={() => setActiveLayer("data-ai")}
                      onMouseLeave={() => setActiveLayer(null)}
                      className={`relative ml-6 lg:ml-0 border transition-colors duration-200 px-5 py-4 sm:px-7 sm:py-5 ${
                        activeLayer === "data-ai"
                          ? "border-[#C94B62] bg-[#171717]/95"
                          : "border-[#171717]/80 bg-[#171717]/88"
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <div className="flex items-baseline gap-3">
                          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C94B62]">
                            03
                          </span>
                          <span className="text-lg font-bold tracking-[-0.015em] text-[#F7F4EF]">
                            {HERO_CONTENT.pillars[2].label}
                          </span>
                        </div>
                        <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#F1DEE2]/80">
                          Architectuur
                        </span>
                      </div>
                      <p
                        ref={desc3Ref}
                        className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#F7F4EF]/90"
                      >
                        {HERO_CONTENT.pillars[2].subtitle}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Alignment Footer & Scrubbed Progress */}
                <div className="mt-3 px-2 sm:px-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
                    <span
                      ref={alignmentLabelRef}
                      className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C94B62]"
                    >
                      Besturing · Architectuur · Cultuur
                    </span>
                    <span className="hidden lg:inline text-[11px] font-medium text-[#171717]/55">
                      Scroll voor samenhang
                    </span>
                  </div>
                  <div className="hidden lg:block h-[1.5px] w-full bg-[#171717]/12 overflow-hidden">
                    <div
                      ref={progressBarRef}
                      className="h-full w-full bg-[#C94B62]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
