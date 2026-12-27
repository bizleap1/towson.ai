"use client";

/**
 * Reference 0:05–0:14. The screen pins while you scroll: white balls on black, grey columns rise
 * and fill the screen, balls drop out, squares tumble away. Then the text fades in line by line.
 */

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent, useReducedMotion, useTransform } from "framer-motion";
import { PROBLEM_SECTION } from "@/data/towsonData";
import { Asterisk, ArrowLink, PillButton } from "./DesignMarks";

const rand = (n) => Math.abs(Math.sin(n * 127.1 + 311.7) * 43758.5453) % 1;
const clamp = (v) => Math.min(1, Math.max(0, v));
const range = (v, a, b) => clamp((v - a) / (b - a));
const ANIM_END = 0.55; // share of the pinned scroll used by the canvas animation

// ball positions taken from the reference frames (0..1 of the screen)
const BALLS = [[0.04, 0.58], [0.16, 0.07], [0.23, 0.76], [0.35, 0.58], [0.42, 0.43], [0.55, 0.45], [0.67, 0.58], [0.73, 0.13], [0.86, 0.33], [0.96, 0.4]];

function draw(ctx, W, H, a) {
  const u = Math.min(W, 1280) / 1280;
  const square = Math.max(34, 80 * u);
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, W, H);

  // columns grow out of the middle until the whole screen is dark grey
  const cols = 16, cw = W / cols;
  ctx.fillStyle = "#171717";
  for (let i = 0; i < cols; i++) {
    const g = range(a, 0.2 + rand(i + 3) * 0.14, 0.5 + rand(i + 7) * 0.1);
    if (!g) continue;
    const mid = H * (0.3 + rand(i + 11) * 0.4);
    const top = mid * (1 - g);
    ctx.fillRect(i * cw, top, cw + 1, mid + (H - mid) * g - top);
  }

  // scattered squares: they appear, later tumble and fade
  const tumble = range(a, 0.62, 1);
  for (let i = 0; i < 34; i++) {
    const s = square * (0.6 + rand(i + 20) * 0.5);
    ctx.save();
    ctx.globalAlpha = range(a, rand(i + 21) * 0.25, rand(i + 21) * 0.25 + 0.08) * (1 - range(a, 0.8, 0.98));
    ctx.translate(rand(i + 22) * W, rand(i + 23) * H + (a * 0.25 + tumble * 0.3) * H * (rand(i + 24) - 0.3));
    ctx.rotate(tumble * (rand(i + 25) - 0.5) * 3);
    ctx.fillStyle = "#222";
    ctx.fillRect(-s / 2, -s / 2, s, s);
    ctx.restore();
  }

  // white balls, each with a grey block under it
  const r = Math.max(13, 32 * u);
  BALLS.forEach(([bx, by], i) => {
    const bob = Math.sin(a * 22 + i * 1.7) * 0.06;
    const rise = range(a, 0.3, 0.6);
    const drop = range(a, 0.6 + rand(i + 40) * 0.07, 0.82 + rand(i + 41) * 0.07);
    const x = bx * W;
    let y = (by * (1 - rise) + (0.08 + rand(i + 42) * 0.22) * rise + bob) * H;
    y += drop * drop * (H * 1.1);
    ctx.fillStyle = "rgba(247,244,239,0.1)";
    ctx.globalAlpha = 1 - range(a, 0.4, 0.6);
    ctx.fillRect(x - r, y, r * 2, r * 2);
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#F7F4EF";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  });
}

export default function ProblemSection({ onOpenContact }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const still = useReducedMotion();
  const [started, setStarted] = useState(false);
  const [covering, setCovering] = useState(false);
  const [active, setActive] = useState(0);
  const points = PROBLEM_SECTION.points;
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });

  const render = (p) => {
    const c = canvasRef.current;
    if (!c) return;
    const { width, height } = c.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (c.width !== Math.round(width * dpr) || c.height !== Math.round(height * dpr)) {
      c.width = Math.round(width * dpr);
      c.height = Math.round(height * dpr);
    }
    const ctx = c.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw(ctx, width, height, clamp(p / ANIM_END));
    c.style.opacity = p >= ANIM_END ? 0 : 1;
    setActive(Math.round(clamp((p - 0.78) / 0.2) * (points.length - 1)));
    setStarted(p > 0); // hard cut from the shapes screen, no scrolling seam
    setCovering(p > 0 && p < ANIM_END); // hide the navbar while the animation runs
  };
  useMotionValueEvent(scrollYProgress, "change", (p) => !still && render(p));

  useEffect(() => {
    if (still) return;
    const onResize = () => render(scrollYProgress.get());
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [still]);

  // pure fade, one after another, driven by scroll
  const useFade = (from) => {
    const opacity = useTransform(scrollYProgress, (v) => range(v, from, from + 0.05));
    return still ? undefined : { opacity };
  };
  const link = useFade(0.56), deco = useFade(0.57), line1 = useFade(0.58), line2 = useFade(0.61), line3 = useFade(0.64);
  const intro = useFade(0.67), numbers = useFade(0.7), bottom = useFade(0.72);
  const drift = useTransform(scrollYProgress, [0.55, 1], [30, -30]);

  // clicking a number scrolls to that point
  const goTo = (i) => {
    if (still) return setActive(i);
    const el = sectionRef.current;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (el.offsetHeight - window.innerHeight) * (0.78 + (i / (points.length - 1)) * 0.2), behavior: "smooth" });
  };

  return (
    <section ref={sectionRef} aria-labelledby="problem-heading" className={`relative text-[#F7F4EF] ${still ? "bg-[#171717]" : ""} ${still ? "" : "-mt-[100svh] h-[550vh]"}`}>
      <div className={`${still ? "relative min-h-svh" : "sticky top-0 h-svh"} overflow-hidden bg-[#171717] ${covering ? "z-50" : "z-10"} ${still || started ? "" : "invisible"}`}>
        {!still && <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />}

        {/* dots and bars down the left side */}
        <motion.div style={deco} aria-hidden="true" className="pointer-events-none absolute inset-0 hidden sm:block">
          {[["1%", "20%"], ["9%", "27%"], ["2%", "40%"], ["12%", "56%"], ["9%", "82%"], ["3%", "72%"]].map(([left, top], i) => (
            <motion.span key={i} className="absolute flex items-center" style={{ left, top, y: still || i % 2 ? 0 : drift }}>
              <span className="-mr-4 h-7 w-16 bg-[#F7F4EF]/[0.05]" />
              <span className="h-7 w-7 rounded-full bg-[#F7F4EF]" />
            </motion.span>
          ))}
        </motion.div>

        <div className="relative mx-auto flex h-full max-w-[1000px] flex-col justify-center px-5 pt-16 sm:px-8">
          <h2 id="problem-heading" className="text-[clamp(30px,4.6vw,66px)] font-normal leading-[1.18] tracking-[-0.03em]">
            <motion.span style={line1} className="flex items-center gap-[0.25em] sm:pl-20">
              <Asterisk className="h-[0.7em] w-[0.7em] shrink-0 text-[#C94B62]" />
              {PROBLEM_SECTION.title}
            </motion.span>
            <motion.span style={line2} className="block text-right text-[#C94B62] sm:pr-10">Een gezamenlijke aanpak</motion.span>
            <motion.span style={line3} className="block text-right">niet altijd.</motion.span>
          </h2>

          <motion.div style={intro} className="ml-auto mt-4 max-w-[360px]">
            <p className="text-[13px] leading-relaxed text-[#F7F4EF]/65">{PROBLEM_SECTION.intro}</p>
          </motion.div>
          <motion.div style={link} className="ml-auto mt-3 w-full max-w-[360px]">
            <ArrowLink href="#wat-we-doen" dark>Onze diensten</ArrowLink>
          </motion.div>

          <motion.div style={numbers} className="mt-8 flex justify-center gap-3">
            {points.map((p, i) => (
              <button key={p.number} type="button" onClick={() => goTo(i)} aria-label={p.title} aria-pressed={i === active}
                className={`h-8 w-8 cursor-pointer rounded-full text-[12px] ${i === active ? "bg-[#C94B62] text-white" : "text-[#F7F4EF]/40"}`}>
                {i + 1}
              </button>
            ))}
          </motion.div>
          <motion.div style={bottom} className="mt-5 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center sm:pl-16">
            <p className="min-h-[84px] max-w-[460px] text-[14px] leading-relaxed text-[#F7F4EF]/65">
              <strong className="block font-medium text-[#F7F4EF]">{points[active].title}</strong>
              {points[active].description}
            </p>
            <PillButton onClick={() => onOpenContact?.("algemeen")}>Boek een gesprek</PillButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}