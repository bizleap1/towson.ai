"use client";

/**
 * 404 page: same shell as the other pages. The three brand shapes drift slowly,
 * with links to the main pages so visitors from old or broken links keep going.
 */

import { motion, useReducedMotion } from "framer-motion";
import SubPageClient from "./SubPageClient";

const LINKS = [
    { label: "Home", href: "/" },
    { label: "Trainingen", href: "/trainingen" },
    { label: "Kenniscentrum", href: "/kenniscentrum" },
    { label: "Onze mensen", href: "/over-ons" },
    { label: "Contact", href: "/contact" },
];

const SHAPES = [
    { c: "#E07F84", r: "50%", x: "-30%", y: "-10%", d: 0 },
    { c: "#FFDC73", r: "22%", x: "20%", y: "-30%", d: 0.15 },
    { c: "#7FB4DE", r: "50%", x: "5%", y: "30%", d: 0.3 },
];

export default function NotFoundClient() {
    const still = useReducedMotion();
    return (
        <SubPageClient>
            <section className="mx-auto grid min-h-[72svh] max-w-[1320px] items-center gap-10 px-5 py-20 sm:px-8 lg:grid-cols-2">
                <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C94B62]">Fout 404</p>
                    <h1 className="mt-4 text-[clamp(38px,5vw,72px)] font-normal leading-[1.04] tracking-[-0.035em]">
                        Deze pagina bestaat niet <span className="text-[#C94B62]">(meer).</span>
                    </h1>
                    <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
                        {LINKS.map((l) => (
                            <a key={l.href} href={l.href} className="border-b border-[#171717]/30 pb-0.5 text-[15px] font-medium transition-colors hover:border-[#C94B62] hover:text-[#C94B62]">
                                {l.label}
                            </a>
                        ))}
                    </div>
                </div>
                <div aria-hidden="true" className="relative mx-auto aspect-square w-[min(80vw,420px)]">
                    {SHAPES.map((s, i) => (
                        <motion.span
                            key={i}
                            initial={still ? false : { opacity: 0, scale: 0.6 }}
                            animate={still ? undefined : { opacity: 0.9, scale: 1, x: [0, i % 2 ? 10 : -10, 0], y: [0, i % 2 ? -12 : 12, 0] }}
                            transition={{ opacity: { duration: 0.8, delay: s.d }, scale: { duration: 0.8, delay: s.d }, x: { duration: 6 + i, repeat: Infinity, ease: "easeInOut" }, y: { duration: 7 + i, repeat: Infinity, ease: "easeInOut" } }}
                            className="absolute left-1/2 top-1/2 h-[46%] w-[46%] mix-blend-multiply"
                            style={{ background: s.c, borderRadius: s.r, translate: `calc(-50% + ${s.x}) calc(-50% + ${s.y})` }}
                        />
                    ))}
                </div>
            </section>
        </SubPageClient>
    );
}