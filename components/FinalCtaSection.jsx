"use client";

/** Reference "Lets work together": halftone glow, big title left, details and form right. */

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { FINAL_CTA, FOOTER_DATA } from "@/data/towsonData";
import { Asterisk, ArrowLink, PillButton } from "./DesignMarks";
import { LineReveal } from "./MotionPrimitives";

const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;
const FIELD = "w-full border-b border-[#F7F4EF]/20 bg-transparent py-3 text-[14px] placeholder:text-[#F7F4EF]/50 focus:border-[#C94B62] focus:outline-none";
const LABEL = "text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C94B62]";
const linkedIn = FOOTER_DATA.columns.flatMap((c) => c.links).find((l) => l.label === "LinkedIn");

export default function FinalCtaSection() {
  const [status, setStatus] = useState("");
  const sectionRef = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end end"] });
  const scale = useTransform(scrollYProgress, [0, 0.6, 1], [0.5, 1.15, 0.8]);
  const opacity = useTransform(scrollYProgress, (v) => (v < 0.6 ? 0.1 + (v / 0.6) * 0.75 : 0.85 - ((v - 0.6) / 0.4) * 0.45));

  async function send(e) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!ENDPOINT) return setStatus("Dit formulier is nog niet gekoppeld. Gebruik onze contactpagina hierboven.");
    setStatus("Bezig met versturen…");
    try {
      const res = await fetch(ENDPOINT, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("Bedankt, je bericht is verstuurd.");
    } catch {
      setStatus("Versturen is niet gelukt. Probeer het opnieuw.");
    }
  }

  return (
    <section ref={sectionRef} id="contact" aria-labelledby="final-cta-heading" className="relative overflow-hidden bg-[#141414] py-24 text-[#F7F4EF] sm:py-32">
      <motion.div aria-hidden="true" style={still ? undefined : { scale, opacity, originX: 0, originY: 0 }} className="halftone pointer-events-none absolute left-0 top-0 h-[640px] w-[620px]" />
      <div className="relative mx-auto grid max-w-[1200px] grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <div className="flex flex-col justify-between gap-12">
          <h2 id="final-cta-heading" className="text-[clamp(38px,4.8vw,72px)] font-normal uppercase leading-[1.04] tracking-[-0.04em]">
            <span className="sr-only">{FINAL_CTA.title}</span>
            <span aria-hidden="true">
              <LineReveal as="span" className="block">
                Klaar <Asterisk className="inline h-[0.62em] w-[0.62em] text-[#C94B62]" /> om AI
              </LineReveal>
              <LineReveal as="span" delay={0.1} className="block">te bespreken?</LineReveal>
            </span>
          </h2>
          <div aria-hidden="true" className="flex gap-3 text-[11px]">
            {["01", "02", "03"].map((n, i) => (
              <span key={n} className={`grid h-8 w-8 place-items-center rounded-full border ${i ? "border-[#F7F4EF]/30" : "border-[#C94B62] text-[#C94B62]"}`}>{n}</span>
            ))}
          </div>
        </div>

        <div className="lg:pt-24">
          <p className="max-w-[440px] text-[15px] leading-relaxed text-[#F7F4EF]/70">{FINAL_CTA.subtitle}</p>
          <div className="mt-8 grid grid-cols-2 gap-6">
            <div>
              <p className={LABEL}>Contact</p>
              <div className="mt-2 flex flex-col items-start gap-2">
                <ArrowLink href="https://towson.ai/contact/" external dark>Contactpagina</ArrowLink>
                <ArrowLink href={linkedIn.href} external dark>LinkedIn</ArrowLink>
              </div>
            </div>
            <div>
              <p className={LABEL}>Locatie</p>
              <p className="mt-2 text-[18px]">Towson, Vianen</p>
            </div>
          </div>
          <form onSubmit={send} className="mt-8">
            <input name="naam" required aria-label="Naam" placeholder="Wat is je naam?" className={FIELD} />
            <input name="email" type="email" required aria-label="E-mail" placeholder="Je e-mailadres" className={FIELD} />
            <textarea name="bericht" required rows={3} aria-label="Bericht" placeholder="Een paar woorden over je vraag" className={FIELD} />
            <div className="mt-6 flex flex-col items-end gap-3">
              <PillButton type="submit">Verstuur aanvraag</PillButton>
              <p role="status" className="text-right text-[13px] text-[#F7F4EF]/65">{status}</p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
