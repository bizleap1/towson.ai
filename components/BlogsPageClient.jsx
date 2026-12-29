"use client";

/** /blogs (same URL as the live site): all posts as cards. */

import { motion, useReducedMotion } from "framer-motion";
import { KNOWLEDGE_HUB } from "@/data/towsonData";
import SubPageClient from "./SubPageClient";
import { Eyebrow } from "./DesignMarks";
import { LineReveal } from "./MotionPrimitives";
import { PostCard } from "./KnowledgeBits";

export default function BlogsPageClient() {
  const still = useReducedMotion();
  return (
    <SubPageClient>
      <section aria-labelledby="blogs-heading" className="bg-[#FBEFF1] pb-20 pt-8 text-[#171717] sm:pt-12 lg:pb-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <motion.div initial={still ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <Eyebrow>BLOGS</Eyebrow>
          </motion.div>
          <h1 id="blogs-heading" className="mt-5 text-[clamp(36px,4.6vw,72px)] font-medium leading-[1.03] tracking-[-0.035em]">
            <LineReveal as="span">{KNOWLEDGE_HUB.blogsTitle}</LineReveal>
          </h1>
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {KNOWLEDGE_HUB.posts.map((p, i) => (
              <PostCard key={p.slug} post={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </SubPageClient>
  );
}
