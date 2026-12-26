"use client";

import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import { useEffect, useRef, useSyncExternalStore } from "react";

const ZL_EVENT_ENDPOINT = "/api/zl-events";
export const CONSENT_KEY = "zl-cookie-consent";
export const CONSENT_CHANGE = "zl-consent-change";

export function consentChoice() {
  try {
    return window.localStorage.getItem(CONSENT_KEY);
  } catch {
    return "declined";
  }
}

function allowed() {
  return consentChoice() === "accepted";
}

export function subscribeConsent(callback: () => void) {
  window.addEventListener(CONSENT_CHANGE, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CONSENT_CHANGE, callback);
    window.removeEventListener("storage", callback);
  };
}
const ZL_GA_MEASUREMENT_ID = "G-JX1Y5LNLT5";

/**
 * GA4 + eventos analytics da landing da ZL v7a.
 *
 * Carrega o GA4 quando `NEXT_PUBLIC_GA_ID` esta setado. Em dev, funciona
 * como stub que loga eventos no console (para conferencia em
 * DebugView). Em producao, encaminha pra `window.gtag`.
 *
 * Uso: `trackZlEvent("wa_click", { source: "hero_primary", service: "general" })`
 * em qualquer handler.
 *
 * Eventos canonicos (v7a):
 * - wa_click (source, service?)
 * - service_select (source, service)
 * - tab_select (service, tab)
 * - maps_click
 * - phone_click
 * - quiz_start
 * - quiz_progress (step)
 * - quiz_complete
 * - quiz_cta_click (recommended_service)
 * - scroll_biosafety
 * - scroll_team
 * - scroll_final_cta
 * - storyteller_view
 * - storyteller_card_view (card_index)
 */

export type ZlTrackEventName =
  | "wa_click"
  | "service_view"
  | "service_select"
  | "tab_select"
  | "maps_click"
  | "phone_click"
  | "quiz_start"
  | "quiz_progress"
  | "quiz_complete"
  | "quiz_cta_click"
  | "scroll_biosafety"
  | "scroll_team"
  | "scroll_final_cta"
  | "storyteller_view"
  | "storyteller_card_view";

interface ZlTrackEventParams {
  source?: string;
  service?: string;
  placement?: string;
  tab?: string;
  step?: number;
  card_index?: number;
  recommended_service?: string;
  [key: string]: string | number | boolean | undefined;
}

function sendZlServerEvent(payload: Record<string, unknown>): void {
  const serverPayload = {
    ...payload,
    page_path: window.location.pathname,
  };
  const body = JSON.stringify(serverPayload);

  try {
    if (typeof window.navigator.sendBeacon === "function") {
      const sent = window.navigator.sendBeacon(
        ZL_EVENT_ENDPOINT,
        new Blob([body], { type: "application/json" }),
      );
      if (sent) return;
    }

    void fetch(ZL_EVENT_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    }).catch(() => undefined);
  } catch {
    // Analytics must never break navigation or CTA clicks.
  }
}

declare global {
  interface Window {
    // gtag is injected by the GA script when `NEXT_PUBLIC_GA_ID` is set.
    gtag?: (
      command: string,
      eventName: string,
      params?: Record<string, unknown>,
    ) => void;
    dataLayer?: unknown[];
  }
}

/**
 * Track an event in GA4. In dev (no GA_ID), logs to console so the
 * developer can confirm the event fires from the handler wiring.
 */
export function trackZlEvent(
  name: ZlTrackEventName,
  params: ZlTrackEventParams = {},
): void {
  if (typeof window === "undefined") return;

  if (!allowed()) return;
  const source = new URLSearchParams(window.location.search).get("utm_source")?.toLowerCase();
  const channel = source && ["google","ig","instagram","facebook","chatgpt","gemini","maps"].includes(source)
    ? source
    : undefined;
  const payload = {
    channel,
    event: name,
    ...params,
    zl_event_schema: "v7a",
    sent_at: new Date().toISOString(),
  };
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push(payload);
  sendZlServerEvent(payload);

  // Gtag direct (GA4) when loaded.
  if (typeof window.gtag === "function") {
    window.gtag("event", name, { ...params, channel });
    return;
  }

  // Dev stub — console only so it's visible in QA.
  if (process.env.NODE_ENV !== "production") {
    console.info("[zl-analytics]", name, params);
  }
}

/**
 * Installs the GA4 global (when configured) plus a set of
 * IntersectionObservers for scroll-based events (scroll_biosafety,
 * scroll_team, scroll_final_cta, storyteller_view).
 *
 * Renders <Script> tags from next/script so they're deferred and do not
 * block first paint. Safe to render once per page (idempotent: the IOs
 * dedupe on element presence).
 */
export function ZlAnalytics() {
  const consent = useSyncExternalStore(subscribeConsent, allowed, () => false);
  const gaId = process.env.NEXT_PUBLIC_GA_ID ?? ZL_GA_MEASUREMENT_ID;
  const observersRef = useRef<IntersectionObserver[]>([]);

  // Scroll observers — depth markers for key sections.
  useEffect(() => {
    if (!consent) return;

    const firedOnce = new Set<string>();
    const observers: IntersectionObserver[] = [];

    const bind = (selector: string, event: ZlTrackEventName) => {
      const node = document.querySelector(selector);
      if (!node) return;
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting && !firedOnce.has(event)) {
              firedOnce.add(event);
              trackZlEvent(event);
              io.disconnect();
              break;
            }
          }
        },
        { threshold: 0.25 },
      );
      io.observe(node);
      observers.push(io);
    };

    bind("#biosseguranca", "scroll_biosafety");
    bind("#equipe", "scroll_team");
    bind("#fechar", "scroll_final_cta");
    bind("#storyteller-encravada", "storyteller_view");

    observersRef.current = observers;
    return () => {
      for (const o of observers) o.disconnect();
    };
  }, [consent]);

  // Service landing tracking — `service_view` + `wa_click` delegado.
  // Escopo restrito a `[data-service-view]` (paginas de servico): a home
  // ja dispara `wa_click` manual nos CTAs, entao o listener delegado
  // ignora qualquer clique fora desse container (sem double-fire).
  useEffect(() => {
    if (!consent) return;

    const serviceHost = document.querySelector("[data-service-view]");
    if (!serviceHost) return;

    const service = serviceHost.getAttribute("data-service-view") ?? undefined;
    trackZlEvent("service_view", { service });

    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest?.(
        'a[href*="/api/wa"], a[href^="https://www.google.com/maps/"]',
      ) as HTMLAnchorElement | null;
      if (!anchor || !serviceHost.contains(anchor)) return;

      if (anchor.hostname === "www.google.com") {
        const source = anchor.closest(".guide-route") ? "directions" : "hero";
        trackZlEvent("maps_click", { source, service });
        return;
      }

      let source: string | undefined;
      try {
        source =
          new URL(anchor.href, window.location.origin).searchParams.get(
            "source",
          ) ?? undefined;
      } catch {
        source = undefined;
      }

      const placementHost = anchor.closest("[data-cta-placement]");
      const placement =
        placementHost?.getAttribute("data-cta-placement") ?? undefined;

      trackZlEvent("wa_click", { source, service, placement });
    };

    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
    };
  }, [consent]);

  if (
    !consent ||
    !gaId ||
    window.location.hostname !== "www.zlpodologia.com.br"
  ) {
    // Keep local previews out of production reports.
    return null;
  }

  return (
    <>
      <Analytics />
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script id="zl-ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${gaId}', {
            anonymize_ip: true,
            page_path: window.location.pathname,
          });
        `}
      </Script>
    </>
  );
}
