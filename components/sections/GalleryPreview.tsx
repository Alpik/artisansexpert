"use client";

import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";

const PROJECTS = [
  { id: 1, title: "Rénovation toiture", category: "Couverture", location: "Brest" },
  { id: 2, title: "Charpente traditionnelle", category: "Charpente", location: "Guipavas" },
  { id: 3, title: "Terrasse sur pilotis", category: "Extérieur", location: "Plouzané" },
  { id: 4, title: "Façade enduit", category: "Maçonnerie", location: "Bohars" },
  { id: 5, title: "Isolation combles", category: "Isolation", location: "Brest" },
  { id: 6, title: "Rénovation complète", category: "Rénovation", location: "Saint-Renan" },
];

export default function GalleryPreview() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.querySelectorAll(".reveal").forEach((el, i) => {
            setTimeout(() => el.classList.add("visible"), i * 80);
          });
        });
      },
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="realisations"
      ref={sectionRef}
      className="py-32"
      style={{ background: "var(--dark)" }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-14 lg:px-24 xl:px-32">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <div className="reveal">
            <div className="flex items-center gap-4 mb-5">
              <div className="h-px w-8" style={{ background: "var(--gold)" }} />
              <span
                className="text-[10px] tracking-[0.32em] uppercase"
                style={{ color: "var(--gold)", fontFamily: "var(--font-syne)" }}
              >
                Portfolio
              </span>
            </div>
            <h2
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(44px, 5.5vw, 76px)",
                fontWeight: 400,
                fontStyle: "italic",
                color: "var(--cream)",
                lineHeight: 1.1,
              }}
            >
              Nos <span style={{ color: "var(--gold)" }}>réalisations</span>
            </h2>
          </div>
          <p
            className="reveal text-sm leading-relaxed max-w-xs"
            style={{
              color: "var(--text-secondary)",
              fontFamily: "var(--font-syne)",
            }}
          >
            Chaque projet témoigne de notre savoir-faire. Photos en cours de
            mise à jour.
          </p>
        </div>

        {/* Gallery grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px"
          style={{ background: "var(--border-gold)" }}
        >
          {PROJECTS.map((project, i) => (
            <div
              key={project.id}
              className="reveal group relative overflow-hidden cursor-pointer"
              style={{
                background: "var(--surface)",
                minHeight: i === 1 || i === 3 ? "420px" : "280px",
                transitionDelay: `${i * 0.07}s`,
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "var(--surface-2)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "var(--surface)")
              }
            >
              {/* Abstract geometric placeholder */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-20 h-20">
                  {/* Outer square - rotates on hover */}
                  <div
                    className="absolute inset-0 transition-transform duration-700 group-hover:rotate-45"
                    style={{ border: "1px solid var(--border-gold)" }}
                  />
                  {/* Inner square */}
                  <div
                    className="absolute transition-all duration-500 group-hover:opacity-100"
                    style={{
                      inset: "10px",
                      border: "1px solid var(--gold)",
                      opacity: 0.35,
                    }}
                  />
                  {/* Project number */}
                  <div
                    className="absolute inset-0 flex items-center justify-center"
                    style={{
                      fontFamily: "var(--font-cormorant)",
                      fontSize: "26px",
                      fontWeight: 400,
                      color: "var(--gold)",
                      opacity: 0.55,
                    }}
                  >
                    {String(project.id).padStart(2, "0")}
                  </div>
                </div>
              </div>

              {/* Hover info overlay */}
              <div
                className="absolute inset-0 flex flex-col justify-end p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background:
                    "linear-gradient(to top, rgba(5,4,3,0.96) 0%, rgba(5,4,3,0.4) 60%, transparent 100%)",
                }}
              >
                <div
                  className="w-8 h-px mb-4"
                  style={{ background: "var(--gold)" }}
                />
                <p
                  className="text-[10px] tracking-[0.22em] uppercase mb-1"
                  style={{ color: "var(--gold)", fontFamily: "var(--font-syne)" }}
                >
                  {project.category}
                </p>
                <h3
                  className="text-xl font-light italic mb-1"
                  style={{
                    fontFamily: "var(--font-cormorant)",
                    color: "var(--cream)",
                    fontSize: "22px",
                  }}
                >
                  {project.title}
                </h3>
                <p
                  className="text-[11px]"
                  style={{
                    color: "var(--text-secondary)",
                    fontFamily: "var(--font-syne)",
                  }}
                >
                  {project.location}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <div
          className="reveal mt-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pt-8"
          style={{ borderTop: "1px solid var(--border-gold)" }}
        >
          <p
            className="text-sm"
            style={{
              color: "var(--text-secondary)",
              fontFamily: "var(--font-syne)",
            }}
          >
            Portfolio photo en cours de mise à jour — retrouvez bientôt nos
            réalisations en images
          </p>
          <a
            href="#devis"
            className="group inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.15em] uppercase transition-colors duration-300"
            style={{ color: "var(--gold)", fontFamily: "var(--font-syne)" }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = "var(--gold-bright)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "var(--gold)")
            }
          >
            Discuter de votre projet
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
