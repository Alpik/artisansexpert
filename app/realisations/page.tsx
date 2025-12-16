import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Phone, ImageIcon } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Nos Réalisations",
  description:
    "Découvrez nos chantiers de couverture, charpente et terrasses à Brest et en Finistère. 30 ans d'expérience.",
  openGraph: {
    title: "Réalisations - Xavier Multiservice Habitat",
    description: "Galerie photos de nos chantiers à Brest et en Finistère.",
  },
};

export default function RealisationsPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50">
        <div className="bg-slate-900 text-white py-16 pt-24">
          <div className="max-w-6xl mx-auto px-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-slate-300 hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour à l&apos;accueil
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Nos Réalisations</h1>
            <p className="text-slate-300 text-lg max-w-2xl">
              Découvrez nos chantiers récents à Brest et dans le Finistère.
              Couverture, charpenterie, terrasses - chaque projet est réalisé avec soin.
            </p>
          </div>
        </div>

        <section className="max-w-7xl mx-auto px-4 py-12">
          <div className="text-center py-20">
            <ImageIcon className="w-24 h-24 text-slate-300 mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-slate-700 mb-4">
              Photos de nos réalisations bientôt disponibles
            </h2>
            <p className="text-slate-500 max-w-lg mx-auto mb-8">
              Nous préparons notre galerie de photos pour vous montrer nos chantiers.
              En attendant, n&apos;hésitez pas à nous contacter pour discuter de votre projet.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((index) => (
                <div
                  key={index}
                  className="aspect-square rounded-xl bg-slate-100 flex items-center justify-center"
                >
                  <ImageIcon className="w-12 h-12 text-slate-300" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-blue-600 py-12">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Un projet de toiture ou terrasse ?
            </h2>
            <p className="text-blue-100 mb-6">
              Demandez votre devis gratuit et sans engagement
            </p>
            <a
              href={BUSINESS_INFO.phoneLink}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors"
            >
              <Phone className="w-5 h-5" />
              {BUSINESS_INFO.phone}
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
