import {
  CONSENT_HISTORY_LIMIT,
  CONSENT_POLICY_VERSION,
  CONSENT_RENEWAL_MONTHS,
  getConsentStorageKey,
  getLegacyConsentStorageKey,
  isBrowser,
} from "@/analytics/config";
import { recordConsentOnServer } from "@/analytics/record";
import type { ConsentHistoryEntry, ConsentPreference, StoredConsent } from "@/analytics/types";

type ConsentListener = (preference: ConsentPreference | null) => void;

const listeners = new Set<ConsentListener>();
const CONSENT_ID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function isConsentPreference(value: unknown): value is ConsentPreference {
  return value === "granted" || value === "denied";
}

function isConsentId(value: unknown): value is string {
  return typeof value === "string" && CONSENT_ID_PATTERN.test(value);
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
    if (!isConsentId(parsed.consentId)) return null;
    return {
      consentId: parsed.consentId,
      analytics: parsed.analytics,
      updatedAt: parsed.updatedAt,
      policyVersion: parsed.policyVersion,
      serverRecordedAt: typeof parsed.serverRecordedAt === "string" ? parsed.serverRecordedAt : undefined,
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

function createConsentId(): string {
  return crypto.randomUUID();
}

function persistConsent(stored: StoredConsent): void {
  if (!isBrowser()) return;
  window.localStorage.setItem(getConsentStorageKey(), JSON.stringify(stored));
  clearLegacyConsent();
}

export function readConsentRecord(): StoredConsent | null {
  const record = readStoredConsent();
  return isCurrentConsent(record) ? record : null;
}

export function readConsentPreference(): ConsentPreference | null {
  return readConsentRecord()?.analytics ?? null;
}

export function hasRecordedAnalyticsConsent(): boolean {
  const record = readConsentRecord();
  return record?.analytics === "granted" && typeof record.serverRecordedAt === "string";
}

export function writeConsentPreference(
  analytics: ConsentPreference,
  options: { consentId?: string; serverRecordedAt?: string } = {},
): StoredConsent {
  const previous = readStoredConsent();
  const updatedAt = new Date().toISOString();
  const consentId = options.consentId ?? previous?.consentId ?? createConsentId();
  const entry: ConsentHistoryEntry = {
    analytics,
    updatedAt,
    policyVersion: CONSENT_POLICY_VERSION,
  };
  const stored: StoredConsent = {
    consentId,
    analytics,
    updatedAt,
    policyVersion: CONSENT_POLICY_VERSION,
    serverRecordedAt: options.serverRecordedAt,
    history: [...(previous?.history ?? []), entry].slice(-CONSENT_HISTORY_LIMIT),
  };
  persistConsent(stored);
  listeners.forEach((listener) => listener(analytics));
  return stored;
}

export function subscribeConsent(listener: ConsentListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export async function grantAnalyticsConsent(): Promise<boolean> {
  const previous = readStoredConsent();
  const consentId = previous?.consentId ?? createConsentId();
  const recorded = await recordConsentOnServer(consentId, "granted");
  if (!recorded) return false;
  writeConsentPreference("granted", { consentId, serverRecordedAt: recorded.recordedAt });
  return true;
}

export async function denyAnalyticsConsent(): Promise<boolean> {
  const previous = readStoredConsent();
  const consentId = previous?.consentId ?? createConsentId();
  const stored = writeConsentPreference("denied", { consentId });
  const recorded = await recordConsentOnServer(consentId, "denied");
  if (!recorded) return false;
  persistConsent({ ...stored, serverRecordedAt: recorded.recordedAt });
  return true;
}

export async function ensureGrantedConsentRecorded(): Promise<boolean> {
  const record = readConsentRecord();
  if (!record || record.analytics !== "granted") return false;
  if (record.serverRecordedAt) return true;
  const recorded = await recordConsentOnServer(record.consentId, "granted");
  if (!recorded) return false;
  persistConsent({ ...record, serverRecordedAt: recorded.recordedAt });
  listeners.forEach((listener) => listener("granted"));
  return true;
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
