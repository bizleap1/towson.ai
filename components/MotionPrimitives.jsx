"use client";

import { motion, useReducedMotion } from "framer-motion";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

/**
 * Line-by-line / text-mask reveal for headings and key phrases.
 */
export function LineReveal({
  children,
  delay = 0,
  className = "",
  as = "div",
  immediate = false,
}) {
  const prefersReduced = useReducedMotion();
  const Tag = motion[as] || motion.div;

  if (prefersReduced) {
    const PlainTag = as;
    return <PlainTag className={className}>{children}</PlainTag>;
  }

  return (
    <span className="block overflow-hidden">
      <Tag
        initial={{ y: "105%", opacity: 0 }}
        {...(immediate
          ? { animate: { y: "0%", opacity: 1 } }
          : {
              whileInView: { y: "0%", opacity: 1 },
              viewport: { once: true, amount: "some" },
            })}
        transition={{
          duration: 0.65,
          delay,
          ease: EDITORIAL_EASE,
        }}
        className={className}
      >
        {children}
      </Tag>
    </span>
  );
}

/**
 * Staggered container for section entrances.
 */
export function StaggerContainer({
  children,
  className = "",
  stagger = 0.09,
  delayChildren = 0.05,
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Individual staggered item.
 */
export function StaggerItem({ children, className = "" }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, ease: EDITORIAL_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Clip-path reveal for editorial images and portraits.
 */
export function ImageClipReveal({ children, className = "", delay = 0 }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ clipPath: "inset(8% 0% 8% 0%)", opacity: 0.4 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.75, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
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
