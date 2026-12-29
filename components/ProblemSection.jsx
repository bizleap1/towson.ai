"use client";

/**
 * Transition out of the diagram section: the dark centre where the three circles overlap opens up like a lens
 * and fills the screen, while the three brand shapes split apart from that centre and drift away.
 * Then "HERKENBAAR? / AI is er al." fades in line by line. The screen is pinned while this plays.
 */

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring, useMotionValueEvent, useReducedMotion, useTransform } from "framer-motion";
import { PROBLEM_SECTION } from "@/data/towsonData";
import { Asterisk, ArrowLink, PillButton, PillarShape, PILLAR_COLOURS, PILLAR_KINDS } from "./DesignMarks";

const rand = (n) => Math.abs(Math.sin(n * 127.1 + 311.7) * 43758.5453) % 1;
const clamp = (v) => Math.min(1, Math.max(0, v));
const range = (v, a, b) => clamp((v - a) / (b - a));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (t) => t * t * (3 - 2 * t);
const ANIM_END = 0.42; // share of the pinned scroll used by the lens transition

// Ball paths measured from the reference frames: x, then y at each moment in TIMES (0..1 of the screen)
const TIMES = [6.0, 6.5, 7.0, 8.0, 8.75, 9.5, 10.0, 10.7];
const BALLS = [
  [0.04, [0.56, 0.62, 0.63, 0.43, 0.02, 0.18, 0.72, 1.35]],
  [0.16, [-0.2, 0.1, 0.11, -0.06, 0.12, 0.42, 1.04, 1.5]],
  [0.23, [0.8, 0.76, 0.78, 0.52, 0.21, 0.26, 0.44, 1.2]],
  [0.35, [0.42, 0.6, 0.63, 0.52, 0.45, 0.24, 0.95, 1.4]],
  [0.42, [0.42, 0.47, 0.45, 0.12, -0.1, 0.2, 0.8, 1.3]],
  [0.55, [-0.15, 0.24, 0.4, 0.48, 0.45, 0.37, 0.44, 1.15]],
  [0.67, [0.43, 0.6, 0.63, 0.51, 0.21, -0.02, 0.6, 1.4]],
  [0.73, [-0.1, 0.23, 0.22, 0.23, 0.11, 0.19, 0.9, 1.35]],
  [0.86, [0.17, 0.34, 0.38, 0.28, 0.02, 0.3, 1.1, 1.5]],
];

// Catmull-Rom through the keyframes, so a ball never stops dead at one
function path(ys, t) {
  let i = 0;
  while (i < TIMES.length - 2 && t > TIMES[i + 1]) i++;
  const u = range(t, TIMES[i], TIMES[i + 1]);
  const p0 = ys[Math.max(0, i - 1)], p1 = ys[i], p2 = ys[i + 1], p3 = ys[Math.min(ys.length - 1, i + 2)];
  return 0.5 * (2 * p1 + (p2 - p0) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u * u + (3 * p1 - p0 - 3 * p2 + p3) * u * u * u);
}

/** t = time in the reference video, 6 to 12 */
function draw(ctx, W, H, t) {
  const u = Math.max(0.45, Math.min(W, 1440) / 1280);
  const side = 80 * u;
  const r = 32 * u;
  const grey = "#171717";
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, W, H);

  // blocks stretch into columns, then the columns close up into one flat dark screen
  const cols = 16, cw = W / cols;
  for (let i = 0; i < cols; i++) {
    const appear = ease(range(t, 6.1 + rand(i + 3) * 0.5, 6.6 + rand(i + 3) * 0.5));
    if (!appear) continue;
    const grow = ease(range(t, 7.5 + rand(i + 5) * 0.4, 9.0 + rand(i + 7) * 0.25));
    const mid = H * (0.45 + rand(i + 11) * 0.35);
    const top = lerp(mid - (side / 2) * appear, 0, grow);
    const bottom = lerp(mid + (side / 2) * appear, H, grow);
    ctx.fillStyle = grow > 0.98 ? grey : "#1b1b1b";
    ctx.globalAlpha = appear;
    ctx.fillRect(i * cw + lerp(cw * 0.1, 0, grow), top, lerp(cw * 0.8, cw + 1, grow), bottom - top);
  }
  ctx.globalAlpha = 1;

  // tumbling squares drift up and to the left, then fade
  const inT = ease(range(t, 9.3, 9.9)), outT = ease(range(t, 11.0, 11.9));
  if (inT && outT < 1) {
    for (let i = 0; i < 30; i++) {
      const s = side * (0.45 + rand(i + 20) * 0.35);
      const k = t - 9.3;
      ctx.save();
      ctx.globalAlpha = inT * (1 - outT);
      ctx.translate(rand(i + 22) * W * 1.4 - k * W * 0.14, rand(i + 23) * H * 1.5 - k * H * (0.18 + rand(i + 24) * 0.1));
      ctx.rotate(rand(i + 25) * 3 + k * (rand(i + 26) - 0.5) * 1.6);
      ctx.fillStyle = "#222";
      ctx.fillRect(-s / 2, -s / 2, s, s);
      ctx.restore();
    }
  }

  // the single white bar that flips past
  const bar = range(t, 10.2, 11.1);
  if (bar > 0 && bar < 1) {
    ctx.save();
    ctx.translate(lerp(0.8, 0.4, bar) * W, lerp(0.25, 1.15, bar * bar) * H);
    ctx.rotate(-0.9 + bar * 2.4);
    ctx.fillStyle = "#F7F4EF";
    ctx.fillRect(-side * 0.4, -side * 0.22, side * 0.8, side * 0.44);
    ctx.restore();
  }

  BALLS.forEach(([bx, ys], i) => {
    const pop = ease(range(t, 6.0 + i * 0.03, 6.35 + i * 0.03));
    const x = bx * W, y = path(ys, t) * H;
    ctx.globalAlpha = pop * (1 - range(t, 7.6, 8.4));
    ctx.fillStyle = "#222";
    ctx.fillRect(x - r, y, r * 2, r * 2);
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#F7F4EF";
    ctx.beginPath();
    ctx.arc(x, y, r * pop, 0, Math.PI * 2);
    ctx.fill();
  });
}

// end positions in the left column (desktop) / top-right corner (phone), lined up with the heading lines
const SIDE = [
  { x: 6, y: 30 },
  { x: 10, y: 44 },
  { x: 5, y: 58 },
];
const SIDE_MOBILE = [
  { x: 74, y: 12 },
  { x: 82, y: 12 },
  { x: 90, y: 12 },
];

function ShapeToSide({ kind, colour, i, split, origin, scale, rotate }) {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const set = () => setMobile(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);
  const end = (mobile ? SIDE_MOBILE : SIDE)[i];
  // small spread first (they split apart), then the glide to the side
  const spread = [[-9, -6], [9, -4], [0, 9]][i];
  const left = useTransform(split, (t) => {
    const a = Math.min(1, t * 2.2), b = Math.max(0, (t - 0.35) / 0.65);
    const sx = origin.x + spread[0] * a;
    return `${sx + (end.x - sx) * b}%`;
  });
  const top = useTransform(split, (t) => {
    const a = Math.min(1, t * 2.2), b = Math.max(0, (t - 0.35) / 0.65);
    const sy = origin.y - 10 + spread[1] * a;
    return `${sy + (end.y - sy) * b}%`;
  });
  return (
    <motion.span className="absolute" style={{ left, top, scale, rotate, translateX: "-50%", translateY: "-50%" }}>
      <PillarShape kind={kind} colour={colour} className="h-12 w-12 sm:h-14 sm:w-14" />
    </motion.span>
  );
}

export default function ProblemSection({ onOpenContact }) {
  const [active, setActive] = useState(0); // which problem the 3-dot pager shows
  const sectionRef = useRef(null);
  const still = useReducedMotion();
  const [started, setStarted] = useState(false);
  const [covering, setCovering] = useState(false);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });

  // the spring turns wheel steps into one continuous motion
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.4, restDelta: 0.0001 });

  const render = () => {
    const p = smooth.get();
    const raw = scrollYProgress.get();
    setStarted(raw > 0);
    setCovering(raw > 0 && p < ANIM_END); // hide the navbar while the transition runs
  };
  useMotionValueEvent(smooth, "change", () => !still && render());
  useMotionValueEvent(scrollYProgress, "change", () => !still && render());

  useEffect(() => {
    if (still) return;
    const onResize = () => render();
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [still]);

  // the pager steps through the three problems on its own, like the reference slider
  useEffect(() => {
    if (still) return;
    const id = setTimeout(() => setActive((i) => (i + 1) % PROBLEM_SECTION.points.length), 2400);
    return () => clearTimeout(id);
  }, [still, active]); // restarts after every change, so a click gets a full 2.4 s before it moves on

  // pure fade, one after another, driven by scroll
  const useFade = (from) => {
    const opacity = useTransform(smooth, (v) => ease(range(v, from, from + 0.07)));
    return still ? undefined : { opacity };
  };
  const line1 = useFade(0.44), line2 = useFade(0.47), line3 = useFade(0.5);
  const deco = useFade(0.46), intro = useFade(0.53), link = useFade(0.55), bottom = useFade(0.58);

  // lens: grows from the centre of the diagram (left column on desktop, lower middle on phones)
  // the diagram scrolls up while this section takes over, so the lens centre moves up with it
  // (this section's pinned scroll is 220vh: 320vh tall minus the 100vh overlap)
  const [origin, setOrigin] = useState({ x: 27, y: 53 });
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const set = () => setOrigin(mq.matches ? { x: 27, y: 53 } : { x: 50, y: 70 });
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);
  const lens = useTransform(smooth, (v) => {
    // leaving: the bottom edge lifts as one even arc across the full width (dark dome), into "Wat we doen"
    if (v > 0.86) {
      const k = ease(range(v, 0.86, 1));
      return `ellipse(78% ${(150 - k * 58).toFixed(2)}% at 50% 0%)`;
    }
    const t = ease(range(v, 0, ANIM_END));
    if (t >= 1) return "none";
    const follow = Math.min(v, ANIM_END) * 220; // lens centre moves up with the diagram only while it opens
    return `circle(${(t * 160).toFixed(2)}% at ${origin.x}% ${(origin.y - follow).toFixed(2)}%)`;
  });
  // the three shapes start stacked on the lens centre (big), split apart, then glide into the left column
  // where they stay as the section's side marks, lined up with the three heading lines
  const split = useTransform(smooth, (v) => ease(range(v, 0.02, ANIM_END + 0.06)));
  const shapeFade = useTransform(smooth, (v) => Math.min(1, range(v, 0, 0.05) * 1.2));
  const shapeScale = useTransform(split, (t) => 2.2 - t * 1.5);
  const shapeRotate = useTransform(split, (t) => t * 180);

  return (
    <section ref={sectionRef} aria-labelledby="problem-heading" className={`relative text-[#F7F4EF] ${still ? "bg-[#171717]" : ""} ${still ? "" : "-mt-[100svh] h-[320vh]"}`}>
      <motion.div
        style={still ? undefined : { clipPath: lens, WebkitClipPath: lens }}
        className={`${still ? "relative min-h-svh" : "sticky top-0 h-svh"} overflow-hidden bg-[#171717] ${covering ? "z-50" : "z-10"} ${still || started ? "" : "invisible"}`}
      >
        {!still && (
          <motion.div aria-hidden="true" style={{ opacity: shapeFade }} className="pointer-events-none absolute inset-0">
            {PILLAR_KINDS.map((k, i) => (
              <ShapeToSide key={k} kind={k} colour={PILLAR_COLOURS[i]} i={i} split={split} origin={origin} scale={shapeScale} rotate={shapeRotate} />
            ))}
          </motion.div>
        )}


        <div className="relative mx-auto flex h-full max-w-[1220px] flex-col justify-center px-5 pt-16 sm:px-8 lg:pl-24">
          {/* "HERKENBAAR?" label from the concept, fades in with the first heading line */}
          <motion.p style={line1} className="mb-4 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F7F4EF]/60 sm:mb-6 sm:pl-16">
            <span aria-hidden="true" className="h-[1px] w-6 bg-[#C94B62]" />
            {PROBLEM_SECTION.eyebrow}
          </motion.p>
          <h2 id="problem-heading" className="text-[clamp(38px,min(6vw,10.5svh),96px)] font-normal leading-[1.02] tracking-[-0.03em]">
            <motion.span style={line1} className="flex items-center gap-[0.25em] sm:pl-16">
              <Asterisk className="h-[0.7em] w-[0.7em] shrink-0 text-[#C94B62]" />
              {PROBLEM_SECTION.title}
            </motion.span>
            <motion.span style={line2} className="block text-right text-[#C94B62] sm:pr-10">Een gezamenlijke aanpak</motion.span>
            <motion.span style={line3} className="block text-right">niet altijd.</motion.span>
          </h2>

          <div className="mt-6 flex flex-col gap-8 lg:mt-[min(3svh,28px)] lg:grid lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="lg:col-span-4 lg:col-start-9">
              <motion.div style={intro} className="max-w-[390px]">
                <p className="text-[15px] leading-relaxed text-[#F7F4EF]/75 sm:text-[16px]">{PROBLEM_SECTION.intro}</p>
              </motion.div>
              <motion.div style={link} className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-4">
                <ArrowLink href="#wat-we-doen" dark>{PROBLEM_SECTION.link}</ArrowLink>
                <PillButton onClick={() => onOpenContact?.("algemeen")} className="!h-11 whitespace-nowrap !px-6 !text-[14px]">
                  {PROBLEM_SECTION.button}
                </PillButton>
              </motion.div>
            </div>

            {/* bottom row from the reference: pager in the middle, short text under it, pill button right */}
            <motion.div style={bottom} className="relative z-20 lg:col-span-4 lg:col-start-4 lg:row-start-1">
              <div className="min-w-0">
                <div role="tablist" aria-label="Herkenbare situaties" className="flex items-center gap-1">
                  {PROBLEM_SECTION.points.map((point, i) => (
                    <button
                      key={point.number}
                      type="button"
                      role="tab"
                      aria-selected={active === i}
                      aria-label={point.title}
                      onClick={() => setActive(i)}
                      className="group flex h-11 w-11 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-[#C94B62]"
                    >
                      {/* 44px click area, the visible dot grows when active */}
                      <span
                        className={`flex items-center justify-center rounded-full text-[12px] font-semibold transition-all duration-300 ${active === i ? "h-9 w-9 bg-[#C94B62] text-[#F7F4EF]" : "h-3 w-3 bg-[#F7F4EF]/30 text-transparent group-hover:h-4 group-hover:w-4 group-hover:bg-[#F7F4EF]/70"
                          }`}
                      >
                        {active === i ? i + 1 : ""}
                      </span>
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setActive((i) => (i + 1) % PROBLEM_SECTION.points.length)}
                  className="relative mt-2 block min-h-[60px] max-w-[380px] cursor-pointer pl-1 text-left"
                  aria-live="polite"
                  aria-label="Volgende situatie"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={active}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <p className="text-[15px] font-medium text-[#F7F4EF]">{PROBLEM_SECTION.points[active].title}</p>
                      <p className="mt-1 text-[14px] leading-relaxed text-[#F7F4EF]/65">{PROBLEM_SECTION.questions[active]}</p>
                    </motion.div>
                  </AnimatePresence>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}