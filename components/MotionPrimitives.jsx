"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

/** 0..1 while the element travels from the bottom of the screen up into view. */
function useScrub(delay = 0) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 98%", "start 68%"] });
  const p = useTransform(scrollYProgress, (v) => {
    const d = Math.min(delay, 0.5);
    return Math.min(1, Math.max(0, (v - d) / (1 - d)));
  });
  return [ref, p];
}

export function LineReveal({ children, delay = 0, className = "", as = "div" }) {
  const still = useReducedMotion();
  const [ref, p] = useScrub(delay);
  const y = useTransform(p, [0, 1], ["105%", "0%"]);
  const Tag = motion[as] || motion.div;
  return (
    <span ref={ref} className="block overflow-hidden">
      <Tag style={still ? undefined : { y, opacity: p }} className={className}>{children}</Tag>
    </span>
  );
}

export function StaggerContainer({ children, className = "" }) {
  return <div className={className}>{children}</div>;
}

export function StaggerItem({ children, className = "" }) {
  const still = useReducedMotion();
  const [ref, p] = useScrub();
  const y = useTransform(p, [0, 1], [28, 0]);
  return (
    <div ref={ref} className={className}>
      <motion.div style={still ? undefined : { y, opacity: p }} className="h-full">{children}</motion.div>
    </div>
  );
}

export function ImageClipReveal({ children, className = "", delay = 0 }) {
  const still = useReducedMotion();
  const [ref, p] = useScrub(delay);
  const clipPath = useTransform(p, [0, 1], ["inset(8% 0% 8% 0%)", "inset(0% 0% 0% 0%)"]);
  const opacity = useTransform(p, (v) => 0.3 + v * 0.7);
  return (
    <div ref={ref} className={className}>
      <motion.div style={still ? undefined : { clipPath, opacity }}>{children}</motion.div>
    </div>
  );
}

/**
 * Thin SVG hairline that draws from left to right on scroll.
 */
export function DrawEditorialLine({
  className = "",
  color = "rgba(23, 23, 23, 0.16)",
  delay = 0,
}) {
  const prefersReduced = useReducedMotion();

  return (
    <svg
      aria-hidden="true"
      className={`w-full h-[1px] block overflow-visible ${className}`}
      preserveAspectRatio="none"
      viewBox="0 0 1200 2"
    >
      <motion.line
        x1="0"
        y1="1"
        x2="1200"
        y2="1"
        stroke={color}
        strokeWidth="1.5"
        initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.85, delay, ease: EDITORIAL_EASE }}
      />
    </svg>
  );
}
