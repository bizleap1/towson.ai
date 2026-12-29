import NotFoundClient from "@/components/NotFoundClient";

export const metadata = {
    title: "Pagina niet gevonden | Towson.AI",
    robots: { index: false, follow: true },
};

export default function NotFound() {
    return <NotFoundClient />;
}