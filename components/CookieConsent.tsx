"use client";

import { useCallback, useSyncExternalStore } from "react";
import { X } from "lucide-react";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("cookie-consent-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("cookie-consent-change", callback);
  };
}

function getSnapshot() {
  return localStorage.getItem("cookie-consent");
}

function getServerSnapshot() {
  return null;
}

export function CookieConsent() {
  const consent = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const showBanner = consent === null;

  const handleAccept = useCallback(() => {
    localStorage.setItem("cookie-consent", "accepted");
    window.dispatchEvent(new Event("cookie-consent-change"));
  }, []);

  const handleDecline = useCallback(() => {
    localStorage.setItem("cookie-consent", "declined");
    window.dispatchEvent(new Event("cookie-consent-change"));
  }, []);

  if (!showBanner) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-white border-t border-slate-200 shadow-lg md:bottom-4 md:left-4 md:right-auto md:max-w-md md:rounded-lg md:border">
      <button
        onClick={handleDecline}
        className="absolute top-2 right-2 p-1 text-slate-400 hover:text-slate-600"
        aria-label="Fermer"
      >
        <X className="w-5 h-5" />
      </button>

      <div className="pr-8">
        <h3 className="font-semibold text-slate-900 mb-2">Cookies et confidentialité</h3>
        <p className="text-sm text-slate-600 mb-4">
          Nous utilisons des cookies pour analyser le trafic et améliorer votre expérience.
          Aucune donnée personnelle n&apos;est partagée avec des tiers.
        </p>

        <div className="flex gap-3">
          <button
            onClick={handleAccept}
            className="flex-1 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            Accepter
          </button>
          <button
            onClick={handleDecline}
            className="flex-1 px-4 py-2 bg-slate-100 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-200 transition-colors"
          >
            Refuser
          </button>
        </div>
      </div>
    </div>
  );
}
