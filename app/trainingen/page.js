import TrainingenPageClient from "@/components/TrainingenPageClient";

export const metadata = {
  title: "Trainingen | Towson.AI",
  alternates: { canonical: "/trainingen" },
  description: "AI-trainingen en workshops van Towson.AI: AI-geletterdheid, AI basics, prompting en AI ethiek en veiligheid.",
};

export default function Page() {
  return <TrainingenPageClient />;
}
