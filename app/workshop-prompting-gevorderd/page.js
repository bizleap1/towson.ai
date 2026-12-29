import TrainingDetailClient from "@/components/TrainingDetailClient";
import { TRAININGS } from "@/data/trainingsData";

const t = TRAININGS.find((x) => x.slug === "workshop-prompting-gevorderd");

// keeps the old towson.ai URL, so Google keeps this page's ranking
export const metadata = {
  title: `${t.title} | Trainingen | Towson.AI`,
  description: t.seoDescription,
  alternates: { canonical: "/workshop-prompting-gevorderd" },
};

export default function Page() {
  return <TrainingDetailClient slug="workshop-prompting-gevorderd" />;
}
