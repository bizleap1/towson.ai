"use client";

/**
 * The diagram from slide 1 of the concept: Mensen / Processen / Data en AI as three overlapping circles,
 * with Lean Agile transformatie, Digitale Adoptie and Digitalisering processen where they meet.
 * Driven by scroll (progress 0..1 from the pinned section):
 *   0.00–0.35  the three circles slide in from apart and overlap
 *   0.30–0.50  icons and names appear
 *   0.48–0.72  the three connector lines draw outward
 *   0.62–0.85  the connector labels fade in
 */

import { motion, useTransform } from "framer-motion";
import { HERO_CONTENT } from "@/data/towsonData";

const LINE = "#2D5F7F";
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const seg = (p, a, b) => clamp01((p - a) / (b - a));

function PeopleIcon() {
    return (
        <g fill="none" stroke="#171717" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="0" cy="-16" r="7" />
            <path d="M-11 18 V0 a11 11 0 0 1 22 0 V18" />
            <circle cx="-20" cy="-10" r="5.5" />
            <path d="M-28 16 V4 a8 8 0 0 1 12 -6" />
            <circle cx="20" cy="-10" r="5.5" />
            <path d="M28 16 V4 a8 8 0 0 0 -12 -6" />
        </g>
    );
}

function GearIcon() {
    return (
        <g fill="none" stroke="#171717" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="0" cy="0" r="8" />
            {Array.from({ length: 8 }).map((_, i) => {
                const a = (i * Math.PI) / 4;
                return <line key={i} x1={Math.cos(a) * 13} y1={Math.sin(a) * 13} x2={Math.cos(a) * 18} y2={Math.sin(a) * 18} />;
            })}
            <circle cx="0" cy="0" r="13" />
            <path d="M-26 -8 a28 28 0 0 1 40 -18" />
            <path d="M26 8 a28 28 0 0 1 -40 18" />
            <path d="M12 -30 l3 4 -5 2" />
            <path d="M-12 30 l-3 -4 5 -2" />
        </g>
    );
}

function ChipIcon() {
    return (
        <g fill="none" stroke="#171717" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <rect x="-11" y="-30" width="22" height="18" rx="3" />
            <text x="0" y="-17" textAnchor="middle" fontSize="9" fontWeight="700" fill="#171717" stroke="none">AI</text>
            <line x1="-16" y1="-25" x2="-11" y2="-25" />
            <line x1="11" y1="-25" x2="16" y2="-25" />
            <path d="M0 -12 V-4 M0 -4 L-14 4 M0 -4 L14 4" />
            <ellipse cx="-14" cy="9" rx="10" ry="4" />
            <path d="M-24 9 v12 a10 4 0 0 0 20 0 v-12" />
            <ellipse cx="14" cy="9" rx="10" ry="4" />
            <path d="M4 9 v12 a10 4 0 0 0 20 0 v-12" />
        </g>
    );
}

export default function VennDiagram({ progress, still = false }) {
    const [mensen, processen, data] = HERO_CONTENT.pillars;
    const { top, left, right } = HERO_CONTENT.connectors;
    const P = (fn) => useTransform(progress, (p) => (still ? fn(1) : fn(p)));

    // circles: from apart to overlapping
    const m = P((p) => seg(p, 0, 0.35));
    const mx = useTransform(m, (v) => 120 + v * 95), my = useTransform(m, (v) => 150 + v * 65);
    const px = useTransform(m, (v) => 480 - v * 95), py = useTransform(m, (v) => 150 + v * 65);
    const dx = 300, dy = useTransform(m, (v) => 470 - v * 110);
    const circleOpacity = useTransform(m, (v) => 0.25 + v * 0.75);

    const icons = P((p) => seg(p, 0.3, 0.5));
    const lineDraw = P((p) => seg(p, 0.48, 0.72));
    const labels = P((p) => seg(p, 0.62, 0.85));
    const labelY = useTransform(labels, (v) => (1 - v) * 8);

    return (
        <svg viewBox="0 0 600 560" className="h-full w-full overflow-visible" role="img" aria-label={`${mensen}, ${processen} en ${data}, verbonden door ${top.join(" ")}, ${left.join(" ")} en ${right.join(" ")}`}>
            {/* connector lines: start exactly where the circles meet on the outside, like on the slide */}
            <motion.path d="M300 123 V58" stroke={LINE} strokeWidth="2.5" fill="none" style={{ pathLength: lineDraw }} />
            <motion.path d="M178 334 L104 410" stroke={LINE} strokeWidth="2.5" fill="none" style={{ pathLength: lineDraw }} />
            <motion.path d="M422 334 L496 410" stroke={LINE} strokeWidth="2.5" fill="none" style={{ pathLength: lineDraw }} />

            {/* circles, blended so the overlaps get their own colour like on the slide */}
            <g style={{ mixBlendMode: "multiply" }}>
                <motion.circle r="125" fill="#E07F84" style={{ cx: mx, cy: my, opacity: circleOpacity }} />
                <motion.circle r="125" fill="#FFDC73" style={{ cx: px, cy: py, opacity: circleOpacity }} />
                <motion.circle r="125" fill="#7FB4DE" style={{ cx: dx, cy: dy, opacity: circleOpacity }} />
            </g>

            {/* icons + names */}
            <motion.g style={{ opacity: icons }}>
                <g transform="translate(190 175)"><PeopleIcon /></g>
                <text x="190" y="232" textAnchor="middle" fontSize="17" fontWeight="500" fill="#171717">{mensen}</text>
                <g transform="translate(410 175)"><GearIcon /></g>
                <text x="410" y="232" textAnchor="middle" fontSize="17" fontWeight="500" fill="#171717">{processen}</text>
                <g transform="translate(300 400)"><ChipIcon /></g>
                <text x="300" y="452" textAnchor="middle" fontSize="17" fontWeight="500" fill="#171717">{data}</text>
            </motion.g>

            {/* connector labels */}
            <motion.g style={{ opacity: labels, y: labelY }} fontSize="16" fill="#171717" textAnchor="middle">
                <text x="300" y="24">{top[0]}</text>
                <text x="300" y="44">{top[1]}</text>
                <text x="92" y="436">{left[0]}</text>
                <text x="92" y="456">{left[1]}</text>
                <text x="510" y="436">{right[0]}</text>
                <text x="510" y="456">{right[1]}</text>
            </motion.g>
        </svg>
    );
}