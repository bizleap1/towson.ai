"use client";

/**
 * Brand visuals for the four "Wat we doen" cards, built from the hero's three circles
 * (rose = Mensen, amber = Processen, blue = Data en AI). Each one gently moves on a loop.
 *   01 Richting kiezen         - three options, one is picked and a line leads out of it
 *   02 Verantwoord organiseren - the three circles held in a calm grid with connecting lines
 *   03 Van idee naar praktijk  - a small outline idea grows step by step into a solid circle
 *   04 Mensen meenemen         - a group of circles moving together behind one leader
 */

import { motion, useReducedMotion } from "framer-motion";

const ROSE = "#C94B62";
const AMBER = "#EE9E29";
const BLUE = "#337DC7";
const INK = "#171717";

function useLoop(still) {
    // returns props for a soft repeating motion, or nothing when motion is reduced
    return (animate, duration = 6, delay = 0) =>
        still
            ? {}
            : { animate, transition: { duration, delay, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" } };
}

function Richting({ loop }) {
    return (
        <>
            <motion.path
                d="M210 150 C 270 150, 300 90, 360 80"
                fill="none"
                stroke={INK}
                strokeWidth="1.5"
                strokeDasharray="4 6"
                {...loop({ strokeDashoffset: [0, -40] }, 3)}
            />
            <motion.circle cx="360" cy="80" r="6" fill={INK} {...loop({ scale: [1, 1.4] }, 1.6)} style={{ transformOrigin: "360px 80px" }} />
            <motion.circle cx="110" cy="105" r="42" fill="none" stroke={AMBER} strokeWidth="2" {...loop({ cy: [105, 98] }, 5)} />
            <motion.circle cx="120" cy="205" r="34" fill="none" stroke={BLUE} strokeWidth="2" {...loop({ cy: [205, 212] }, 5.5)} />
            <motion.circle cx="190" cy="150" r="52" fill={ROSE} {...loop({ r: [52, 56] }, 4)} />
        </>
    );
}

function Organiseren({ loop }) {
    return (
        <>
            <motion.path
                d="M115 105 L205 195 L295 105"
                fill="none"
                stroke={INK}
                strokeWidth="1.5"
                {...loop({ pathLength: [0.6, 1] }, 4)}
            />
            <motion.circle cx="115" cy="105" r="30" fill={ROSE} {...loop({ scale: [1, 1.08] }, 4)} style={{ transformOrigin: "115px 105px" }} />
            <motion.circle cx="205" cy="195" r="30" fill={AMBER} {...loop({ scale: [1, 1.08] }, 4, 0.6)} style={{ transformOrigin: "205px 195px" }} />
            <motion.circle cx="295" cy="105" r="30" fill={BLUE} {...loop({ scale: [1, 1.08] }, 4, 1.2)} style={{ transformOrigin: "295px 105px" }} />
        </>
    );
}

function Praktijk({ loop }) {
    const steps = [
        { x: 70, r: 12, fill: "none" },
        { x: 140, r: 20, fill: "none" },
        { x: 225, r: 30, fill: AMBER },
        { x: 330, r: 46, fill: ROSE },
    ];
    return (
        <>
            <line x1="40" y1="150" x2="390" y2="150" stroke={INK} strokeWidth="1.2" opacity="0.4" />
            {steps.map((s, i) => (
                <motion.circle
                    key={s.x}
                    cx={s.x}
                    cy="150"
                    r={s.r}
                    fill={s.fill}
                    stroke={s.fill === "none" ? INK : "none"}
                    strokeWidth="1.5"
                    {...loop({ opacity: [0.35, 1] }, 1.4, i * 0.35)}
                />
            ))}
            <motion.circle cx="330" cy="150" r="60" fill="none" stroke={ROSE} strokeWidth="1.5" {...loop({ r: [52, 70], opacity: [0.8, 0] }, 2.4)} />
        </>
    );
}

function Mensen({ loop }) {
    const group = [
        [150, 95, 20, AMBER],
        [120, 160, 24, BLUE],
        [175, 215, 18, AMBER],
        [80, 225, 16, BLUE],
        [60, 110, 14, INK],
    ];
    return (
        <>
            <motion.g {...loop({ x: [0, 18] }, 5)}>
                {group.map(([x, y, r, c], i) => (
                    <circle key={i} cx={x} cy={y} r={r} fill="none" stroke={c} strokeWidth="2" />
                ))}
            </motion.g>
            <motion.g {...loop({ x: [0, 26] }, 5)}>
                <circle cx="270" cy="155" r="40" fill={ROSE} />
                <path d="M325 155 L375 155 M362 142 L375 155 L362 168" fill="none" stroke={INK} strokeWidth="1.5" />
            </motion.g>
        </>
    );
}

const VARIANTS = { "01": Richting, "02": Organiseren, "03": Praktijk, "04": Mensen };

export default function ServiceVisual({ number, className = "" }) {
    const still = useReducedMotion();
    const loop = useLoop(still);
    const Shape = VARIANTS[number] || Richting;
    return (
        <div className={`bg-[#FDF8F9] ${className}`}>
            <svg viewBox="0 0 430 300" className="h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
                <Shape loop={loop} />
            </svg>
        </div>
    );
}