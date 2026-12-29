"use client";

/** Shared pieces for the kenniscentrum, blog list and article pages. */

import { motion, useReducedMotion } from "framer-motion";
import { PillarShape, PILLAR_COLOURS, PILLAR_KINDS, DotMatrix } from "./DesignMarks";
import { formatDate, postHref, docHref } from "@/data/towsonData";

const EASE = [0.22, 1, 0.36, 1];
const isExternal = (href) => href.startsWith("http");

/** brand header instead of stock photos: the three shapes in a different arrangement per card */
export function BrandCover({ index = 0, className = "" }) {
  const layouts = [
    [["18%", "30%", "h-16 w-16"], ["48%", "18%", "h-10 w-10"], ["66%", "52%", "h-12 w-12"]],
    [["60%", "22%", "h-16 w-16"], ["24%", "48%", "h-12 w-12"], ["44%", "62%", "h-9 w-9"]],
    [["36%", "26%", "h-14 w-14"], ["68%", "40%", "h-10 w-10"], ["16%", "58%", "h-12 w-12"]],
    [["22%", "20%", "h-10 w-10"], ["44%", "40%", "h-16 w-16"], ["72%", "24%", "h-10 w-10"]],
  ][index % 4];
  const order = [(index) % 3, (index + 1) % 3, (index + 2) % 3];
  return (
    <div aria-hidden="true" className={`relative overflow-hidden bg-[#171717] ${className}`}>
      <DotMatrix className="absolute inset-0 text-[#F7F4EF]/10" />
      {layouts.map(([left, top, size], i) => (
        <span key={i} className="absolute transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2" style={{ left, top, transitionDelay: `${i * 60}ms` }}>
          <PillarShape kind={PILLAR_KINDS[order[i]]} colour={PILLAR_COLOURS[order[i]]} className={size} />
        </span>
      ))}
    </div>
  );
}

export function PostCard({ post, index }) {
  const still = useReducedMotion();
  const href = postHref(post);
  return (
    <motion.a
      href={href}
      {...(isExternal(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      initial={still ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: EASE, delay: (index % 3) * 0.08 }}
      className="group flex h-full flex-col bg-white/60 transition-colors hover:bg-white"
    >
      {post.image ? (
        <div className="relative aspect-[16/9] overflow-hidden bg-[#2A2A2A]">
          <img
            src={post.image}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
          />
        </div>
      ) : (
        <BrandCover index={index} className="aspect-[16/9]" />
      )}
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C94B62]">
          {formatDate(post.date)} · {post.author}
        </p>
        <h3 className="mt-3 flex-1 text-[20px] font-normal leading-snug tracking-[-0.02em] transition-colors group-hover:text-[#C94B62]">{post.title}</h3>
        <span className="mt-6 inline-flex w-fit border-b border-[#171717]/30 pb-0.5 text-[14px] font-medium transition-colors group-hover:border-[#C94B62]">
          Lees verder
        </span>
      </div>
    </motion.a>
  );
}

export function DocRow({ doc, group }) {
  const href = docHref(doc);
  return (
    <a
      href={href}
      {...(isExternal(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group grid grid-cols-1 gap-2 border-t border-[#171717]/10 py-6 transition-colors sm:grid-cols-12 sm:items-center"
    >
      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#171717]/45 sm:col-span-3">{group}</span>
      <span className="text-[clamp(20px,1.8vw,26px)] font-normal leading-snug tracking-[-0.02em] transition-colors group-hover:text-[#C94B62] sm:col-span-8">
        {doc.title}
      </span>
      <span aria-hidden="true" className="hidden h-[1.5px] w-10 origin-left scale-x-0 justify-self-end bg-[#C94B62] transition-transform duration-500 group-hover:scale-x-100 sm:col-span-1 sm:block" />
    </a>
  );
}

export const slugify = (t) =>
  t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const readingMinutes = (body) => {
  const words = body.map((b) => (typeof b === "string" ? b : b.h2 || b.h3 || (b.list || b.checks || []).join(" ") || b.cta || "")).join(" ").split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
};

/** article body: strings are paragraphs, { h2: "..." } headings, { list: [...] } bullet lists */
export function ArticleBody({ body }) {
  return (
    <div className="space-y-5 text-[17px] leading-[1.75] text-[#171717]/80">
      {body.map((block, i) => {
        if (typeof block === "string") return <p key={i}>{block}</p>;
        if (block.h2) return <h2 key={i} id={slugify(block.h2)} className="scroll-mt-28 pt-6 text-[clamp(24px,2.2vw,30px)] font-normal leading-tight tracking-[-0.025em] text-[#171717]">{block.h2}</h2>;
        if (block.h3) return <h3 key={i} className="pt-3 text-[20px] font-medium leading-snug tracking-[-0.015em] text-[#171717]">{block.h3}</h3>;
        if (block.cta)
          return (
            <p key={i} className="mt-8 border-t border-[#171717]/10 pt-8 text-[#171717]">
              {block.cta}{" "}
              <a href={block.link.href} className="border-b border-[#C94B62] font-medium text-[#C94B62] transition-colors hover:text-[#171717]">
                {block.link.label}
              </a>
              {block.after}
            </p>
          );
        if (block.list) {
          const Tag = block.ordered ? "ol" : "ul";
          const style = block.plain ? "list-none" : block.ordered ? "[list-style:decimal] pl-6 marker:font-semibold marker:text-[#C94B62]" : "[list-style:disc] pl-5 marker:text-[#C94B62]";
          return (
            <Tag key={i} className={`space-y-3 ${style}`}>
              {block.list.map((li, j) => (
                <li key={j} className="pl-1">{li}</li>
              ))}
            </Tag>
          );
        }
        if (block.download)
          // like on the live page: file name + Download button, with the PDF itself shown below it
          return (
            <div key={i} className="overflow-hidden rounded-[6px] border border-[#171717]/10 bg-white/70">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#171717]/10 px-5 py-4">
                <span className="flex items-center gap-3">
                  <span className="rounded-[4px] bg-[#C94B62] px-2 py-1 text-[11px] font-semibold tracking-[0.08em] text-white">PDF</span>
                  <span className="text-[16px] text-[#171717]">{block.download.label}</span>
                </span>
                <a
                  href={block.download.file}
                  download
                  className="inline-flex h-10 items-center rounded-full bg-[#171717] px-5 text-[14px] font-medium text-[#F7F4EF] transition-colors hover:bg-[#C94B62]"
                >
                  Download
                </a>
              </div>
              <object data={`${block.download.file}#view=FitH`} type="application/pdf" aria-label={block.download.label} className="block h-[75svh] min-h-[520px] w-full bg-[#F5E1E6]">
                {/* phones and browsers without a PDF viewer get a link instead */}
                <div className="flex h-full min-h-[200px] items-center justify-center p-8 text-center text-[15px] text-[#171717]/70">
                  <a href={block.download.file} className="border-b border-[#C94B62] text-[#C94B62]">
                    Open {block.download.label} (PDF)
                  </a>
                </div>
              </object>
            </div>
          );
        if (block.checks)
          return (
            <ul key={i} className="space-y-3">
              {block.checks.map((li, j) => (
                <li key={j} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[2px] font-semibold text-[#C94B62]">✔</span>
                  <span>{li}</span>
                </li>
              ))}
            </ul>
          );
        return null;
      })}
    </div>
  );
}