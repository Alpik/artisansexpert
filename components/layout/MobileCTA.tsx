"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";

export default function MobileCTA() {
  return (
    <div className="md:hidden fixed bottom-4 left-4 right-4 bg-white p-2 rounded-full shadow-2xl flex items-center justify-between border border-slate-200 z-50">
      <a
        href={BUSINESS_INFO.phoneLink}
        className="flex-1 bg-blue-600 text-white text-center py-3 rounded-full font-bold shadow-md pulse-animation flex items-center justify-center gap-2"
      >
        <Phone className="w-4 h-4" />
        Appeler
      </a>
      <Link
        href="/#devis"
        className="flex-1 text-slate-700 text-center py-3 font-bold text-sm"
      >
        Devis en ligne
      </Link>
    </div>
  );
}
