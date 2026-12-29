import localFont from "next/font/local";
import { MotionConfig } from "framer-motion";
import "./globals.css";

// Instrument Sans, self-hosted
const instrumentSans = localFont({
  src: "./fonts/instrument-sans-latin.woff2",
  variable: "--font-instrument-sans",
  display: "swap",
  weight: "400 700",
});

export const metadata = {
  metadataBase: new URL("https://towson.ai"),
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
    // suppressHydrationWarning: browser extensions like Google Translate change <html> (lang, classes) before React loads
    <html lang="nl" className={instrumentSans.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-[#FBEFF1] text-[#171717] antialiased">
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}