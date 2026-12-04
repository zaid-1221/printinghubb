"use client";

import Script from "next/script";
import { useCallback, useSyncExternalStore } from "react";

const STORAGE_KEY = "printinghub-analytics-consent";
const CONSENT_EVENT = "printinghub-consent";
const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();

type Consent = "accepted" | "declined" | null;

function readConsent(): Consent {
  if (!GA_ID) return "declined";
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    if (value === "accepted" || value === "declined") return value;
  } catch {
    /* ignore */
  }
  return null;
}

function subscribeConsent(onStoreChange: () => void) {
  const handler = () => onStoreChange();
  window.addEventListener(CONSENT_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(CONSENT_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

function serverConsent(): Consent {
  return null;
}

export default function SiteAnalytics() {
  const consent = useSyncExternalStore(
    subscribeConsent,
    readConsent,
    serverConsent,
  );

  const saveConsent = useCallback((value: Consent) => {
    if (!value) return;
    try {
      localStorage.setItem(STORAGE_KEY, value);
      window.dispatchEvent(new Event(CONSENT_EVENT));
    } catch {
      /* ignore */
    }
  }, []);

  if (!GA_ID) return null;

  const showBanner = consent === null;
  const loadScripts = consent === "accepted";

  return (
    <>
      {loadScripts ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_ID}', { anonymize_ip: true });
            `}
          </Script>
        </>
      ) : null}

      {showBanner ? (
        <div
          className="fixed bottom-4 left-4 right-4 z-[80] mx-auto max-w-lg rounded-md border border-outline bg-surface-container p-gutter-md shadow-md sm:left-auto sm:right-6"
          role="dialog"
          aria-label="Cookie notice"
        >
          <p className="font-body text-body-sm text-on-surface-variant">
            We use cookies to understand traffic and improve our site. See our{" "}
            <a href="/privacy-policy" className="text-primary-emphasis underline">
              Privacy Policy
            </a>
            .
          </p>
          <div className="mt-gutter-sm flex flex-wrap gap-gutter-sm">
            <button
              type="button"
              onClick={() => saveConsent("accepted")}
              className="inline-flex items-center justify-center rounded-sm border border-primary bg-primary px-gutter-md py-2 font-label text-label-md text-on-primary"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => saveConsent("declined")}
              className="inline-flex items-center justify-center rounded-sm border border-outline bg-surface-container px-gutter-md py-2 font-label text-label-md text-on-surface"
            >
              Decline
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}