"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Menu, X, MapPin, Clock } from "lucide-react";
import { BUSINESS_INFO, NAV_LINKS } from "@/lib/constants";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      {/* Barre d'information supérieure */}
      <div
        className={`bg-slate-800 text-white transition-all duration-300 ${
          isScrolled ? "h-0 overflow-hidden py-0" : "py-2"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center md:justify-between items-center gap-2 md:gap-4 text-xs md:text-sm">
            <div className="flex items-center gap-4 md:gap-6">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-blue-400" />
                <span className="text-slate-300">Brest & environs (30km)</span>
              </span>
              <span className="hidden sm:flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-blue-400" />
                <span className="text-slate-300">Lun-Ven: 8h-17h</span>
              </span>
            </div>
            <a
              href={BUSINESS_INFO.phoneLink}
              className="flex items-center gap-1.5 text-white font-semibold hover:text-blue-400 transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{BUSINESS_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Navbar principale */}
      <nav
        className={`bg-white transition-shadow duration-300 ${
          isScrolled ? "shadow-lg" : "shadow-md"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-3">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0">
              <Image
                src="/images/logo.png"
                alt="Xavier Multiservice Habitat - Artisan Couvreur Charpentier"
                width={220}
                height={70}
                className="h-14 md:h-16 w-auto"
                priority
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <nav className="flex gap-6">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="relative text-slate-600 font-medium hover:text-blue-600 transition-colors py-2 group"
                  >
                    {link.label}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full" />
                  </a>
                ))}
                <Link
                  href="/realisations"
                  className="relative text-slate-600 font-medium hover:text-blue-600 transition-colors py-2 group"
                >
                  Réalisations
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full" />
                </Link>
              </nav>

              {/* CTA Button Desktop */}
              <Link
                href="/#devis"
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <span>Devis Gratuit</span>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? (
                <X className="w-6 h-6 text-slate-800" />
              ) : (
                <Menu className="w-6 h-6 text-slate-800" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-slate-50 border-t border-slate-200 px-4 py-4">
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-slate-700 hover:text-blue-600 hover:bg-white font-medium py-3 px-4 rounded-lg transition-all"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <Link
                href="/realisations"
                className="text-slate-700 hover:text-blue-600 hover:bg-white font-medium py-3 px-4 rounded-lg transition-all"
                onClick={() => setIsMenuOpen(false)}
              >
                Réalisations
              </Link>
            </div>

            {/* CTA Mobile */}
            <div className="mt-4 pt-4 border-t border-slate-200">
              <Link
                href="/#devis"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-bold shadow-lg transition-all w-full"
              >
                <span>Devis Gratuit</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
