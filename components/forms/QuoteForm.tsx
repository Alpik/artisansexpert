"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Send, Loader2, CheckCircle } from "lucide-react";
import emailjs from "@emailjs/browser";
import { SERVICES } from "@/lib/constants";

interface FormData {
  name: string;
  email: string;
  phone: string;
  city: string;
  service: string;
  message: string;
}

const inputStyle: React.CSSProperties = {
  background: "var(--surface-2)",
  border: "1px solid var(--border-gold)",
  color: "var(--cream)",
  fontFamily: "var(--font-syne)",
  fontSize: "13px",
  padding: "14px 16px",
  width: "100%",
  outline: "none",
  transition: "border-color 0.3s ease",
};

const labelStyle: React.CSSProperties = {
  fontFamily: "var(--font-syne)",
  fontSize: "10px",
  letterSpacing: "0.18em",
  textTransform: "uppercase",
  color: "var(--text-secondary)",
  fontWeight: 600,
  marginBottom: "8px",
  display: "block",
};

export default function QuoteForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setError(null);
    try {
      await emailjs.send(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        {
          from_name: data.name,
          from_email: data.email,
          phone: data.phone,
          city: data.city,
          service: data.service,
          message: data.message,
        },
        "YOUR_PUBLIC_KEY"
      );
      setIsSuccess(true);
      reset();
      setTimeout(() => setIsSuccess(false), 6000);
    } catch {
      setError(
        "Erreur lors de l'envoi. Veuillez nous contacter directement par téléphone."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="devis"
      className="py-32 relative overflow-hidden"
      style={{ background: "var(--void)" }}
    >
      {/* Decorative vertical line */}
      <div
        className="absolute hidden lg:block"
        style={{
          left: "30%",
          top: 0,
          bottom: 0,
          width: "1px",
          background:
            "linear-gradient(to bottom, transparent, var(--border-gold) 20%, var(--border-gold) 80%, transparent)",
          opacity: 0.5,
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-14 lg:px-24 xl:px-32">
        <div className="grid lg:grid-cols-5 gap-16 lg:gap-20 items-start">
          {/* Left: Info (2 cols) */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-4 mb-5">
              <div className="h-px w-8" style={{ background: "var(--gold)" }} />
              <span
                className="text-[10px] tracking-[0.32em] uppercase"
                style={{ color: "var(--gold)", fontFamily: "var(--font-syne)" }}
              >
                Contact
              </span>
            </div>
            <h2
              className="mb-6"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(40px, 4.5vw, 68px)",
                fontWeight: 400,
                fontStyle: "italic",
                color: "var(--cream)",
                lineHeight: 1.1,
              }}
            >
              Parlons de <br />
              <span style={{ color: "var(--gold)" }}>votre projet</span>
            </h2>
            <p
              className="text-sm leading-relaxed mb-12"
              style={{
                color: "var(--text-secondary)",
                fontFamily: "var(--font-syne)",
              }}
            >
              Décrivez-nous votre projet. Nous vous recontactons sous 24h avec
              un devis détaillé et sans engagement.
            </p>

            {/* Reassurance pillars */}
            <div className="flex flex-col gap-0">
              {[
                {
                  number: "01",
                  title: "Réponse sous 24h",
                  desc: "Votre demande est traitée rapidement. Vous recevez un devis détaillé sans attendre.",
                },
                {
                  number: "02",
                  title: "Sans engagement",
                  desc: "Le devis est entièrement gratuit. Aucune obligation, aucune pression.",
                },
                {
                  number: "03",
                  title: "Artisans certifiés",
                  desc: "Chaque intervenant est qualifié et couvert par une garantie décennale.",
                },
              ].map((item) => (
                <div
                  key={item.number}
                  className="py-6 flex gap-5 items-start"
                  style={{ borderTop: "1px solid var(--border-gold)" }}
                >
                  <span
                    className="flex-shrink-0 leading-none"
                    style={{
                      fontFamily: "var(--font-cormorant)",
                      fontSize: "32px",
                      fontWeight: 300,
                      color: "var(--gold)",
                      opacity: 0.5,
                    }}
                  >
                    {item.number}
                  </span>
                  <div>
                    <p
                      className="text-sm font-bold mb-1"
                      style={{
                        fontFamily: "var(--font-syne)",
                        color: "var(--cream)",
                      }}
                    >
                      {item.title}
                    </p>
                    <p
                      className="text-xs leading-relaxed"
                      style={{
                        color: "var(--text-secondary)",
                        fontFamily: "var(--font-syne)",
                      }}
                    >
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form (3 cols) */}
          <div
            className="lg:col-span-3 p-8 md:p-10"
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border-gold)",
            }}
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col gap-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label style={labelStyle}>Nom complet *</label>
                  <input
                    type="text"
                    placeholder="Jean Dupont"
                    {...register("name", { required: true })}
                    style={{
                      ...inputStyle,
                      borderColor: errors.name
                        ? "#c53030"
                        : "var(--border-gold)",
                    }}
                    onFocus={(e) =>
                      (e.target.style.borderColor = "var(--gold)")
                    }
                    onBlur={(e) =>
                      (e.target.style.borderColor = errors.name
                        ? "#c53030"
                        : "var(--border-gold)")
                    }
                  />
                </div>
                <div>
                  <label style={labelStyle}>Email *</label>
                  <input
                    type="email"
                    placeholder="jean@mail.fr"
                    {...register("email", { required: true })}
                    style={{
                      ...inputStyle,
                      borderColor: errors.email
                        ? "#c53030"
                        : "var(--border-gold)",
                    }}
                    onFocus={(e) =>
                      (e.target.style.borderColor = "var(--gold)")
                    }
                    onBlur={(e) =>
                      (e.target.style.borderColor = errors.email
                        ? "#c53030"
                        : "var(--border-gold)")
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label style={labelStyle}>Téléphone *</label>
                  <input
                    type="tel"
                    placeholder="06 12 34 56 78"
                    {...register("phone", { required: true })}
                    style={{
                      ...inputStyle,
                      borderColor: errors.phone
                        ? "#c53030"
                        : "var(--border-gold)",
                    }}
                    onFocus={(e) =>
                      (e.target.style.borderColor = "var(--gold)")
                    }
                    onBlur={(e) =>
                      (e.target.style.borderColor = errors.phone
                        ? "#c53030"
                        : "var(--border-gold)")
                    }
                  />
                </div>
                <div>
                  <label style={labelStyle}>Ville</label>
                  <input
                    type="text"
                    placeholder="Brest, Guipavas..."
                    {...register("city")}
                    style={inputStyle}
                    onFocus={(e) =>
                      (e.target.style.borderColor = "var(--gold)")
                    }
                    onBlur={(e) =>
                      (e.target.style.borderColor = "var(--border-gold)")
                    }
                  />
                </div>
              </div>

              <div>
                <label style={labelStyle}>Type de prestation</label>
                <select
                  {...register("service")}
                  style={{ ...inputStyle, cursor: "pointer" }}
                  onFocus={(e) => (e.target.style.borderColor = "var(--gold)")}
                  onBlur={(e) =>
                    (e.target.style.borderColor = "var(--border-gold)")
                  }
                >
                  <option value="" style={{ background: "var(--surface-2)" }}>
                    Sélectionner un service...
                  </option>
                  {SERVICES.map((s) => (
                    <option
                      key={s.id}
                      value={s.id}
                      style={{ background: "var(--surface-2)" }}
                    >
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label style={labelStyle}>Décrivez votre projet</label>
                <textarea
                  rows={4}
                  placeholder="Surface, matériaux souhaités, contraintes particulières..."
                  {...register("message")}
                  style={{ ...inputStyle, resize: "none" }}
                  onFocus={(e) => (e.target.style.borderColor = "var(--gold)")}
                  onBlur={(e) =>
                    (e.target.style.borderColor = "var(--border-gold)")
                  }
                />
              </div>

              {error && (
                <p
                  className="text-sm"
                  style={{ color: "#fc8181", fontFamily: "var(--font-syne)" }}
                >
                  {error}
                </p>
              )}

              {isSuccess && (
                <div
                  className="flex items-center gap-3 p-4 text-sm"
                  style={{
                    background: "rgba(191,153,68,0.08)",
                    border: "1px solid var(--gold-border)",
                    color: "var(--gold)",
                    fontFamily: "var(--font-syne)",
                  }}
                >
                  <CheckCircle className="w-5 h-5 flex-shrink-0" />
                  Demande envoyée ! Nous vous recontactons sous 24h.
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex items-center justify-center gap-3 py-4 text-[11px] font-bold tracking-[0.18em] uppercase transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  background: "var(--gold)",
                  color: "var(--dark)",
                  fontFamily: "var(--font-syne)",
                }}
                onMouseEnter={(e) => {
                  if (!isSubmitting)
                    e.currentTarget.style.background = "var(--gold-bright)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "var(--gold)";
                }}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Envoyer ma demande
                  </>
                )}
              </button>

              <p
                className="text-center text-[11px]"
                style={{
                  color: "var(--text-dim)",
                  fontFamily: "var(--font-syne)",
                }}
              >
                Vos données sont confidentielles et ne seront jamais revendues.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
