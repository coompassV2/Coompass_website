import {
  CONSENT_HISTORY_LIMIT,
  CONSENT_POLICY_VERSION,
  CONSENT_RENEWAL_MONTHS,
  getConsentStorageKey,
  getLegacyConsentStorageKey,
  isBrowser,
} from "@/analytics/config";
import type { ConsentHistoryEntry, ConsentPreference, StoredConsent } from "@/analytics/types";

type ConsentListener = (preference: ConsentPreference | null) => void;

const listeners = new Set<ConsentListener>();

function isConsentPreference(value: unknown): value is ConsentPreference {
  return value === "granted" || value === "denied";
}

function parseHistory(value: unknown): ConsentHistoryEntry[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((entry) => {
    if (!entry || typeof entry !== "object") return [];
    const item = entry as Partial<ConsentHistoryEntry>;
    if (!isConsentPreference(item.analytics)) return [];
    if (typeof item.updatedAt !== "string" || typeof item.policyVersion !== "string") return [];
    return [{ analytics: item.analytics, updatedAt: item.updatedAt, policyVersion: item.policyVersion }];
  });
}

function addMonths(isoDate: string, months: number): number | null {
  const timestamp = Date.parse(isoDate);
  if (!Number.isFinite(timestamp)) return null;
  const expiry = new Date(timestamp);
  expiry.setMonth(expiry.getMonth() + months);
  return expiry.getTime();
}

export function isConsentExpired(updatedAt: string, now = Date.now()): boolean {
  const expiry = addMonths(updatedAt, CONSENT_RENEWAL_MONTHS);
  return expiry === null || now >= expiry;
}

function parseStoredConsent(raw: string | null): StoredConsent | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<StoredConsent>;
    if (!isConsentPreference(parsed.analytics)) return null;
    if (typeof parsed.updatedAt !== "string" || typeof parsed.policyVersion !== "string") return null;
    return {
      analytics: parsed.analytics,
      updatedAt: parsed.updatedAt,
      policyVersion: parsed.policyVersion,
      history: parseHistory(parsed.history),
    };
  } catch {
    return null;
  }
}

function isCurrentConsent(record: StoredConsent | null): record is StoredConsent {
  if (!record) return false;
  if (record.policyVersion !== CONSENT_POLICY_VERSION) return false;
  return !isConsentExpired(record.updatedAt);
}

function readStoredConsent(): StoredConsent | null {
  if (!isBrowser()) return null;
  return parseStoredConsent(window.localStorage.getItem(getConsentStorageKey()));
}

function clearLegacyConsent(): void {
  if (!isBrowser()) return;
  window.localStorage.removeItem(getLegacyConsentStorageKey());
}

export function readConsentRecord(): StoredConsent | null {
  const record = readStoredConsent();
  return isCurrentConsent(record) ? record : null;
}

export function readConsentPreference(): ConsentPreference | null {
  return readConsentRecord()?.analytics ?? null;
}

export function writeConsentPreference(analytics: ConsentPreference): StoredConsent {
  const previous = readStoredConsent();
  const updatedAt = new Date().toISOString();
  const entry: ConsentHistoryEntry = {
    analytics,
    updatedAt,
    policyVersion: CONSENT_POLICY_VERSION,
  };
  const stored: StoredConsent = {
    analytics,
    updatedAt,
    policyVersion: CONSENT_POLICY_VERSION,
    history: [...(previous?.history ?? []), entry].slice(-CONSENT_HISTORY_LIMIT),
  };
  if (isBrowser()) {
    window.localStorage.setItem(getConsentStorageKey(), JSON.stringify(stored));
    clearLegacyConsent();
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
