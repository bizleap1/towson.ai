// Kenniscentrum items on the same URLs as the live site (/docs/<slug>/).
import { notFound } from "next/navigation";
import { KNOWLEDGE_HUB } from "@/data/towsonData";
import DocPageClient from "@/components/DocPageClient";

const all = () => KNOWLEDGE_HUB.docGroups.flatMap((g) => g.items.map((d) => ({ ...d, group: g.title })));
const ready = () => all().filter((d) => d.body?.length);
export const dynamicParams = false;

export function generateStaticParams() {
  return ready().map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const doc = ready().find((d) => d.slug === slug);
  if (!doc) return {};
  return { title: `${doc.title} | Towson.AI`, alternates: { canonical: `/docs/${doc.slug}` } };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const doc = ready().find((d) => d.slug === slug);
  if (!doc) notFound();
  return <DocPageClient doc={doc} others={all().filter((d) => d.slug !== slug)} />;
}
