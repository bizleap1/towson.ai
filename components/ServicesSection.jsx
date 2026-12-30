"use client";

/**
 * "Van een goede vraag naar een werkbare stap." — laid out as in the concept PDF:
 * four boxes in a 2×2 grid, each with a numbered rose circle on its top-left corner,
 * and the note underneath. Boxes are charcoal (client request).
 * Animation: when the grid comes into view the boxes rise in one after another, each circle pops in
 * with a small spin, and a thin rose line fills along the bottom of the box.
 */

import { motion, useReducedMotion } from "framer-motion";
import { SERVICES_SECTION } from "@/data/towsonData";
import { ArrowLink } from "./DesignMarks";
import { LineReveal } from "./MotionPrimitives";

const EASE = [0.22, 1, 0.36, 1];

export default function ServicesSection() {
  const still = useReducedMotion();
  const show = (delay) =>
    still ? {} : { initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.35 }, transition: { delayChildren: delay } };

  return (
    <section id="wat-we-doen" aria-labelledby="services-heading" className="bg-[#FBEFF1] py-20 text-[#171717] sm:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="services-heading" className="max-w-[760px] text-[clamp(32px,4.2vw,64px)] font-normal leading-[1.03] tracking-[-0.04em]">
            <LineReveal as="span">{SERVICES_SECTION.title}</LineReveal>
          </h2>
          <ArrowLink href="#onze-aanpak" className="shrink-0 text-[14px]">
            {SERVICES_SECTION.link}
          </ArrowLink>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2 md:gap-y-12 lg:mt-16">
          {SERVICES_SECTION.items.map((item, i) => (
            <motion.li
              key={item.number}
              {...show(0)}
              variants={{
                hidden: { opacity: 0, y: 40 },
                show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE, delay: (i % 2) * 0.12 + Math.floor(i / 2) * 0.08 } },
              }}
              className="group relative pt-5"
            >
              {/* numbered circle sitting on the top-left corner, as in the PDF */}
              <motion.span
                variants={{
                  hidden: { scale: 0, rotate: -120 },
                  show: { scale: 1, rotate: 0, transition: { type: "spring", stiffness: 260, damping: 16, delay: 0.25 + (i % 2) * 0.12 + Math.floor(i / 2) * 0.08 } },
                }}
                className="absolute left-5 top-0 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-[#C94B62] text-[14px] font-semibold text-[#FBEFF1] shadow-[0_8px_20px_-8px_rgba(201,75,98,0.7)] transition-transform duration-500 group-hover:scale-110"
              >
                {item.number}
              </motion.span>

              <div className="relative h-full overflow-hidden rounded-[12px] bg-[#171717] px-6 pb-8 pt-12 text-[#F7F4EF] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 sm:px-8 sm:pt-14">
                <h3 className="text-[clamp(22px,2vw,30px)] font-normal leading-[1.1] tracking-[-0.025em]">{item.title}</h3>
                <p className="mt-3 max-w-[520px] text-[15px] leading-relaxed text-[#F7F4EF]/65 sm:text-[16px]">{item.description}</p>
                <motion.span
                  aria-hidden="true"
                  variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.9, ease: EASE, delay: 0.45 + (i % 2) * 0.12 + Math.floor(i / 2) * 0.08 } } }}
                  className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-[#C94B62]"
                />
              </div>
            </motion.li>
          ))}
        </ol>

        <motion.p
          initial={still ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-10 text-[15px] leading-relaxed text-[#171717]/65"
        >
          {SERVICES_SECTION.intro}
        </motion.p>
      </div>
    </section>
  );
}