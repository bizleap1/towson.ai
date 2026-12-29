"use client";

/** Template for a blog post (/<slug>) or a kenniscentrum doc (/docs/<slug>). */

import { motion, useReducedMotion } from "framer-motion";
import SubPageClient from "./SubPageClient";
import { Eyebrow } from "./DesignMarks";
import { BrandCover, ArticleBody } from "./KnowledgeBits";
import { formatDate } from "@/data/towsonData";

export default function ArticlePageClient({ kind, item, index = 0, backHref, backLabel }) {
  const still = useReducedMotion();
  return (
    <SubPageClient>
      <article className="bg-[#FBEFF1] pb-20 pt-8 text-[#171717] sm:pt-12 lg:pb-28">
        <div className="mx-auto max-w-[820px] px-5 sm:px-8">
          <a href={backHref} className="text-[13px] font-medium text-[#171717]/60 transition-colors hover:text-[#C94B62]">
            ← {backLabel}
          </a>
          <motion.div className="mt-8" initial={still ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <Eyebrow>{kind}</Eyebrow>
          </motion.div>
          <h1 className="mt-5 text-[clamp(32px,4vw,56px)] font-medium leading-[1.06] tracking-[-0.03em]">{item.title}</h1>
          {item.date && (
            <p className="mt-4 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#C94B62]">
              {formatDate(item.date)} · {item.author}
            </p>
          )}
        </div>
        <div className="mx-auto mt-10 max-w-[1080px] px-5 sm:px-8">
          {item.image ? (
            <img src={item.image} alt="" className="aspect-[21/9] w-full rounded-[6px] object-cover" />
          ) : (
            <BrandCover index={index} className="aspect-[21/8] rounded-[6px]" />
          )}
        </div>
        <div className="mx-auto mt-12 max-w-[720px] px-5 sm:px-8">
          <ArticleBody body={item.body} />
        </div>
      </article>
    </SubPageClient>
  );
}