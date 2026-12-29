"use client";

/** Reference "Lets work together": halftone glow, big title left, details and form right. */

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { FINAL_CTA, FOOTER_DATA } from "@/data/towsonData";
import { Asterisk, ArrowLink, PillButton, nlRequired } from "./DesignMarks";
import { LineReveal } from "./MotionPrimitives";

// Backend comes later (their current site runs on PHP). Set NEXT_PUBLIC_CONTACT_ENDPOINT to that handler's URL;
// until then the form says it is not connected yet instead of pretending to send.
const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;
const FIELD = "w-full border-b border-[#F7F4EF]/20 bg-transparent py-2.5 text-[14px] placeholder:text-[#F7F4EF]/50 focus:border-[#C94B62] focus:outline-none";
const LABEL = "text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C94B62]";
const linkedIn = FOOTER_DATA.columns.flatMap((c) => c.links).find((l) => l.label === "LinkedIn");

function topicLabel(topic) {
  if (!topic || topic === "algemeen") return "Kennismakingsgesprek";
  if (topic.startsWith("Training:")) return topic;
  return `Gesprek met ${topic}`;
}

/** topic + requestId come from any "Boek een gesprek" / "Neem contact op met…" button on the page */
export default function FinalCtaSection({ topic, requestId = 0 }) {
  const [onderwerp, setOnderwerp] = useState("Kennismakingsgesprek");
  const nameRef = useRef(null);
  useEffect(() => {
    if (!requestId) return;
    setOnderwerp(topicLabel(topic));
    const t = setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 700); // after the scroll has arrived
    return () => clearTimeout(t);
  }, [topic, requestId]);
  const [status, setStatus] = useState("");
  const sectionRef = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end end"] });
  const scale = useTransform(scrollYProgress, [0, 0.6, 1], [0.5, 1.15, 0.8]);
  const opacity = useTransform(scrollYProgress, (v) => (v < 0.6 ? 0.1 + (v / 0.6) * 0.75 : 0.85 - ((v - 0.6) / 0.4) * 0.45));

  async function send(e) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!ENDPOINT) return setStatus("Dit formulier is nog niet gekoppeld. Gebruik voorlopig de contactpagina.");
    setStatus("Bezig met versturen…");
    try {
      const res = await fetch(ENDPOINT, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error);
      form.reset();
      setStatus("Bedankt, je bericht is verstuurd.");
    } catch (err) {
      setStatus(err?.message || "Versturen is niet gelukt. Probeer het opnieuw.");
    }
  }

  return (
    <section ref={sectionRef} id="contact" aria-labelledby="final-cta-heading" className="relative overflow-hidden bg-[#141414] py-14 text-[#F7F4EF] sm:py-16">
      <motion.div aria-hidden="true" style={still ? undefined : { scale, opacity, originX: 0, originY: 0 }} className="halftone pointer-events-none absolute left-0 top-0 h-[520px] w-[520px]" />
      <div className="relative mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:items-start">
        <div className="flex flex-col justify-start">
          <h2 id="final-cta-heading" className="text-[clamp(38px,4.8vw,72px)] font-normal leading-[1.04] tracking-[-0.04em]">
            <span className="sr-only">{FINAL_CTA.title}</span>
            <span aria-hidden="true">
              <LineReveal as="span" className="block">
                Klaar <Asterisk className="inline h-[0.62em] w-[0.62em] text-[#C94B62]" /> om AI
              </LineReveal>
              <LineReveal as="span" delay={0.1} className="block">voor jullie te laten werken?</LineReveal>
            </span>
          </h2>
        </div>

        <div className="lg:pt-1">
          <p className="max-w-[440px] text-[15px] leading-relaxed text-[#F7F4EF]/70">{FINAL_CTA.subtitle}</p>
          <div className="mt-5 grid grid-cols-2 gap-6">
            <div>
              <p className={LABEL}>Contact</p>
              <div className="mt-2 flex flex-col items-start gap-2">
                <ArrowLink href={linkedIn.href} external dark>LinkedIn</ArrowLink>
              </div>
            </div>
            <div>
              <p className={LABEL}>Locatie</p>
              <p className="mt-2 text-[15px] leading-relaxed text-[#F7F4EF]/85">Towson Nederland BV<br />Clarissenhof 5B, 4133 AB Vianen</p>
            </div>
          </div>
          <form onSubmit={send} className="mt-5">
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            {/* same fields as the contact form on towson.ai: naam, telefoonnummer, email, onderwerp, bericht */}
            <input ref={nameRef} name="naam" required {...nlRequired("Vul je naam in.")} aria-label="Naam" placeholder="Naam" className={FIELD} />
            <div className="grid grid-cols-1 gap-x-6 sm:grid-cols-2">
              <input name="email" type="email" required {...nlRequired("Vul een geldig e-mailadres in.")} aria-label="E-mail" placeholder="Email" className={FIELD} />
              <input name="telefoon" type="tel" aria-label="Telefoonnummer" placeholder="Telefoonnummer" className={FIELD} />
            </div>
            <input name="onderwerp" aria-label="Onderwerp" placeholder="Onderwerp" value={onderwerp} onChange={(e) => setOnderwerp(e.target.value)} className={FIELD} />
            <textarea name="bericht" required {...nlRequired("Schrijf kort je bericht.")} rows={2} aria-label="Bericht" placeholder="Bericht" className={FIELD} />
            <div className="mt-5 flex flex-col items-end gap-2">
              <PillButton type="submit">Verstuur aanvraag</PillButton>
              <p role="status" className="text-right text-[13px] text-[#F7F4EF]/65">{status}</p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}