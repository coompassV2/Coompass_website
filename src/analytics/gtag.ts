import { getMeasurementId, isBrowser, isDebugAnalytics } from "@/analytics/config";
import { clearAnalyticsCookies } from "@/analytics/consent";
import { getSafePageLocation, getSafePagePath } from "@/analytics/page";
import type { AnalyticsEventName, AnalyticsParams } from "@/analytics/types";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
    __coompassAnalyticsEvents?: Array<{ name: string; params: AnalyticsParams }>;
  }
}

const DENIED_CONSENT = {
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
  analytics_storage: "denied",
} as const;

let loadPromise: Promise<boolean> | null = null;
let initializedId: string | null = null;

function ensureGtagStub() {
  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function gtag() {
      // gtag.js requires the Arguments object, not a rest array.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer.push(arguments);
    };
}

function getSafeReferrer(): string | undefined {
  if (!document.referrer) return undefined;
  try {
    const referrer = new URL(document.referrer);
    if (referrer.origin === window.location.origin) {
      return getSafePageLocation(referrer.origin, referrer.pathname, referrer.search);
    }
    return `${referrer.origin}${referrer.pathname}`;
  } catch {
    return undefined;
  }
}

export function applySanitizedPageContext(): void {
  if (!isBrowser() || typeof window.gtag !== "function") return;

  const pageLocation = getSafePageLocation(
    window.location.origin,
    window.location.pathname,
    window.location.search,
  );

  window.gtag("set", {
    page_location: pageLocation,
    page_path: getSafePagePath(window.location.pathname),
    page_title: document.title,
    page_referrer: getSafeReferrer(),
  });
}

function loadGtagScript(measurementId: string): Promise<void> {
  const scriptId = `gtag-js-${measurementId}`;
  const existing = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (existing) return Promise.resolve();

  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.id = scriptId;
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Failed to load Google Analytics"));
    document.head.appendChild(script);
  });
}

export async function enableGoogleAnalytics(): Promise<boolean> {
  if (!isBrowser()) return false;
  const measurementId = getMeasurementId();
  if (!measurementId) return false;

  if (initializedId === measurementId && typeof window.gtag === "function") {
    window.gtag("consent", "update", {
      ...DENIED_CONSENT,
      analytics_storage: "granted",
    });
    applySanitizedPageContext();
    return true;
  }

  if (!loadPromise) {
    loadPromise = (async () => {
      ensureGtagStub();
      window.gtag?.("consent", "default", DENIED_CONSENT);
      await loadGtagScript(measurementId);
      window.gtag?.("consent", "update", {
        ...DENIED_CONSENT,
        analytics_storage: "granted",
      });
      window.gtag?.("js", new Date());
      applySanitizedPageContext();
      window.gtag?.("config", measurementId, {
        send_page_view: false,
        anonymize_ip: true,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
        debug_mode: isDebugAnalytics(),
        page_location: getSafePageLocation(
          window.location.origin,
          window.location.pathname,
          window.location.search,
        ),
        page_path: getSafePagePath(window.location.pathname),
        page_title: document.title,
        page_referrer: getSafeReferrer(),
      });
      initializedId = measurementId;
      (window as unknown as Record<string, unknown>)[`ga-disable-${measurementId}`] = false;
      return true;
    })().catch(() => {
      loadPromise = null;
      return false;
    });
  }

  return loadPromise;
}

export function disableGoogleAnalytics(): void {
  if (!isBrowser()) return;
  const measurementId = getMeasurementId();
  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", DENIED_CONSENT);
  }
  if (measurementId) {
    (window as unknown as Record<string, unknown>)[`ga-disable-${measurementId}`] = true;
  }
  clearAnalyticsCookies();
}

export function sendGtagEvent(name: AnalyticsEventName, params: AnalyticsParams): void {
  if (!isBrowser()) return;

  if (isDebugAnalytics()) {
    window.__coompassAnalyticsEvents = window.__coompassAnalyticsEvents || [];
    window.__coompassAnalyticsEvents.push({ name, params });
  }

  if (typeof window.gtag !== "function") return;
  applySanitizedPageContext();
  window.gtag("event", name, params);
}
