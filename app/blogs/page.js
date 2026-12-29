import BlogsPageClient from "@/components/BlogsPageClient";

export const metadata = {
  title: "Blogs | Towson.AI",
  description: "Blogs en inzichten van Towson.AI over AI, werk en Agile teams.",
  alternates: { canonical: "/blogs" },
};

export default function Page() {
  return <BlogsPageClient />;
}
