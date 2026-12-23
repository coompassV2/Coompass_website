const CONSENT_STORAGE_KEY = "coompass_consent_v2";
const LEGACY_CONSENT_STORAGE_KEY = "coompass_consent_v1";
const TEST_STORAGE_KEY = "coompass_analytics_test";
const TEST_QUERY_PARAM = "analytics_test";

export const CONSENT_POLICY_VERSION = "2026-12-23-2";
export const CONSENT_RENEWAL_MONTHS = 6;
export const CONSENT_HISTORY_LIMIT = 12;

export const PRODUCTION_HOSTS = new Set(["coompass.org", "www.coompass.org"]);

export function getMeasurementId(): string | undefined {
  const value = (import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined)?.trim();
  return value || undefined;
}

export function isBrowser(): boolean {
  return typeof window !== "undefined";
}

export function readTestMode(): boolean {
  if (!isBrowser()) return false;

  const params = new URLSearchParams(window.location.search);
  if (params.get(TEST_QUERY_PARAM) === "1") {
    window.sessionStorage.setItem(TEST_STORAGE_KEY, "1");
    return true;
  }

  if (window.sessionStorage.getItem(TEST_STORAGE_KEY) === "1") {
    return true;
  }

  return (import.meta.env.VITE_GA_ENABLE_IN_DEV as string | undefined) === "true";
}

export function isProductionHost(hostname = isBrowser() ? window.location.hostname : ""): boolean {
  return PRODUCTION_HOSTS.has(hostname);
}

export function isAnalyticsEnvironmentEnabled(): boolean {
  if (!isBrowser()) return false;
  if (readTestMode()) return true;
  if (!import.meta.env.PROD) return false;
  if ((import.meta.env.VITE_VERCEL_ENV || "") === "preview") return false;
  return isProductionHost();
}

export function isAnalyticsConfigured(): boolean {
  return Boolean(getMeasurementId());
}

export function canUseAnalytics(): boolean {
  return isAnalyticsConfigured() && isAnalyticsEnvironmentEnabled();
}

export function getConsentStorageKey(): string {
  return CONSENT_STORAGE_KEY;
}

export function getLegacyConsentStorageKey(): string {
  return LEGACY_CONSENT_STORAGE_KEY;
}

export function isDebugAnalytics(): boolean {
  return isBrowser() && readTestMode();
}
