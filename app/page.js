import HomePageClient from "@/components/HomePageClient";

// canonical for the homepage only (each other page sets its own)
export const metadata = { alternates: { canonical: "/" } };

export default function Page() {
  return <HomePageClient />;
}
