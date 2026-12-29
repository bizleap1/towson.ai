import LegalPageClient from "@/components/LegalPageClient";

// same URL as the live site
export const metadata = {
  title: "Algemene voorwaarden | Towson.AI",
  description: "Algemene voorwaarden van Towson.AI, van toepassing op alle diensten: overeenkomst, betaling, annulering, aansprakelijkheid en meer.",
  alternates: { canonical: "/alg-voorwaarden" },
};

export default function Page() {
  return <LegalPageClient which="voorwaarden" />;
}
