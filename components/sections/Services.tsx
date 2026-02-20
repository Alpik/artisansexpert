"use client";

import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/constants";

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.querySelectorAll(".reveal").forEach((el, i) => {
            setTimeout(() => el.classList.add("visible"), i * 90);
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
      id="services"
      ref={sectionRef}
      className="py-32"
      style={{ background: "var(--dark)" }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-14 lg:px-24 xl:px-32">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="reveal">
            <div className="flex items-center gap-4 mb-5">
              <div className="h-px w-8" style={{ background: "var(--gold)" }} />
              <span
                className="text-[10px] tracking-[0.32em] uppercase"
                style={{ color: "var(--gold)", fontFamily: "var(--font-syne)" }}
              >
                Nos expertises
              </span>
            </div>
            <h2
              className="leading-none"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(44px, 5.5vw, 76px)",
                fontWeight: 400,
                fontStyle: "italic",
                color: "var(--cream)",
              }}
            >
              Ce que nous <br />
              <span style={{ color: "var(--gold)" }}>maîtrisons</span>
            </h2>
          </div>
          <p
            className="reveal max-w-xs text-sm leading-relaxed"
            style={{
              color: "var(--text-secondary)",
              fontFamily: "var(--font-syne)",
            }}
          >
            Six domaines d&apos;excellence, un seul interlocuteur, une seule
            exigence de résultat.
          </p>
        </div>

        {/* Grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px"
          style={{ background: "var(--border-gold)" }}
        >
          {SERVICES.map((service, i) => (
            <a
              key={service.id}
              href="#devis"
              className="reveal group relative flex flex-col p-10 overflow-hidden transition-colors duration-400"
              style={{
                background: "var(--surface)",
                transitionDelay: `${i * 0.05}s`,
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "var(--surface-2)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "var(--surface)")
              }
            >
              {/* Number */}
              <span
                className="block mb-8 leading-none select-none transition-colors duration-400"
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "clamp(52px, 4.5vw, 68px)",
                  fontWeight: 300,
                  color: "var(--text-dim)",
                }}
              >
                {service.number}
              </span>

              {/* Gold accent line that expands on hover */}
              <div
                className="mb-6 h-px transition-all duration-500 group-hover:w-16"
                style={{ background: "var(--gold)", width: "32px" }}
              />

              {/* Title */}
              <h3
                className="text-[17px] font-bold mb-4 leading-snug"
                style={{
                  fontFamily: "var(--font-syne)",
                  color: "var(--cream)",
                }}
              >
                {service.title}
              </h3>

              {/* Description */}
              <p
                className="text-sm leading-relaxed flex-1 mb-8"
                style={{
                  color: "var(--text-secondary)",
                  fontFamily: "var(--font-syne)",
                }}
              >
                {service.description}
              </p>

              {/* Hover CTA */}
              <div
                className="flex items-center gap-2 text-[10px] font-bold tracking-[0.18em] uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  color: "var(--gold)",
                  fontFamily: "var(--font-syne)",
                }}
              >
                Demander un devis
                <ArrowRight className="w-3.5 h-3.5" />
              </div>

              {/* Bottom border reveal on hover */}
              <div
                className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500"
                style={{ background: "var(--gold)" }}
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
