import LegalPageClient from "@/components/LegalPageClient";

// same URL as the live site
export const metadata = {
  title: "Privacy policy | Towson.AI",
  description: "Privacybeleid van Towson.AI: welke persoonsgegevens we verzamelen, waarom, hoe we ze beschermen en welke rechten u hebt.",
  alternates: { canonical: "/privacy-policy" },
};

export default function Page() {
  return <LegalPageClient which="privacy" />;
}
