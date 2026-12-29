/** @type {import('next').NextConfig} */

/*
 * SEO: old towson.ai URLs that do not exist in the new site get a permanent (301/308) redirect to the
 * closest new page, so Google passes their ranking on. Pages that still exist keep their old URL
 * (/contact, /kenniscentrum, /blogs, /over-ons, /privacy-policy, /alg-voorwaarden) and need no redirect.
 * Still to decide with the client (no redirect yet): /apollo-*, /werken-bij, /faq.
 */
const gone = [
  // old packages, replaced by the four services on the homepage
  ["/ai-smartstart", "/"],
  ["/ai-ready", "/"],
  ["/ai-realisatie-accelerator", "/"],
  // old service pages, covered by "Wat we doen"
  ["/strategische-begeleiding-bij-ai", "/"],
  ["/implementatiecoaching", "/"],
  ["/ethisch-advies", "/"],
  ["/ai-prompt-coaching", "/"],
  // training pages, now on /trainingen
  ["/ai-geletterdheid", "/trainingen"],
  ["/ai-basics", "/trainingen"],
  ["/workshop-prompting-gevorderd", "/trainingen"],
  ["/workshop-ai-ethiek-en-veiligheid", "/trainingen"],
  // webinars, now part of the kenniscentrum
  ["/webinar", "/kenniscentrum"],
];

const nextConfig = {
  devIndicators: false,
  images: {
    unoptimized: true,
  },
  async redirects() {
    return gone.flatMap(([from, to]) => [
      { source: from, destination: to, permanent: true },
      { source: `${from}/`, destination: to, permanent: true },
    ]);
  },
};

export default nextConfig;
