import { CONSENT_POLICY_VERSION, isBrowser } from "@/analytics/config";
import type { ConsentPreference } from "@/analytics/types";

type ConsentRecordResponse = {
  ok?: boolean;
  consentId?: string;
  recordedAt?: string;
  policyVersion?: string;
};

export async function recordConsentOnServer(
  consentId: string,
  analytics: ConsentPreference,
): Promise<{ recordedAt: string } | null> {
  if (!isBrowser()) return null;

  try {
    const response = await fetch("/api/consent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        consentId,
        analytics,
        policyVersion: CONSENT_POLICY_VERSION,
      }),
    });
    if (!response.ok) return null;
    const payload = (await response.json()) as ConsentRecordResponse;
    if (!payload.ok || payload.consentId !== consentId || typeof payload.recordedAt !== "string") {
      return null;
    }
    if (payload.policyVersion !== CONSENT_POLICY_VERSION) return null;
    return { recordedAt: payload.recordedAt };
  } catch {
    return null;
  }
}
