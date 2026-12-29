import KenniscentrumPageClient from "@/components/KenniscentrumPageClient";

export const metadata = {
  title: "Kenniscentrum | Towson.AI",
  alternates: { canonical: "/kenniscentrum" },
  description: "Webinars, kennisbank en blogs van Towson.AI over AI-geletterdheid, wetgeving en dagelijkse toepassing.",
};

export default function Page() {
  return <KenniscentrumPageClient />;
}
