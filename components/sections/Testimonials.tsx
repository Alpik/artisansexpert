"use client";

import { useEffect, useRef } from "react";
import { TESTIMONIALS, BRAND } from "@/lib/constants";

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.querySelectorAll(".reveal").forEach((el, i) => {
            setTimeout(() => el.classList.add("visible"), i * 120);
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
      id="avis"
      ref={sectionRef}
      className="py-32"
      style={{ background: "var(--surface)" }}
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
                Témoignages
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
              Ce que disent <br />
              <span style={{ color: "var(--gold)" }}>nos clients</span>
            </h2>
          </div>

          {/* Google rating badge */}
          <div className="reveal flex flex-col items-start md:items-end gap-1.5">
            <div
              className="text-5xl font-black leading-none"
              style={{ fontFamily: "var(--font-syne)", color: "var(--gold)" }}
            >
              {BRAND.googleRating}★
            </div>
            <p
              className="text-sm"
              style={{
                color: "var(--text-secondary)",
                fontFamily: "var(--font-syne)",
              }}
            >
              {BRAND.googleReviews}+ avis Google vérifiés
            </p>
          </div>
        </div>

        {/* Testimonials grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-px"
          style={{ background: "var(--border-gold)" }}
        >
          {TESTIMONIALS.map((t, i) => (
            <div
              key={t.id}
              className="reveal group flex flex-col gap-5 p-10 transition-colors duration-400"
              style={{
                background: "var(--surface)",
                transitionDelay: `${i * 0.12}s`,
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "var(--surface-2)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "var(--surface)")
              }
            >
              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <span
                    key={j}
                    style={{ color: "var(--gold)", fontSize: "14px" }}
                  >
                    ★
                  </span>
                ))}
              </div>

              {/* Opening quote mark */}
              <div
                className="leading-none select-none"
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "80px",
                  color: "var(--gold)",
                  opacity: 0.12,
                  lineHeight: 0.6,
                  marginBottom: "-8px",
                }}
              >
                &ldquo;
              </div>

              {/* Quote text */}
              <p
                className="flex-1 text-base leading-relaxed italic"
                style={{
                  fontFamily: "var(--font-cormorant)",
                  color: "var(--text-primary)",
                  fontSize: "18px",
                }}
              >
                {t.text}
              </p>

              {/* Author */}
              <div
                className="flex items-center gap-4 pt-5"
                style={{ borderTop: "1px solid var(--border)" }}
              >
                <div
                  className="w-10 h-10 flex items-center justify-center flex-shrink-0 text-sm font-bold"
                  style={{
                    background: "var(--gold-glow)",
                    border: "1px solid var(--gold-border)",
                    fontFamily: "var(--font-syne)",
                    color: "var(--gold)",
                  }}
                >
                  {t.author[0]}
                </div>
                <div>
                  <p
                    className="text-sm font-bold"
                    style={{
                      fontFamily: "var(--font-syne)",
                      color: "var(--cream)",
                    }}
                  >
                    {t.author}
                  </p>
                  <p
                    className="text-[11px]"
                    style={{
                      color: "var(--text-secondary)",
                      fontFamily: "var(--font-syne)",
                    }}
                  >
                    {t.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
