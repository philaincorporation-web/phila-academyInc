import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatbaseWidget from "@/components/ChatbaseWidget";
import JsonLd from "@/components/JsonLd";
import { SITE, absoluteUrl } from "@/lib/site";

// Polices auto-hébergées par Next (aucune requête vers Google côté visiteur).
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

// L'icône de l'onglet vient de src/app/icon.svg et l'image de partage de
// src/app/opengraph-image.jpg (détectées automatiquement par Next).
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Phila Academy Inc — Apprendre. Innover. Réussir.",
    template: "%s — Phila Academy Inc",
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [
    "formation",
    "Libreville",
    "Gabon",
    "compétences numériques",
    "développement professionnel",
    "leadership",
    "mentorat",
    "formation en ligne",
  ],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: SITE.name,
    title: "Phila Academy Inc — Apprendre. Innover. Réussir.",
    description: SITE.description,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${poppins.variable} ${inter.variable}`}>
      <body className="font-body antialiased bg-pa-bg text-pa-ink">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-pill focus:bg-pa-red focus:px-5 focus:py-2.5 focus:font-semibold focus:text-white"
        >
          Aller au contenu
        </a>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "EducationalOrganization",
            name: SITE.name,
            url: SITE.url,
            logo: absoluteUrl("/philaAcademyLogo.webp"),
            description: SITE.description,
            email: SITE.email,
            telephone: SITE.phone,
            address: {
              "@type": "PostalAddress",
              addressLocality: "Libreville",
              addressCountry: "GA",
            },
            sameAs: Object.values(SITE.social).filter(Boolean),
          }}
        />
        <Navbar />
        <main id="contenu">{children}</main>
        <Footer />
        <ChatbaseWidget />
      </body>
    </html>
  );
}
