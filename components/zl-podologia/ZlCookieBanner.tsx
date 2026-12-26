"use client";

import { useState, useSyncExternalStore } from "react";
import {
  CONSENT_KEY,
  CONSENT_CHANGE,
  consentChoice,
  subscribeConsent,
} from "./ZlAnalytics";

export function ZlCookieBanner() {
  const choice = useSyncExternalStore(
    subscribeConsent,
    consentChoice,
    () => null,
  );
  const [editing, setEditing] = useState(false);
  const visible = !choice || editing;
  function decide(choice: "accepted" | "declined") {
    try {
      localStorage.setItem(CONSENT_KEY, choice);
      window.dispatchEvent(new Event(CONSENT_CHANGE));
    } catch {
      /* Storage unavailable. Analytics stays off. */
    }
    setEditing(false);
    if (choice === "declined" && window.gtag) window.location.reload();
  }

  if (!visible)
    return (
      <button
        type="button"
        className="clinic-preferences"
        onClick={() => setEditing(true)}
      >
        Preferências de cookies
      </button>
    );
  return (
    <aside className="clinic-consent" aria-label="Preferências de cookies">
      <p>
        Podemos usar cookies de análise para entender quais páginas ajudam você
        a agendar?
      </p>
      <div>
        <button type="button" onClick={() => decide("declined")}>
          Recusar
        </button>
        <button type="button" onClick={() => decide("accepted")}>
          Aceitar
        </button>
      </div>
    </aside>
  );
}
