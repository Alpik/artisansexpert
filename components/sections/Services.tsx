"use client";

import {
  Hammer,
  Building,
  TreePine,
  ArrowRight,
} from "lucide-react";
import { SERVICES } from "@/lib/constants";

const iconMap: Record<string, React.ElementType> = {
  Hammer,
  Building,
  TreePine,
};

// Palette unifiée bleu pour tous les services
const blueColors = {
  border: "border-blue-500",
  iconBg: "bg-blue-50",
  iconText: "text-blue-600",
  iconHoverBg: "group-hover:bg-blue-600",
  linkText: "text-blue-600",
  badgeBg: "bg-blue-100",
  badgeText: "text-blue-700",
};

export default function Services() {
  return (
    <section
      id="services"
      className="py-20 container mx-auto px-4 -mt-20 relative z-30"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {SERVICES.map((service) => {
          const Icon = iconMap[service.icon];

          return (
            <div
              key={service.id}
              className={`bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition hover:-translate-y-2 border-b-4 ${blueColors.border} group`}
            >
              <div
                className={`w-14 h-14 ${blueColors.iconBg} rounded-full flex items-center justify-center ${blueColors.iconText} text-2xl mb-6 ${blueColors.iconHoverBg} group-hover:text-white transition`}
              >
                {Icon && <Icon className="w-6 h-6" />}
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-800">
                {service.title}
              </h3>
              <p className="text-slate-600 mb-4 text-sm leading-relaxed">
                {service.description}
              </p>
              {service.link && (
                <a
                  href={service.link}
                  className={`${blueColors.linkText} font-bold text-sm hover:underline flex items-center gap-1`}
                >
                  {service.linkText}
                  <ArrowRight className="w-4 h-4" />
                </a>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
