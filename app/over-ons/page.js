import AboutPageClient from "@/components/AboutPageClient";

export const metadata = {
  title: "Over ons | Towson.AI",
  description:
    "Maak kennis met Towson.AI: een multidisciplinair team van strategie- en transformatieconsultants, trainers en CAICO’s (Certified AI Compliance Officers).",
  alternates: { canonical: "/over-ons" },
};

export default function Page() {
  return <AboutPageClient />;
}
