"use client";

import { ImageIcon } from "lucide-react";

export default function GalleryPreview() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-slate-800 mb-4">
            Nos Réalisations
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Photos de nos chantiers bientôt disponibles.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          {[1, 2, 3, 4, 5, 6].map((index) => (
            <div
              key={index}
              className="group relative aspect-square rounded-xl overflow-hidden bg-slate-100 shadow-md flex items-center justify-center"
            >
              <div className="text-center p-4">
                <ImageIcon className="w-12 h-12 text-slate-300 mx-auto mb-2" />
                <p className="text-sm text-slate-400">Photo {index}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-8 py-4 bg-blue-100 text-blue-600 font-bold rounded-xl">
            Photos de nos réalisations bientôt disponibles
          </div>
        </div>
      </div>
    </section>
  );
}
