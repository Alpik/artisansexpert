"use client";

import { useEffect, useRef } from "react";
import { ENGAGEMENTS } from "@/lib/constants";

export default function BeforeAfter() {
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
      ref={sectionRef}
      id="engagements"
      className="py-32 relative overflow-hidden"
      style={{ background: "var(--surface)" }}
    >
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(191,153,68,0.035) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(191,153,68,0.035) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Large decorative numeral */}
      <div
        className="absolute -top-8 -right-4 pointer-events-none select-none hidden lg:block"
        style={{
          fontFamily: "var(--font-cormorant)",
          fontSize: "28vw",
          fontWeight: 700,
          color: "transparent",
          WebkitTextStroke: "1px rgba(191,153,68,0.045)",
          lineHeight: 1,
        }}
      >
        IV
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-14 lg:px-24 xl:px-32 relative">
        {/* Header */}
        <div className="mb-20 reveal">
          <div className="flex items-center gap-4 mb-5">
            <div className="h-px w-8" style={{ background: "var(--gold)" }} />
            <span
              className="text-[10px] tracking-[0.32em] uppercase"
              style={{ color: "var(--gold)", fontFamily: "var(--font-syne)" }}
            >
              Nos engagements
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
            Pourquoi choisir <br />
            <span className="text-gold-gradient">artisansEXPERT</span>
          </h2>
        </div>

        {/* Engagements grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px"
          style={{ background: "var(--border-gold)" }}
        >
          {ENGAGEMENTS.map((eng, i) => (
            <div
              key={i}
              className="reveal group flex flex-col gap-6 p-10 transition-colors duration-400"
              style={{
                background: "var(--surface)",
                transitionDelay: `${i * 0.1}s`,
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "var(--surface-2)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "var(--surface)")
              }
            >
              {/* Roman numeral */}
              <span
                className="leading-none select-none transition-opacity duration-400"
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "60px",
                  fontWeight: 300,
                  color: "var(--gold)",
                  opacity: 0.55,
                }}
              >
                {eng.number}
              </span>

              <div>
                <h3
                  className="text-[16px] font-bold mb-3"
                  style={{
                    fontFamily: "var(--font-syne)",
                    color: "var(--cream)",
                  }}
                >
                  {eng.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{
                    color: "var(--text-secondary)",
                    fontFamily: "var(--font-syne)",
                  }}
                >
                  {eng.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
