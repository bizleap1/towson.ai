// /sitemap.xml for Google. Blog posts and docs are added automatically once their text is imported.
import { KNOWLEDGE_HUB } from "@/data/towsonData";
import { TRAININGS } from "@/data/trainingsData";

const SITE = "https://towson.ai";

export default function sitemap() {
  const now = new Date();
  return [
    { url: `${SITE}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE}/over-ons`, lastModified: now, changeFrequency: "yearly", priority: 0.8 },
    { url: `${SITE}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.8 },
    { url: `${SITE}/trainingen`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...TRAININGS.map((t) => ({ url: `${SITE}/${t.slug}`, lastModified: now, changeFrequency: "monthly", priority: 0.8 })),
    { url: `${SITE}/kenniscentrum`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE}/privacy-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE}/alg-voorwaarden`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE}/blogs`, lastModified: now, changeFrequency: "weekly", priority: 0.6 },
    ...KNOWLEDGE_HUB.posts.filter((p) => p.body?.length).map((p) => ({ url: `${SITE}/${p.slug}`, lastModified: new Date(p.date), priority: 0.5 })),
    ...KNOWLEDGE_HUB.docGroups.flatMap((g) => g.items).filter((d) => d.body?.length).map((d) => ({ url: `${SITE}/docs/${d.slug}`, lastModified: now, priority: 0.5 })),
  ];
}
