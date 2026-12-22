import { getConsentStorageKey, isBrowser } from "@/analytics/config";
import type { ConsentPreference, StoredConsent } from "@/analytics/types";

type ConsentListener = (preference: ConsentPreference | null) => void;

const listeners = new Set<ConsentListener>();

function parseStoredConsent(raw: string | null): StoredConsent | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<StoredConsent>;
    if (parsed.analytics !== "granted" && parsed.analytics !== "denied") return null;
    return {
      analytics: parsed.analytics,
      updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function readConsentPreference(): ConsentPreference | null {
  if (!isBrowser()) return null;
  return parseStoredConsent(window.localStorage.getItem(getConsentStorageKey()))?.analytics ?? null;
}

export function writeConsentPreference(analytics: ConsentPreference): StoredConsent {
  const stored: StoredConsent = {
    analytics,
    updatedAt: new Date().toISOString(),
  };
  if (isBrowser()) {
    window.localStorage.setItem(getConsentStorageKey(), JSON.stringify(stored));
  }
  listeners.forEach((listener) => listener(analytics));
  return stored;
}

export function subscribeConsent(listener: ConsentListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function grantAnalyticsConsent(): void {
  writeConsentPreference("granted");
}

export function denyAnalyticsConsent(): void {
  writeConsentPreference("denied");
}

export function clearAnalyticsCookies(): void {
  if (!isBrowser()) return;

  const hostname = window.location.hostname;
  const domains = ["", hostname, `.${hostname}`];
  if (hostname.endsWith("coompass.org")) {
    domains.push(".coompass.org");
  }

  document.cookie.split(";").forEach((entry) => {
    const name = entry.split("=")[0]?.trim();
    if (!name || !(name === "_ga" || name === "_gid" || name.startsWith("_ga_"))) return;
    domains.forEach((domain) => {
      const domainPart = domain ? `; domain=${domain}` : "";
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domainPart}`;
    });
  });
}
