import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { JsonLd } from "@/components/seo/JsonLd";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { CookieConsent } from "@/components/CookieConsent";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://xavier-multiservice-habitat.fr"),
  title: {
    default: "Xavier Multiservice Habitat - Couverture, Charpente, Terrasse à Brest",
    template: "%s | Xavier Multiservice Habitat",
  },
  description:
    "Artisan couvreur à Brest avec 30 ans d'expérience. Spécialiste couverture, charpenterie et construction de terrasses. Devis gratuit au 07 83 55 10 44.",
  keywords: [
    "couvreur Brest",
    "couvreur Finistère",
    "charpentier Brest",
    "construction terrasse Brest",
    "rénovation toiture Brest",
    "artisan couvreur",
    "toiture Bretagne",
    "charpente Brest",
    "terrasse bois Brest",
    "Xavier Multiservice Habitat",
  ],
  authors: [{ name: "Xavier Multiservice Habitat" }],
  creator: "Xavier Multiservice Habitat",
  publisher: "Xavier Multiservice Habitat",
  formatDetection: {
    telephone: true,
    email: false,
    address: true,
  },
  openGraph: {
    title: "Xavier Multiservice Habitat - Couverture, Charpente, Terrasse à Brest",
    description:
      "Artisan couvreur à Brest avec 30 ans d'expérience. Couverture, charpenterie, construction de terrasses. Devis gratuit.",
    url: "https://xavier-multiservice-habitat.fr",
    siteName: "Xavier Multiservice Habitat",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Xavier Multiservice Habitat - Couvreur Brest",
    description:
      "Artisan couvreur avec 30 ans d'expérience. Devis gratuit au 07 83 55 10 44.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "votre-code-verification-google",
  },
  alternates: {
    canonical: "https://xavier-multiservice-habitat.fr",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-50 text-slate-800`}
      >
        <GoogleAnalytics />
        <JsonLd />
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
