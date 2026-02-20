"use client";

export default function MobileCTA() {
  return (
    <div
      className="md:hidden fixed bottom-4 left-4 right-4 flex items-stretch z-50 overflow-hidden"
      style={{ border: "1px solid var(--gold-border)" }}
    >
      <a
        href="#services"
        className="flex-1 flex items-center justify-center py-4 text-[11px] font-bold tracking-[0.15em] uppercase"
        style={{
          background: "var(--surface)",
          color: "var(--cream)",
          fontFamily: "var(--font-syne)",
        }}
      >
        Services
      </a>
      <div style={{ width: "1px", background: "var(--border-gold)" }} />
      <a
        href="#devis"
        className="flex-1 flex items-center justify-center py-4 text-[11px] font-bold tracking-[0.15em] uppercase pulse-animation"
        style={{
          background: "var(--gold)",
          color: "var(--dark)",
          fontFamily: "var(--font-syne)",
        }}
      >
        Devis gratuit
      </a>
    </div>
  );
}
