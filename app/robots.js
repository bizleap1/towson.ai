// /robots.txt: allow everything and point Google to the sitemap
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://towson.ai/sitemap.xml",
  };
}
