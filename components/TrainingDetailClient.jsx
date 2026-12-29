"use client";

/**
 * One training page (/ai-geletterdheid, /ai-basics, /workshop-prompting-gevorderd,
 * /workshop-ai-ethiek-en-veiligheid). Same blocks as the live pages, in the new design:
 * opening, introduction, "Wat kun je na deze workshop?", "Wat kun je verwachten?",
 * leerdoelen, reviews (where the live page has them), sign-up form and the other trainings.
 */

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import SubPageClient from "./SubPageClient";
import { Eyebrow, PillButton, PillarShape, PILLAR_KINDS, PILLAR_COLOURS, nlRequired } from "./DesignMarks";
import { LineReveal } from "./MotionPrimitives";
import { TRAININGS, TRAININGS_PAGE, trainingHref, shortPrice, duration } from "@/data/trainingsData";

const EASE = [0.22, 1, 0.36, 1];
// same backend switch as the other forms (their PHP handler, added later)
const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

function Reveal({ children, delay = 0, className = "" }) {
  const still = useReducedMotion();
  return (
    <motion.div
      initial={still ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// image that reveals from the bottom with a slow zoom; if the file is missing it hides itself (no broken icon)
function Photo({ src, alt = "", className = "", imgClass = "", fit = false }) {
  const still = useReducedMotion();
  const [ok, setOk] = useState(true);
  if (!ok) return null;
  return (
    <motion.div
      initial={still ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
      animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
      transition={{ duration: 1.1, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
      className={`overflow-hidden ${fit ? "" : "bg-[#F1DEE2]"} ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        onError={() => setOk(false)}
        initial={still ? false : { scale: 1.2 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.6, delay: 0.2, ease: EASE }}
        className={`h-full w-full ${fit ? "object-contain" : "object-cover"} ${imgClass}`}
      />
    </motion.div>
  );
}

const scrollToSignup = () => document.getElementById("inschrijven")?.scrollIntoView({ behavior: "smooth", block: "start" });

function SignupForm({ training }) {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const field =
    "w-full border-0 border-b border-[#F7F4EF]/25 bg-transparent px-0 py-3 text-[16px] text-[#F7F4EF] placeholder:text-[#F7F4EF]/35 focus:border-[#C94B62] focus:ring-0 [color-scheme:dark]";

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (form.website.value) return;
    if (!ENDPOINT) return setStatus("Dit formulier is nog niet gekoppeld. Gebruik voorlopig de contactpagina.");
    setBusy(true);
    try {
      const res = await fetch(ENDPOINT, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("Bedankt, je inschrijving is verstuurd. We nemen contact met je op.");
    } catch {
      setStatus("Versturen is niet gelukt. Probeer het later opnieuw of neem contact op.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
      <input type="hidden" name="onderwerp" value={`Inschrijving: ${training.title}`} />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <label className="block">
        <span className="text-[12px] font-medium text-[#F7F4EF]/60">Volledige naam</span>
        <input name="naam" required autoComplete="name" placeholder="Voer uw naam in" className={field} {...nlRequired("Vul je naam in.")} />
      </label>
      <label className="block">
        <span className="text-[12px] font-medium text-[#F7F4EF]/60">E-mailadres</span>
        <input name="email" type="email" required autoComplete="email" placeholder="Voer uw e-mailadres in" className={field} {...nlRequired("Vul een geldig e-mailadres in.")} />
      </label>
      <label className="block">
        <span className="text-[12px] font-medium text-[#F7F4EF]/60">Organisatie</span>
        <input name="organisatie" autoComplete="organization" placeholder="Naam van de organisatie" className={field} />
      </label>
      <label className="block">
        <span className="text-[12px] font-medium text-[#F7F4EF]/60">Selecteer datum</span>
        <input name="datum" type="date" className={field} />
      </label>
      <div className="flex flex-col items-start gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <PillButton type="submit" disabled={busy} className="disabled:opacity-60">
          {busy ? "Versturen…" : "Inschrijven"}
        </PillButton>
        {status && (
          <p role="status" className="text-[13px] text-[#F7F4EF]/70">
            {status}
          </p>
        )}
      </div>
    </form>
  );
}

export default function TrainingDetailClient({ slug }) {
  const still = useReducedMotion();
  const idx = TRAININGS.findIndex((t) => t.slug === slug);
  const t = TRAININGS[idx];
  const others = TRAININGS.filter((o) => o.slug !== slug);

  return (
    <SubPageClient>
      {(goToContact) => (
        <>
          {/* opening */}
          <section className="relative mx-auto max-w-[1320px] overflow-hidden px-5 pb-14 pt-10 sm:px-8 md:pt-16">
            <nav aria-label="Kruimelpad" className="text-[13px] text-[#171717]/50">
              <a href="/trainingen" className="transition-colors hover:text-[#C94B62]">
                Trainingen
              </a>
              <span className="mx-2">/</span>
              <span className="text-[#171717]/80">{t.title}</span>
            </nav>
            <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <Eyebrow>{t.kind}</Eyebrow>
                <h1 className="mt-5 text-[clamp(40px,6vw,92px)] font-normal leading-[1] tracking-[-0.045em]">
                  <LineReveal as="span">{t.title}</LineReveal>
                </h1>
                <p className="mt-4 text-[clamp(20px,2vw,28px)] leading-snug tracking-[-0.02em] text-[#C94B62]">{t.subtitle}</p>
                <p className="mt-5 max-w-[560px] text-[16px] leading-relaxed text-[#171717]/65">{TRAININGS_PAGE.title}</p>
                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <PillButton onClick={scrollToSignup}>Inschrijven</PillButton>
                  <span className="text-[14px] text-[#171717]/60">
                    {duration(t)} · {shortPrice(t)} per deelnemer
                  </span>
                </div>
              </div>
              {/* brand shapes: they come together on load and float slowly */}
              <div aria-hidden="true" className="relative h-[300px] sm:h-[380px] lg:col-span-4 lg:h-[440px]">
                <Photo
                  src="/images/trainingen/training.webp"
                  className="absolute inset-0 h-full w-full"
                  imgClass="object-[50%_30%]"
                />
                {PILLAR_KINDS.map((k, i) => (
                  <motion.span
                    key={k}
                    className="absolute"
                    style={{ left: `${[-6, 78, 10][i]}%`, top: `${[8, 60, 86][i]}%` }}
                    initial={still ? false : { opacity: 0, scale: 0.3, rotate: -90 }}
                    animate={still ? undefined : { opacity: 1, scale: 1, rotate: 0, y: [0, i % 2 ? 10 : -10, 0] }}
                    transition={{
                      opacity: { duration: 0.8, delay: 0.3 + i * 0.15 },
                      scale: { duration: 0.9, delay: 0.3 + i * 0.15, ease: EASE },
                      rotate: { duration: 0.9, delay: 0.3 + i * 0.15, ease: EASE },
                      y: { duration: 5 + i, repeat: Infinity, ease: "easeInOut" },
                    }}
                  >
                    <PillarShape kind={k} colour={PILLAR_COLOURS[(i + idx) % 3]} className="h-14 w-14 drop-shadow-sm lg:h-16 lg:w-16" />
                  </motion.span>
                ))}
              </div>
            </div>
          </section>

          {/* introduction + facts */}
          <section className="border-t border-[#171717]/10">
            <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:py-20">
              <Reveal className="space-y-5 text-[16px] leading-relaxed text-[#171717]/80 lg:col-span-7">
                <h2 className="mb-2 text-[clamp(26px,2.6vw,36px)] font-normal leading-tight tracking-[-0.03em] text-[#171717]">{t.subtitle}</h2>
                {t.body.map((b, i) =>
                  typeof b === "string" ? (
                    <p key={i}>{b}</p>
                  ) : (
                    <ul key={i} className="space-y-2.5">
                      {b.list.map((li) => (
                        <li key={li} className="flex gap-3">
                          <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#C94B62]" />
                          <span>{li}</span>
                        </li>
                      ))}
                    </ul>
                  )
                )}
                <p className="font-medium text-[#171717]">{t.priceLine}</p>
                <div className="pt-2">
                  <PillButton variant="ink" onClick={scrollToSignup}>
                    Reserveer je plek
                  </PillButton>
                </div>
              </Reveal>

              <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
                <div className="lg:sticky lg:top-28">
                  <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#171717]/55">Wat kun je verwachten?</h2>
                  <dl className="mt-4 divide-y divide-[#171717]/10 border-y border-[#171717]/10">
                    {t.facts.map((f) => (
                      <div key={f.label} className="grid grid-cols-[110px_1fr] gap-4 py-4">
                        <dt className="text-[13px] font-medium text-[#C94B62]">{f.label}</dt>
                        <dd className="text-[14px] leading-relaxed text-[#171717]/80">{f.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <ul className="mt-5 space-y-2">
                    {t.notes.map((n) => (
                      <li key={n} className="flex gap-2.5 text-[13px] leading-relaxed text-[#171717]/60">
                        <span aria-hidden="true" className="text-[#C94B62]">✓</span>
                        {n}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </section>

          {/* what you can do afterwards */}
          <section className="overflow-hidden bg-[#171717] text-[#F7F4EF]">
            <div className="relative mx-auto max-w-[1320px] px-5 py-16 sm:px-8 md:py-20">
              <Photo src="/images/trainingen/loop.webp" alt="" className="pointer-events-none absolute -right-16 -top-16 hidden h-[340px] w-[340px] opacity-90 md:block" imgClass="object-contain" fit />
              <Eyebrow dark>Resultaat</Eyebrow>
              <h2 className="mt-4 text-[clamp(30px,3.6vw,52px)] font-normal leading-[1.05] tracking-[-0.035em]">Wat kun je na deze workshop?</h2>
              <div className="mt-10 grid grid-cols-1 gap-px bg-[#F7F4EF]/10 sm:grid-cols-2 lg:grid-cols-4">
                {t.outcomes.map((o, i) => (
                  <Reveal key={o} delay={i * 0.08} className="h-full bg-[#171717] p-6 sm:p-7">
                    <PillarShape kind={PILLAR_KINDS[i % 3]} colour={PILLAR_COLOURS[i % 3]} className="h-6 w-6" />
                    <p className="mt-8 text-[13px] font-semibold tracking-[0.12em] text-[#F7F4EF]/40">0{i + 1}</p>
                    <p className="mt-2 text-[17px] leading-snug">{o}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* learning goals */}
          <section className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 md:py-20">
            <Eyebrow>Leerdoelen</Eyebrow>
            <div className="mt-8 grid grid-cols-1 border-t border-[#171717]/12 md:grid-cols-2">
              {TRAININGS_PAGE.leerdoelen.map((l, i) => (
                <Reveal key={l.title} delay={(i % 2) * 0.08} className={`border-b border-[#171717]/12 py-8 ${i % 2 === 0 ? "md:pr-10" : "md:border-l md:pl-10"}`}>
                  <h3 className="text-[clamp(22px,2vw,28px)] font-normal tracking-[-0.025em]">{l.title}</h3>
                  <p className="mt-3 max-w-[520px] text-[15px] leading-relaxed text-[#171717]/65">{l.text}</p>
                </Reveal>
              ))}
            </div>
          </section>

          {/* reviews, only where the live page has them */}
          {t.reviews && (
            <section className="mx-auto max-w-[1320px] px-5 pb-16 sm:px-8 md:pb-20">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {t.reviews.map((r, i) => (
                  <Reveal key={i} delay={i * 0.1} className="flex h-full flex-col bg-white/60 p-7 sm:p-9">
                    <span aria-hidden="true" className="text-[48px] leading-none text-[#C94B62]">“</span>
                    <blockquote className="mt-2 text-[17px] leading-relaxed text-[#171717]/85">{r.text}</blockquote>
                    <p className="mt-auto pt-6 text-[13px]">
                      <span className="font-medium">{r.name}</span>
                      <span className="text-[#171717]/50"> · {r.label}</span>
                    </p>
                  </Reveal>
                ))}
              </div>
            </section>
          )}

          {/* sign-up */}
          <section id="inschrijven" className="scroll-mt-24 px-3 pb-16 sm:px-5 md:pb-20">
            <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-10 bg-[#171717] px-6 py-12 text-[#F7F4EF] sm:px-10 md:py-16 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <Eyebrow dark>{t.title}</Eyebrow>
                <h2 className="mt-4 text-[clamp(30px,3.6vw,52px)] font-normal leading-[1.05] tracking-[-0.035em]">{TRAININGS_PAGE.signup.title}</h2>
                <p className="mt-4 max-w-[420px] text-[15px] leading-relaxed text-[#F7F4EF]/65">{TRAININGS_PAGE.signup.intro}</p>
              </div>
              <div className="lg:col-span-6 lg:col-start-7">
                <SignupForm training={t} />
              </div>
            </div>
          </section>

          {/* other trainings */}
          <section className="mx-auto max-w-[1320px] px-5 pb-20 sm:px-8">
            <div className="flex items-end justify-between gap-6">
              <h2 className="text-[clamp(26px,2.6vw,38px)] font-normal tracking-[-0.03em]">Andere trainingen</h2>
              <a href="/trainingen" className="border-b border-[#171717]/30 pb-0.5 text-[14px] font-medium transition-colors hover:border-[#C94B62] hover:text-[#C94B62]">
                Alle trainingen
              </a>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              {others.map((o, i) => (
                <Reveal key={o.slug} delay={i * 0.08}>
                  <a href={trainingHref(o)} className="group flex h-full flex-col bg-white/60 p-6 transition-colors duration-500 hover:bg-[#171717] hover:text-[#F7F4EF]">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] opacity-55">{o.kind}</p>
                    <h3 className="mt-2 text-[22px] font-normal leading-tight tracking-[-0.02em]">{o.title}</h3>
                    <p className="mt-auto pt-6 text-[13px] opacity-70">
                      {duration(o)} · {shortPrice(o)}
                    </p>
                  </a>
                </Reveal>
              ))}
            </div>
          </section>

          {/* closing */}
          <section className="border-t border-[#171717]/10">
            <div className="mx-auto flex max-w-[1320px] flex-col gap-6 px-5 py-14 sm:px-8 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="text-[clamp(26px,3vw,44px)] font-normal leading-[1.05] tracking-[-0.03em]">{TRAININGS_PAGE.closing.title}</h2>
                <p className="mt-3 max-w-[520px] text-[15px] leading-relaxed text-[#171717]/65">{TRAININGS_PAGE.closing.text}</p>
              </div>
              <PillButton variant="ink" onClick={() => goToContact(`Training: ${t.title}`)}>
                Contact
              </PillButton>
            </div>
          </section>
        </>
      )}
    </SubPageClient>
  );
}