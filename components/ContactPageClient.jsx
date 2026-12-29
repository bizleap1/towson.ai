"use client";

/**
 * /contact, in the same visual language as the homepage. Text from towson.ai/contact.
 *
 *   1. Opening: big heading that rises in line by line (like the hero), intro, and the three brand shapes
 *      (rose circle, amber tile, blue diamond) slowly floating on the right.
 *   2. One wide split card:
 *        left  = dark panel: "Klaar om AI met een mens te bespreken?", address, socials, halftone glow
 *        right = the form with underline fields (same style as the homepage contact block)
 *
 * Form: same fields as the live site (Naam, Telefoonnummer, Email, Onderwerp, Bericht).
 * "?onderwerp=..." fills the subject. Backend: set NEXT_PUBLIC_CONTACT_ENDPOINT to the PHP handler.
 */

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CONTACT_PAGE } from "@/data/towsonData";
import SubPageClient from "./SubPageClient";
import { Eyebrow, Asterisk, PillarShape, PILLAR_COLOURS, PILLAR_KINDS, DotMatrix, nlRequired } from "./DesignMarks";
import { LineReveal } from "./MotionPrimitives";

const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;
const EASE = [0.22, 1, 0.36, 1];
const LABEL = "text-[11px] font-semibold uppercase tracking-[0.14em] text-[#171717]/55 transition-colors group-focus-within:text-[#C94B62]";
const FIELD =
  "mt-1 w-full border-0 border-b border-[#171717]/20 bg-transparent px-0 py-2.5 text-[16px] text-[#171717] transition-colors focus:border-[#C94B62] focus:outline-none";

function Field({ id, label, children }) {
  return (
    <label htmlFor={id} className="group block">
      <span className={LABEL}>{label}</span>
      {children}
    </label>
  );
}

function ContactForm() {
  const [onderwerp, setOnderwerp] = useState("");
  const [status, setStatus] = useState({ state: "idle", text: "" });

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("onderwerp");
    if (q) setOnderwerp(q);
  }, []);

  async function send(e) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!ENDPOINT) {
      setStatus({ state: "error", text: "Dit formulier is nog niet gekoppeld. Probeer het later opnieuw." });
      return;
    }
    setStatus({ state: "sending", text: "" });
    try {
      const res = await fetch(ENDPOINT, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error();
      form.reset();
      setOnderwerp("");
      setStatus({ state: "sent", text: "Bedankt, je bericht is verstuurd." });
    } catch {
      setStatus({ state: "error", text: "Versturen is niet gelukt. Probeer het opnieuw." });
    }
  }

  return (
    <form onSubmit={send} className="space-y-7">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <Field id="c-naam" label="Naam">
        <input id="c-naam" name="naam" required autoComplete="name" className={FIELD} {...nlRequired("Vul je naam in.")} />
      </Field>
      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
        <Field id="c-email" label="Email">
          <input id="c-email" name="email" type="email" required autoComplete="email" className={FIELD} {...nlRequired("Vul een geldig e-mailadres in.")} />
        </Field>
        <Field id="c-telefoon" label="Telefoonnummer">
          <input id="c-telefoon" name="telefoon" type="tel" autoComplete="tel" className={FIELD} />
        </Field>
      </div>
      <Field id="c-onderwerp" label="Onderwerp">
        <input id="c-onderwerp" name="onderwerp" value={onderwerp} onChange={(e) => setOnderwerp(e.target.value)} className={FIELD} />
      </Field>
      <Field id="c-bericht" label="Bericht">
        <textarea id="c-bericht" name="bericht" required rows={4} className={`${FIELD} resize-none`} {...nlRequired("Schrijf kort je bericht.")} />
      </Field>
      <div className="flex flex-col-reverse gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p role="status" aria-live="polite" className={`text-[13px] ${status.state === "error" ? "text-[#C94B62]" : "text-[#171717]/60"}`}>
          {status.text}
        </p>
        <button
          type="submit"
          disabled={status.state === "sending"}
          className="inline-flex h-12 cursor-pointer items-center justify-center rounded-full bg-[#C94B62] px-9 text-[15px] font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#171717] disabled:cursor-wait disabled:opacity-70"
        >
          {status.state === "sending" ? "Bezig met versturen…" : "Verzenden"}
        </button>
      </div>
    </form>
  );
}

/** the three brand shapes floating slowly, like a small echo of the hero */
function FloatingShapes({ still }) {
  const items = [
    { kind: PILLAR_KINDS[0], colour: PILLAR_COLOURS[0], size: "h-24 w-24", pos: "left-[8%] top-[18%]", d: 0 },
    { kind: PILLAR_KINDS[1], colour: PILLAR_COLOURS[1], size: "h-16 w-16", pos: "left-[52%] top-[6%]", d: 0.8 },
    { kind: PILLAR_KINDS[2], colour: PILLAR_COLOURS[2], size: "h-20 w-20", pos: "left-[40%] top-[58%]", d: 1.6 },
  ];
  return (
    <div aria-hidden="true" className="relative hidden h-[200px] lg:block">
      <DotMatrix className="absolute right-0 top-4 h-40 w-56 text-[#171717]/15" />
      {items.map((it, i) => (
        <motion.div
          key={i}
          className={`absolute ${it.pos}`}
          initial={still ? false : { opacity: 0, scale: 0.6 }}
          animate={still ? { opacity: 1 } : { opacity: 1, scale: 1, y: [0, -14, 0] }}
          transition={
            still
              ? undefined
              : { opacity: { duration: 0.8, delay: 0.4 + i * 0.15 }, scale: { duration: 0.8, delay: 0.4 + i * 0.15, ease: EASE }, y: { duration: 6, delay: it.d, repeat: Infinity, ease: "easeInOut" } }
          }
        >
          <PillarShape kind={it.kind} colour={it.colour} className={it.size} />
        </motion.div>
      ))}
    </div>
  );
}

// Google's map (a cross-origin iframe) does not re-layout its own content when the window is resized,
// e.g. when switching to the phone view in Chrome DevTools: it stays drawn at the old size in a corner.
// Re-mounting it after a resize makes it fill the box again.
function useResizeKey() {
  const [key, setKey] = useState(0);
  useEffect(() => {
    let t = 0;
    let w = window.innerWidth;
    const onResize = () => {
      clearTimeout(t);
      t = setTimeout(() => {
        if (Math.abs(window.innerWidth - w) > 40) {
          w = window.innerWidth;
          setKey((k) => k + 1);
        }
      }, 300);
    };
    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", onResize);
    };
  }, []);
  return key;
}

function MapBox({ mapKey, rise }) {
  const box = useRef(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <motion.div
      ref={box}
      {...rise(0.1)}
      className="relative mt-6 h-[340px] w-full overflow-hidden rounded-[8px] border border-[#171717]/10 bg-[#F5E1E6] shadow-[0_30px_80px_-50px_rgba(23,23,23,0.35)] sm:h-[420px]"
    >
      {show && (
        <iframe
          key={mapKey}
          title="Kaart: Towson Nederland BV, Clarissenhof 5B, Vianen"
          src={CONTACT_PAGE.mapEmbed}
          width="100%"
          height="100%"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      )}
    </motion.div>
  );
}

export default function ContactPageClient() {
  const still = useReducedMotion();
  const mapKey = useResizeKey();
  const fade = (delay) => (still ? {} : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, ease: EASE, delay } });
  const rise = (delay) => (still ? {} : { initial: { opacity: 0, y: 40 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.2 }, transition: { duration: 0.9, ease: EASE, delay } });

  return (
    <SubPageClient>
      {/* 1. opening */}
      <section aria-labelledby="contact-heading" className="bg-[#FBEFF1] pt-8 text-[#171717] sm:pt-12">
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-end gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.div {...fade(0)}>
              <Eyebrow>{CONTACT_PAGE.eyebrow}</Eyebrow>
            </motion.div>
            <h1 id="contact-heading" className="mt-5 max-w-[760px] text-[clamp(34px,4.2vw,64px)] font-medium leading-[1.04] tracking-[-0.035em]">
              <LineReveal as="span">{CONTACT_PAGE.title}</LineReveal>
            </h1>
            <motion.p {...fade(0.35)} className="mt-5 max-w-[480px] text-[17px] leading-relaxed text-[#171717]/70">
              {CONTACT_PAGE.intro}
            </motion.p>
          </div>
          <div className="lg:col-span-5">
            <FloatingShapes still={still} />
          </div>
        </div>

        {/* 2. split card */}
        <div className="mx-auto mt-10 max-w-[1320px] px-5 pb-20 sm:mt-12 sm:px-8 lg:pb-24">
          <motion.div {...rise(0)} className="grid grid-cols-1 overflow-hidden rounded-[8px] shadow-[0_30px_80px_-40px_rgba(23,23,23,0.35)] lg:grid-cols-12">
            {/* left: dark panel */}
            <div className="relative overflow-hidden bg-[#171717] p-8 text-[#F7F4EF] sm:p-12 lg:col-span-5">
              <div aria-hidden="true" className="halftone pointer-events-none absolute -left-24 -top-24 h-[420px] w-[420px] opacity-60" />
              <div className="relative flex h-full flex-col">
                <Asterisk className="h-9 w-9 text-[#C94B62]" />
                <h2 className="mt-6 text-[clamp(28px,2.6vw,40px)] font-normal leading-[1.08] tracking-[-0.03em]">{CONTACT_PAGE.formTitle}</h2>
                <p className="mt-4 max-w-[360px] text-[15px] leading-relaxed text-[#F7F4EF]/65">{CONTACT_PAGE.formIntro}</p>

                <div className="mt-auto grid grid-cols-1 gap-8 pt-12 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C94B62]">Adres</p>
                    <address className="mt-3 text-[15px] not-italic leading-relaxed text-[#F7F4EF]/85">
                      {CONTACT_PAGE.company}
                      {CONTACT_PAGE.address.map((line) => (
                        <span key={line} className="block">{line}</span>
                      ))}
                    </address>
                    <a href={CONTACT_PAGE.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex border-b border-[#F7F4EF]/25 pb-0.5 text-[14px] font-medium transition-colors hover:border-[#C94B62] hover:text-[#C94B62]">
                      Route in Google Maps
                    </a>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C94B62]">Volg ons</p>
                    <ul className="mt-3 space-y-2">
                      {CONTACT_PAGE.socials.map((s) => (
                        <li key={s.label}>
                          <a href={s.href} target="_blank" rel="noopener noreferrer" className="border-b border-[#F7F4EF]/25 pb-0.5 text-[15px] transition-colors hover:border-[#C94B62] hover:text-[#C94B62]">
                            {s.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* right: form */}
            <div className="bg-white/70 p-8 sm:p-12 lg:col-span-7">
              <ContactForm />
            </div>
          </motion.div>

          {/* map, like on the live contact page: normal colours, interactive, rounded to match the card */}
          <MapBox mapKey={mapKey} rise={rise} />
        </div>
      </section>
    </SubPageClient>
  );
}