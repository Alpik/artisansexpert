"use client";

import { BRAND, SERVICES, COVERAGE_AREAS } from "@/lib/constants";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: "var(--void)" }}>
      {/* Shimmer top border */}
      <div
        style={{
          height: "1px",
          background:
            "linear-gradient(to right, transparent, var(--gold-dim), var(--gold), var(--gold-dim), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-14 lg:px-24 xl:px-32 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand column */}
          <div>
            <div className="flex items-baseline gap-0.5 mb-6">
              <span
                className="text-2xl font-light italic leading-none"
                style={{
                  fontFamily: "var(--font-cormorant)",
                  color: "var(--cream)",
                }}
              >
                artisans
              </span>
              <span
                className="text-xl font-black tracking-tight leading-none"
                style={{ fontFamily: "var(--font-syne)", color: "var(--gold)" }}
              >
                EXPERT
              </span>
            </div>
            <p
              className="text-sm leading-relaxed mb-8"
              style={{
                color: "var(--text-secondary)",
                fontFamily: "var(--font-syne)",
              }}
            >
              L&apos;excellence artisanale au service de votre habitat.
              Qualité, précision, fiabilité.
            </p>
            {/* Social links */}
            <div className="flex gap-3">
              {[
                { label: "FB", href: BRAND.socialLinks.facebook },
                { label: "IG", href: BRAND.socialLinks.instagram },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="w-9 h-9 flex items-center justify-center text-[11px] font-bold transition-all duration-300"
                  style={{
                    border: "1px solid var(--border-gold)",
                    color: "var(--text-secondary)",
                    fontFamily: "var(--font-syne)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "var(--gold)";
                    e.currentTarget.style.color = "var(--gold)";
                    e.currentTarget.style.background = "var(--gold-glow)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "var(--border-gold)";
                    e.currentTarget.style.color = "var(--text-secondary)";
                    e.currentTarget.style.background = "transparent";
                  }}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Services column */}
          <div>
            <h4
              className="text-[10px] tracking-[0.28em] uppercase pb-4 mb-6"
              style={{
                fontFamily: "var(--font-syne)",
                color: "var(--gold)",
                borderBottom: "1px solid var(--border-gold)",
              }}
            >
              Services
            </h4>
            <ul className="flex flex-col gap-3">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <a
                    href="#devis"
                    className="flex items-center gap-2 text-sm transition-colors duration-200"
                    style={{
                      color: "var(--text-secondary)",
                      fontFamily: "var(--font-syne)",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "var(--cream)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "var(--text-secondary)")
                    }
                  >
                    <span
                      className="h-px w-3 flex-shrink-0"
                      style={{ background: "var(--gold-dim)" }}
                    />
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Coverage areas */}
          <div>
            <h4
              className="text-[10px] tracking-[0.28em] uppercase pb-4 mb-6"
              style={{
                fontFamily: "var(--font-syne)",
                color: "var(--gold)",
                borderBottom: "1px solid var(--border-gold)",
              }}
            >
              Zone d&apos;intervention
            </h4>
            <div className="grid grid-cols-2 gap-y-3">
              {COVERAGE_AREAS.map((area) => (
                <span
                  key={area}
                  className="text-xs"
                  style={{
                    color: "var(--text-secondary)",
                    fontFamily: "var(--font-syne)",
                  }}
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          {/* Engagements column */}
          <div>
            <h4
              className="text-[10px] tracking-[0.28em] uppercase pb-4 mb-6"
              style={{
                fontFamily: "var(--font-syne)",
                color: "var(--gold)",
                borderBottom: "1px solid var(--border-gold)",
              }}
            >
              Nos engagements
            </h4>
            <div className="flex flex-col gap-4">
              {[
                "Devis gratuit & sans engagement",
                "Artisans qualifiés & assurés",
                "Garantie décennale sur tous travaux",
                "Délais respectés, résultats garantis",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <span
                    className="flex-shrink-0 mt-0.5"
                    style={{ color: "var(--gold)", fontSize: "10px" }}
                  >
                    ◆
                  </span>
                  <p
                    className="text-xs leading-relaxed"
                    style={{
                      color: "var(--text-secondary)",
                      fontFamily: "var(--font-syne)",
                    }}
                  >
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-[11px]"
          style={{
            borderTop: "1px solid var(--border)",
            color: "var(--text-dim)",
            fontFamily: "var(--font-syne)",
          }}
        >
          <p>© {year} artisansEXPERT — Tous droits réservés</p>
          <p>Artisans du bâtiment — Brest &amp; Finistère</p>
        </div>
      </div>
    </footer>
  );
}
