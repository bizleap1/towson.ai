import TrainingDetailClient from "@/components/TrainingDetailClient";
import { TRAININGS } from "@/data/trainingsData";

const t = TRAININGS.find((x) => x.slug === "ai-geletterdheid");

// keeps the old towson.ai URL, so Google keeps this page's ranking
export const metadata = {
  title: `${t.title} | Trainingen | Towson.AI`,
  description: t.seoDescription,
  alternates: { canonical: "/ai-geletterdheid" },
};

export default function Page() {
  return <TrainingDetailClient slug="ai-geletterdheid" />;
}
