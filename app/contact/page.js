import ContactPageClient from "@/components/ContactPageClient";

export const metadata = {
  title: "Contact | Towson.AI",
  description:
    "Neem contact op met Towson.AI. Stel je vraag, deel je idee of plan een verkenning. Towson Nederland BV, Clarissenhof 5B, 4133 AB Vianen.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return <ContactPageClient />;
}