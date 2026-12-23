import { hasRecordedAnalyticsConsent } from "@/analytics/consent";
import { isBrowser } from "@/analytics/config";
import { getSafeSearchParams } from "@/analytics/page";
import { canSendAnalytics, trackEvent } from "@/analytics/track";

const MARKER_STORAGE_KEY = "coompass_conversion_marker_v1";
const MARKER_TTL_MS = 30 * 60 * 1000;

export type ConversionKind = "demo" | "contact";

type ConversionMarker = {
  kind: ConversionKind;
  createdAt: number;
};

function isConversionKind(value: unknown): value is ConversionKind {
  return value === "demo" || value === "contact";
}

function readMarker(): ConversionMarker | null {
  if (!isBrowser()) return null;

  try {
    const raw = window.localStorage.getItem(MARKER_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConversionMarker>;
    if (!isConversionKind(parsed.kind) || typeof parsed.createdAt !== "number") {
      window.localStorage.removeItem(MARKER_STORAGE_KEY);
      return null;
    }
    if (Date.now() - parsed.createdAt > MARKER_TTL_MS) {
      window.localStorage.removeItem(MARKER_STORAGE_KEY);
      return null;
    }
    return { kind: parsed.kind, createdAt: parsed.createdAt };
  } catch {
    window.localStorage.removeItem(MARKER_STORAGE_KEY);
    return null;
  }
}

export function clearConversionMarker(): void {
  if (!isBrowser()) return;
  window.localStorage.removeItem(MARKER_STORAGE_KEY);
}

export function rememberConversionIntent(kind: ConversionKind): void {
  if (!isBrowser() || !hasRecordedAnalyticsConsent()) return;
  const marker: ConversionMarker = { kind, createdAt: Date.now() };
  window.localStorage.setItem(MARKER_STORAGE_KEY, JSON.stringify(marker));
}

export function conversionKindForPath(pathname: string): ConversionKind | null {
  if (pathname === "/thank-you/demo" || pathname === "/pt/obrigado/demonstracao") return "demo";
  if (pathname === "/thank-you/contact" || pathname === "/pt/obrigado/contacto") return "contact";
  return null;
}

export function stripThankYouQuery(pathname: string): void {
  if (!isBrowser() || !conversionKindForPath(pathname)) return;
  const params = getSafeSearchParams(window.location.search);
  if (new URLSearchParams(window.location.search).get("analytics_test") === "1") {
    params.set("analytics_test", "1");
  }
  const safeSearch = params.toString();
  const next = `${pathname}${safeSearch ? `?${safeSearch}` : ""}${window.location.hash}`;
  const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  if (current !== next) {
    window.history.replaceState(window.history.state, "", next);
  }
}

export function trackPendingConversion(pathname: string): void {
  const kind = conversionKindForPath(pathname);
  if (!kind || !canSendAnalytics()) return;

  const marker = readMarker();
  if (!marker || marker.kind !== kind) return;

  clearConversionMarker();
  trackEvent(kind === "demo" ? "demo_booking_complete" : "contact_form_complete");
}
