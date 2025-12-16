"use client";

import { Star, Quote } from "lucide-react";
import { BUSINESS_INFO, TESTIMONIALS } from "@/lib/constants";

// Avatars uniformisés en nuances de bleu
const colorClasses: Record<string, string> = {
  purple: "bg-blue-600",
  blue: "bg-blue-500",
  green: "bg-blue-400",
};

export default function Testimonials() {
  return (
    <section id="avis" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col items-center justify-center mb-10">
          <div className="flex text-blue-400 text-3xl mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-8 h-8 fill-current" />
            ))}
          </div>
          <h2 className="text-2xl font-bold text-slate-800">
            {BUSINESS_INFO.googleRating}/5 sur Google ({BUSINESS_INFO.googleReviews}+ avis)
          </h2>
          <p className="text-slate-500">La référence qualité à Brest</p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-slate-50 p-6 rounded-xl border border-slate-100 relative"
            >
              <Quote className="w-10 h-10 text-slate-200 absolute top-4 left-4" />
              <p className="text-slate-700 italic relative z-10 mb-4">
                &quot;{testimonial.text}&quot;
              </p>
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 ${
                    colorClasses[testimonial.color] || "bg-blue-500"
                  } rounded-full flex items-center justify-center text-white font-bold`}
                >
                  {testimonial.initial}
                </div>
                <div>
                  <p className="font-bold text-sm">{testimonial.author}</p>
                  <p className="text-xs text-slate-500">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="text-center mt-8">
          <p className="text-slate-500 text-sm">
            Avis clients détaillés bientôt disponibles
          </p>
        </div>
      </div>
    </section>
  );
}
