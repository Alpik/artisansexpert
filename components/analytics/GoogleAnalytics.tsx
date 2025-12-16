"use client";

import Script from "next/script";
import { useSyncExternalStore } from "react";

declare global {
  interface Window {
    gtag: (...args: unknown[]) => void;
    dataLayer: unknown[];
  }
}

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID;

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("cookie-consent-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("cookie-consent-change", callback);
  };
}

function getSnapshot() {
  return localStorage.getItem("cookie-consent") === "accepted";
}

function getServerSnapshot() {
  return false;
}

export function GoogleAnalytics() {
  const hasConsent = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (!hasConsent || !GA_MEASUREMENT_ID) {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}', {
            page_title: document.title,
            page_location: window.location.href,
          });
        `}
      </Script>
    </>
  );
}

export function trackEvent(action: string, category: string, label?: string, value?: number) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
}

export function trackPhoneClick() {
  trackEvent("click", "contact", "phone_call");
}

export function trackWhatsAppClick() {
  trackEvent("click", "contact", "whatsapp");
}

export function trackFormSubmit() {
  trackEvent("submit", "contact", "quote_form");
}
