"use client";

/**
 * One illustration per kenniscentrum doc, in the brand style (rose / amber / blue on dark, thin light lines).
 *   de-3-grootste-ai-fouten…      three numbered stepping stones, the path breaks at each, then a solid route
 *   de-ai-act-komt-eraan…         the four AI Act risk levels as a stacked pyramid
 *   ai-first-aid-kit              a first-aid cross made of prompt lines
 *   prompt-engineering-cheat…     a cheat-sheet page with a download arrow
 */

import { motion, useReducedMotion } from "framer-motion";
import { DotMatrix } from "./DesignMarks";

const ROSE = "#C94B62";
const AMBER = "#EE9E29";
const BLUE = "#337DC7";
const LINE = "rgba(247,244,239,0.45)";
const EASE = [0.22, 1, 0.36, 1];

function Mistakes({ a }) {
  const stones = [
    [90, 210, AMBER],
    [210, 150, BLUE],
    [330, 190, ROSE],
  ];
  return (
    <>
      <motion.path d="M40 240 C 70 230, 80 215, 90 210" stroke={LINE} strokeWidth="2" fill="none" strokeDasharray="5 7" {...a(0.2)} />
      <motion.path d="M90 210 C 140 190, 170 160, 210 150" stroke={LINE} strokeWidth="2" fill="none" strokeDasharray="5 7" {...a(0.4)} />
      <motion.path d="M210 150 C 260 140, 300 170, 330 190" stroke={LINE} strokeWidth="2" fill="none" strokeDasharray="5 7" {...a(0.6)} />
      <motion.path d="M330 190 C 380 220, 420 110, 470 80" stroke={ROSE} strokeWidth="3" fill="none" {...a(0.9)} />
      <path d="M458 72 L472 79 L462 92" stroke={ROSE} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {stones.map(([x, y, c], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="26" fill={c} />
          <text x={x} y={y + 7} textAnchor="middle" fontSize="20" fontWeight="600" fill="#171717">{i + 1}</text>
        </g>
      ))}
    </>
  );
}

function RiskPyramid({ a }) {
  const rows = [
    { w: 120, c: ROSE, label: "Unacceptable" },
    { w: 220, c: AMBER, label: "High" },
    { w: 320, c: BLUE, label: "Limited" },
    { w: 420, c: "rgba(247,244,239,0.25)", label: "Minimal" },
  ];
  return (
    <>
      {rows.map((r, i) => (
        <motion.g key={r.label} initial={a(0).initial ? { opacity: 0, y: 14 } : false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE, delay: 0.2 + (3 - i) * 0.12 }}>
          <rect x={260 - r.w / 2} y={40 + i * 56} width={r.w} height="44" rx="6" fill={r.c} />
          <text x="260" y={68 + i * 56} textAnchor="middle" fontSize="15" fontWeight="600" letterSpacing="1.5" fill={i === 3 ? "#F7F4EF" : "#171717"}>
            {r.label.toUpperCase()}
          </text>
        </motion.g>
      ))}
    </>
  );
}

function FirstAid({ a }) {
  return (
    <>
      <motion.rect x="200" y="60" width="120" height="180" rx="14" fill={ROSE} initial={a(0).initial ? { scale: 0.85, opacity: 0 } : false} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6, ease: EASE, delay: 0.2 }} style={{ transformOrigin: "260px 150px" }} />
      <motion.rect x="170" y="90" width="180" height="120" rx="14" fill={ROSE} initial={a(0).initial ? { scale: 0.85, opacity: 0 } : false} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6, ease: EASE, delay: 0.3 }} style={{ transformOrigin: "260px 150px" }} />
      {[120, 140, 160, 180].map((y, i) => (
        <motion.line key={y} x1="205" x2={i === 3 ? 270 : 315} y1={y} y2={y} stroke="#171717" strokeWidth="5" strokeLinecap="round" {...a(0.5 + i * 0.1)} />
      ))}
      <motion.circle cx="400" cy="90" r="16" fill="none" stroke={AMBER} strokeWidth="3" {...a(0.9)} />
      <motion.circle cx="120" cy="215" r="12" fill="none" stroke={BLUE} strokeWidth="3" {...a(1)} />
    </>
  );
}

function CheatSheet({ a }) {
  return (
    <>
      <rect x="170" y="40" width="180" height="230" rx="8" fill="#F7F4EF" />
      <rect x="170" y="40" width="180" height="34" rx="8" fill={BLUE} />
      {[100, 124, 148, 172, 196, 220].map((y, i) => (
        <motion.line key={y} x1="192" x2={i % 2 ? 300 : 328} y1={y} y2={y} stroke={i === 2 ? ROSE : "rgba(23,23,23,0.35)"} strokeWidth={i === 2 ? 6 : 5} strokeLinecap="round" {...a(0.3 + i * 0.08)} />
      ))}
      <motion.g initial={a(0).initial ? { y: -12, opacity: 0 } : false} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease: EASE, delay: 0.9 }}>
        <circle cx="380" cy="230" r="34" fill={ROSE} />
        <path d="M380 212 L380 244 M368 233 L380 245 L392 233" stroke="#F7F4EF" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </motion.g>
      <motion.rect x="100" y="80" width="40" height="40" rx="6" fill={AMBER} initial={a(0).initial ? { rotate: -20, opacity: 0 } : false} animate={{ rotate: 0, opacity: 1 }} transition={{ duration: 0.6, delay: 0.6 }} />
    </>
  );
}

const MAP = {
  "de-3-grootste-ai-fouten-in-organisaties-en-hoe-jij-ze-voorkomt": Mistakes,
  "de-ai-act-komt-eraan-is-jouw-organisatie-er-klaar-voor": RiskPyramid,
  "ai-first-aid-kit": FirstAid,
  "prompt-engineering-cheat-sheet": CheatSheet,
};

export default function DocVisual({ slug, className = "" }) {
  const still = useReducedMotion();
  const Shape = MAP[slug] || Mistakes;
  // line-drawing helper: paths draw themselves in
  const a = (delay) =>
    still ? {} : { initial: { pathLength: 0, opacity: 0 }, animate: { pathLength: 1, opacity: 1 }, transition: { duration: 0.9, ease: EASE, delay } };
  return (
    <div aria-hidden="true" className={`relative overflow-hidden bg-[#171717] ${className}`}>
      <DotMatrix className="absolute inset-0 text-[#F7F4EF]/[0.07]" />
      <div className="halftone pointer-events-none absolute -right-24 -top-24 h-[360px] w-[360px] opacity-40" />
      <svg viewBox="0 0 520 300" className="relative h-full w-full" preserveAspectRatio="xMidYMid meet">
        <Shape a={a} />
      </svg>
    </div>
  );
}
