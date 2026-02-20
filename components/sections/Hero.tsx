"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { STATS } from "@/lib/constants";

export default function Hero() {
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const counters =
            entry.target.querySelectorAll<HTMLElement>("[data-count]");
          counters.forEach((el) => {
            const target = parseFloat(el.dataset.count || "0");
            const isFloat = !Number.isInteger(target);
            const duration = 2200;
            const start = performance.now();
            const tick = (now: number) => {
              const p = Math.min((now - start) / duration, 1);
              const ease = 1 - Math.pow(1 - p, 3);
              el.textContent = isFloat
                ? (target * ease).toFixed(1)
                : Math.floor(target * ease).toString();
              if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          });
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.4 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="relative flex flex-col overflow-hidden"
      style={{ minHeight: "100dvh", background: "var(--dark)" }}
    >
      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Top-right glow */}
        <div
          className="absolute"
          style={{
            top: "-20%",
            right: "-12%",
            width: "55vw",
            height: "55vw",
            background:
              "radial-gradient(circle, rgba(191,153,68,0.07) 0%, transparent 65%)",
          }}
        />
        {/* Bottom-left glow */}
        <div
          className="absolute"
          style={{
            bottom: "5%",
            left: "-8%",
            width: "38vw",
            height: "38vw",
            background:
              "radial-gradient(circle, rgba(191,153,68,0.04) 0%, transparent 65%)",
          }}
        />
        {/* Subtle grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(191,153,68,0.035) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(191,153,68,0.035) 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
          }}
        />
        {/* Vertical accent line */}
        <div
          className="absolute hidden lg:block"
          style={{
            top: "15%",
            right: "9%",
            width: "1px",
            height: "65vh",
            background:
              "linear-gradient(to bottom, transparent, var(--border-gold) 30%, var(--border-gold) 70%, transparent)",
          }}
        />
        {/* Decorative corner mark */}
        <div
          className="absolute hidden lg:block"
          style={{
            top: "14.5%",
            right: "calc(9% - 3px)",
            width: "7px",
            height: "7px",
            border: "1px solid var(--gold)",
            transform: "rotate(45deg)",
          }}
        />
        <div
          className="absolute hidden lg:block"
          style={{
            bottom: "34.2%",
            right: "calc(9% - 3px)",
            width: "7px",
            height: "7px",
            border: "1px solid var(--gold)",
            transform: "rotate(45deg)",
          }}
        />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col justify-center px-6 md:px-14 lg:px-24 xl:px-32 pt-28 pb-10">
        {/* Eyebrow label */}
        <div
          className="flex items-center gap-4 mb-10"
          style={{
            opacity: 0,
            animation: "heroFadeUp 1s cubic-bezier(0.16,1,0.3,1) forwards 0.3s",
          }}
        >
          <div className="h-px w-10" style={{ background: "var(--gold)" }} />
          <span
            className="text-[10px] tracking-[0.38em] uppercase"
            style={{ color: "var(--gold)", fontFamily: "var(--font-syne)" }}
          >
            Excellence &mdash; Savoir-faire &mdash; Précision
          </span>
        </div>

        {/* Headline */}
        <div className="mb-6">
          <h1>
            <span
              className="block leading-[0.88] select-none"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(68px, 12.5vw, 172px)",
                fontWeight: 300,
                fontStyle: "italic",
                color: "var(--cream)",
                letterSpacing: "-0.015em",
                opacity: 0,
                animation:
                  "heroFadeUp 1.1s cubic-bezier(0.16,1,0.3,1) forwards 0.55s",
              }}
            >
              artisans
            </span>
            <span
              className="block leading-[0.85] select-none"
              style={{
                fontFamily: "var(--font-syne)",
                fontSize: "clamp(68px, 14vw, 192px)",
                fontWeight: 800,
                color: "var(--gold)",
                letterSpacing: "-0.04em",
                textTransform: "uppercase",
                opacity: 0,
                animation:
                  "heroFadeUp 1.1s cubic-bezier(0.16,1,0.3,1) forwards 0.8s",
              }}
            >
              EXPERT
            </span>
          </h1>
        </div>

        {/* Gold divider line */}
        <div
          className="mb-10 overflow-hidden"
          style={{
            opacity: 0,
            animation: "heroFadeIn 0.4s ease forwards 1.1s",
          }}
        >
          <div
            className="h-px max-w-2xl"
            style={{
              background:
                "linear-gradient(to right, var(--gold), var(--gold-bright) 25%, var(--gold-dim) 75%, transparent)",
              transformOrigin: "left",
              transform: "scaleX(0)",
              animation:
                "expandLine 1.4s cubic-bezier(0.16,1,0.3,1) forwards 1.2s",
            }}
          />
        </div>

        {/* Tagline + CTAs */}
        <div
          className="flex flex-col lg:flex-row lg:items-end gap-10"
          style={{
            opacity: 0,
            animation:
              "heroFadeUp 1s cubic-bezier(0.16,1,0.3,1) forwards 1.35s",
          }}
        >
          <p
            className="text-lg md:text-xl max-w-md leading-relaxed"
            style={{
              color: "var(--text-secondary)",
              fontFamily: "var(--font-syne)",
              fontWeight: 400,
            }}
          >
            Des artisans qualifiés pour tous vos travaux de rénovation,
            construction et aménagement.{" "}
            <em
              style={{
                fontFamily: "var(--font-cormorant)",
                color: "var(--text-primary)",
                fontSize: "1.15em",
              }}
            >
              La précision comme signature.
            </em>
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#devis"
              className="group inline-flex items-center gap-3 px-8 py-4 text-[11px] font-bold tracking-[0.18em] uppercase transition-all duration-300"
              style={{
                background: "var(--gold)",
                color: "var(--dark)",
                fontFamily: "var(--font-syne)",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "var(--gold-bright)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "var(--gold)")
              }
            >
              Devis gratuit
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </a>

            <a
              href="#services"
              className="group inline-flex items-center gap-3 px-8 py-4 text-[11px] font-bold tracking-[0.18em] uppercase transition-all duration-300"
              style={{
                border: "1px solid var(--gold-border)",
                color: "var(--cream)",
                fontFamily: "var(--font-syne)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--gold)";
                e.currentTarget.style.color = "var(--gold)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border-gold)";
                e.currentTarget.style.color = "var(--cream)";
              }}
            >
              <ChevronDown
                className="w-4 h-4 flex-shrink-0"
                style={{ color: "var(--gold)" }}
              />
              Découvrir nos services
            </a>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div
        ref={statsRef}
        style={{
          borderTop: "1px solid var(--border-gold)",
          background: "rgba(5, 4, 3, 0.7)",
          opacity: 0,
          animation: "heroFadeUp 1s cubic-bezier(0.16,1,0.3,1) forwards 1.75s",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-14 lg:px-24 xl:px-32 grid grid-cols-2 md:grid-cols-4">
          {STATS.map((stat, i) => (
            <div
              key={i}
              className="py-7 px-4 flex flex-col gap-1"
              style={{
                borderRight:
                  i < STATS.length - 1
                    ? "1px solid var(--border-gold)"
                    : "none",
              }}
            >
              <div
                className="text-3xl md:text-4xl font-black tabular-nums leading-none"
                style={{
                  fontFamily: "var(--font-syne)",
                  color: "var(--gold)",
                }}
              >
                <span data-count={stat.value}>0</span>
                {stat.suffix}
              </div>
              <div
                className="text-[10px] tracking-[0.15em] uppercase mt-1"
                style={{
                  color: "var(--text-secondary)",
                  fontFamily: "var(--font-syne)",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-36 right-8 hidden lg:flex flex-col items-center gap-3"
        style={{
          opacity: 0,
          animation: "heroFadeIn 1s ease forwards 2.2s",
        }}
      >
        <span
          className="text-[9px] tracking-[0.35em] uppercase"
          style={{
            color: "var(--text-dim)",
            fontFamily: "var(--font-syne)",
            writingMode: "vertical-rl",
          }}
        >
          Scroll
        </span>
        <div
          className="w-px h-14"
          style={{
            background:
              "linear-gradient(to bottom, var(--gold), transparent)",
          }}
        />
      </div>
    </section>
  );
}
