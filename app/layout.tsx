import type { Metadata } from "next";
import { Cormorant_Garamond, Syne } from "next/font/google";
import "./globals.css";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { CookieConsent } from "@/components/CookieConsent";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://artisansexpert.fr"),
  title: {
    default: "artisansEXPERT — L'Excellence Artisanale",
    template: "%s | artisansEXPERT",
  },
  description:
    "Des artisans qualifiés pour tous vos travaux de rénovation, construction et aménagement. Couverture, charpente, maçonnerie, terrasses. Devis gratuit.",
  keywords: [
    "artisans expert",
    "couvreur Brest",
    "charpentier Brest",
    "maçon Brest",
    "rénovation Brest",
    "artisan bâtiment Finistère",
    "construction terrasse Brest",
    "isolation Brest",
  ],
  authors: [{ name: "artisansEXPERT" }],
  creator: "artisansEXPERT",
  openGraph: {
    title: "artisansEXPERT — L'Excellence Artisanale",
    description:
      "Des artisans qualifiés pour tous vos travaux. Couverture, charpente, maçonnerie, terrasses. Devis gratuit.",
    siteName: "artisansEXPERT",
    locale: "fr_FR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${cormorant.variable} ${syne.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="antialiased">
        <GoogleAnalytics />
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
