"use client";

import { useState, useEffect } from "react";
import { NAV_LINKS } from "@/lib/constants";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: isScrolled ? "rgba(10, 8, 6, 0.94)" : "transparent",
        backdropFilter: isScrolled ? "blur(16px)" : "none",
        borderBottom: isScrolled
          ? "1px solid var(--border-gold)"
          : "1px solid transparent",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-baseline gap-0.5 select-none">
            <span
              className="text-[26px] font-light italic leading-none"
              style={{ fontFamily: "var(--font-cormorant)", color: "var(--cream)" }}
            >
              artisans
            </span>
            <span
              className="text-[22px] font-black tracking-tight leading-none"
              style={{ fontFamily: "var(--font-syne)", color: "var(--gold)" }}
            >
              EXPERT
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative text-[11px] tracking-[0.25em] uppercase transition-colors duration-300"
                style={{
                  fontFamily: "var(--font-syne)",
                  color: "var(--text-secondary)",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--cream)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--text-secondary)")
                }
              >
                {link.label}
                <span
                  className="absolute -bottom-1 left-0 h-px w-0 group-hover:w-full transition-all duration-300"
                  style={{ background: "var(--gold)" }}
                />
              </a>
            ))}
          </nav>

          {/* Right: phone + CTA + hamburger */}
          <div className="flex items-center gap-5">
            <a
              href="#devis"
              className="hidden md:inline-flex items-center px-5 py-2.5 text-[10px] font-bold tracking-[0.18em] uppercase transition-all duration-300"
              style={{
                fontFamily: "var(--font-syne)",
                background: "var(--gold)",
                color: "var(--dark)",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "var(--gold-bright)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "var(--gold)")
              }
            >
              Devis gratuit
            </a>

            {/* Hamburger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden flex flex-col gap-[5px] p-2"
              aria-label="Menu"
            >
              <span
                className="block h-px w-6 transition-all duration-300 origin-center"
                style={{
                  background: "var(--cream)",
                  transform: isOpen ? "rotate(45deg) translate(0, 6px)" : "none",
                }}
              />
              <span
                className="block h-px w-6 transition-all duration-300"
                style={{
                  background: "var(--cream)",
                  opacity: isOpen ? 0 : 1,
                }}
              />
              <span
                className="block h-px transition-all duration-300 origin-center"
                style={{
                  background: "var(--cream)",
                  width: isOpen ? "24px" : "16px",
                  transform: isOpen ? "rotate(-45deg) translate(0, -6px)" : "none",
                }}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className="md:hidden overflow-hidden transition-all duration-300"
        style={{
          maxHeight: isOpen ? "360px" : "0",
          background: "rgba(10, 8, 6, 0.98)",
          borderTop: isOpen ? "1px solid var(--border-gold)" : "none",
        }}
      >
        <div className="px-6 py-8 flex flex-col gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-base font-medium tracking-[0.2em] uppercase"
              style={{
                fontFamily: "var(--font-syne)",
                color: "var(--text-primary)",
              }}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div
            className="pt-4"
            style={{ borderTop: "1px solid var(--border-gold)" }}
          >
            <a
              href="#devis"
              className="text-[11px] font-bold tracking-[0.2em] uppercase py-3 px-5 inline-block"
              style={{
                fontFamily: "var(--font-syne)",
                background: "var(--gold)",
                color: "var(--dark)",
              }}
              onClick={() => setIsOpen(false)}
            >
              Demander un devis
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
