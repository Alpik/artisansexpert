"use client";

import Link from "next/link";
import { CheckCircle, Star } from "lucide-react";
import { BUSINESS_INFO, TRUST_BADGES } from "@/lib/constants";

export default function Hero() {
  return (
    <header className="relative bg-slate-800 text-white pt-20 pb-32 clip-slant overflow-hidden bg-texture-dark">
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-700 opacity-95 z-10"></div>

      <div className="container mx-auto px-4 relative z-20 flex flex-col md:flex-row items-center gap-12">
        {/* Text Content */}
        <div className="md:w-1/2 space-y-6">
          <div className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold mb-2">
            <CheckCircle className="inline-block w-3 h-3 mr-1" />
            30 ans d&apos;expérience
          </div>
          <h1 className="text-4xl md:text-6xl font-black leading-tight">
            Votre Expert <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-300">
              Couverture à Brest
            </span>
          </h1>
          <p className="text-lg text-slate-300">
            Couverture, charpenterie et construction de terrasses.
            La rénovation est ma passion, avec une expertise reconnue
            dans les entreprises du bâtiment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link
              href="/#devis"
              className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl hover:bg-blue-700 transition text-center"
            >
              Demander un Devis Gratuit
            </Link>
            <a
              href={BUSINESS_INFO.phoneLink}
              className="bg-white text-slate-800 px-8 py-4 rounded-xl font-bold text-lg shadow-xl hover:bg-slate-100 transition text-center"
            >
              {BUSINESS_INFO.phone}
            </a>
          </div>
          {/* Trust Badges */}
          <div className="flex gap-4 pt-4 opacity-80 grayscale hover:grayscale-0 transition duration-500">
            {TRUST_BADGES.map((badge) => (
              <div
                key={badge.label}
                className="h-12 w-24 bg-white/10 rounded flex items-center justify-center text-xs font-bold border border-white/20"
              >
                {badge.label}
              </div>
            ))}
          </div>
        </div>

        {/* Info Card */}
        <div className="md:w-1/2 relative hidden md:block">
          <div className="bg-white p-8 rounded-2xl shadow-2xl transform rotate-2 hover:rotate-0 transition duration-500">
            <div className="text-center">
              <div className="text-6xl mb-4 text-blue-600">
                <CheckCircle className="w-16 h-16 mx-auto" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-2">
                {BUSINESS_INFO.name}
              </h3>
              <p className="text-slate-600 mb-4">{BUSINESS_INFO.tagline}</p>
              <div className="flex justify-center items-center gap-1 mb-4">
                <span className="text-2xl font-bold text-slate-800">{BUSINESS_INFO.googleRating}</span>
                <div className="text-blue-500 flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-sm text-slate-500">
                {BUSINESS_INFO.googleReviews}+ avis Google
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
