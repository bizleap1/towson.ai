// Blog posts at the root, on exactly the same URLs as the live site (e.g. /ai-en-werk-waarom-...).
// Only posts that have their text imported get a page; any other root URL gives the 404 page.
import { notFound } from "next/navigation";
import { KNOWLEDGE_HUB } from "@/data/towsonData";
import ArticlePageClient from "@/components/ArticlePageClient";

const ready = () => KNOWLEDGE_HUB.posts.filter((p) => p.body?.length);
export const dynamicParams = false;

export function generateStaticParams() {
  return ready().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = ready().find((p) => p.slug === slug);
  if (!post) return {};
  return { title: `${post.title} | Towson.AI`, alternates: { canonical: `/${post.slug}` } };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const posts = ready();
  const index = posts.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  return <ArticlePageClient kind="BLOG" item={posts[index]} index={index} backHref="/blogs" backLabel="Alle blogs" />;
}
