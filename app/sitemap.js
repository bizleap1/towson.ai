// /sitemap.xml for Google. Add each new page here when it is built.
const SITE = "https://towson.ai";

export default function sitemap() {
  const now = new Date();
  return [
    { url: `${SITE}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE}/over-ons`, lastModified: now, changeFrequency: "yearly", priority: 0.8 },
    { url: `${SITE}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.8 },
    { url: `${SITE}/trainingen`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/kenniscentrum`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
  ];
}
