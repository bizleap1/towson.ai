import { Manrope } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata = {
  title: "Towson.AI — AI die past bij je organisatie en werkt in de praktijk",
  description:
    "Towson.AI helpt organisaties om AI-ideeën te vertalen naar onderbouwde keuzes en bruikbare toepassingen door besturing, architectuur en cultuur te verbinden.",
  keywords: [
    "Towson.AI",
    "AI transformatie",
    "AI strategie",
    "AI governance",
    "EU AI Act",
    "AI-geletterdheid",
    "AI training",
  ],
  openGraph: {
    title: "Towson.AI — AI die past bij je organisatie",
    description:
      "Van AI-ambitie naar resultaat in de praktijk. Besturing, architectuur en cultuur verbonden.",
    locale: "nl_NL",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="nl" className={manrope.variable}>
      <body className="min-h-screen bg-[#F7F4EF] text-[#171717] antialiased">
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
