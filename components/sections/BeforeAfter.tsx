"use client";

import { Calendar, Wrench, Star, Clock, MapPin } from "lucide-react";
import { KEY_STATS, COVERAGE_AREAS, INTERVENTION_RADIUS } from "@/lib/constants";

const iconMap: Record<string, React.ElementType> = {
  Calendar,
  Wrench,
  Star,
  Clock,
};

export default function ExpertiseZones() {
  return (
    <section id="expertise" className="py-20 bg-slate-100 bg-texture">
      <div className="container mx-auto px-4">
        {/* Titre */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black text-slate-800 mb-4">
            Notre Expertise
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Un savoir-faire reconnu au service de votre toiture
          </p>
        </div>

        {/* Chiffres clés */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-16">
          {KEY_STATS.map((stat, index) => {
            const Icon = iconMap[stat.icon];
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  {Icon && <Icon className="w-6 h-6 text-blue-500" />}
                </div>
                <p className="text-3xl font-black text-slate-800 mb-1">
                  {stat.value}
                </p>
                <p className="text-sm text-slate-500 font-medium">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>

        {/* Zone d'intervention */}
        <div className="bg-white rounded-2xl p-8 max-w-4xl mx-auto shadow-lg">
          <div className="text-center mb-6">
            <div className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-2">
              Zone d&apos;intervention
            </h3>
            <p className="text-slate-600">
              Interventions dans un rayon de <span className="font-semibold text-blue-600">{INTERVENTION_RADIUS}</span>
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {COVERAGE_AREAS.map((area, index) => (
              <span
                key={index}
                className="bg-slate-100 text-slate-700 px-4 py-2 rounded-full font-medium text-sm hover:bg-blue-100 hover:text-blue-600 transition-colors"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
